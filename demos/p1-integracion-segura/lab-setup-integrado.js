'use strict';
// Siembra SINTÉTICA para el candidato integrado (solo emulador). Sin datos, correos ni
// expedientes reales. Crea usuarios Auth + documentos ACL server-side (staff/pacientes/
// grants/aprobaciones). Las aprobaciones representan la ratificación clínica por ruta: una
// ruta SIN aprobación no permite acciones de fase (NOT_AUTHORIZED). Idempotente.
const {createHash}=require('node:crypto');
const gate=require('./identity-gate');
const {C,PROJECT}=require('./emulador-integrado');
const LAB_PW='p1i-lab-demo-pw-0001';
const h=s=>createHash('sha256').update(JSON.stringify(s)).digest('hex');
// Usuarios ficticios (correos @fixture.invalid, NUNCA correos reales).
const USERS=[
 {uid:'p1i-fisio-a',email:'p1i-fisio-a@fixture.invalid',role:'fisioterapeuta',enabled:true,version:1},
 {uid:'p1i-fisio-b',email:'p1i-fisio-b@fixture.invalid',role:'fisioterapeuta',enabled:true,version:1},
 {uid:'p1i-super', email:'p1i-super@fixture.invalid', role:'supervisor',    enabled:true,version:1},
 {uid:'p1i-lector',email:'p1i-lector@fixture.invalid',role:'fisioterapeuta',enabled:true,version:1},
 {uid:'p1i-revocable',email:'p1i-revocable@fixture.invalid',role:'fisioterapeuta',enabled:true,version:1}
];
// Expedientes SINTÉTICOS: un "activo" (p-…) y un "migrado" (mig_pac_…), reproduciendo la
// forma de la app sin ningún dato clínico. Más un paciente borrado y uno de carrera.
const PATIENTS=[
 {id:'p-demo-0001',exists:true,deleted:false,kind:'activo'},
 {id:'mig_pac_demo0001',exists:true,deleted:false,kind:'migrado'},
 {id:'p-demo-borrado',exists:true,deleted:true,kind:'activo'},
 {id:'p-demo-carrera',exists:true,deleted:false,kind:'activo'}
];
// Rutas ratificadas (aprobación presente). Se deja rehab.gtps.conservador SIN ratificar a
// propósito, para demostrar el bloqueo NOT_AUTHORIZED de acciones de fase.
const APPROVED_ROUTES=['rehab.tka.primaria','rehab.tha.primaria','rehab.lca.menisco.reparacion','rehab.menisco.meniscectomia','rehab.menisco.reparacion'];
const UNRATIFIED_ROUTE='rehab.gtps.conservador';
async function ensureUser(auth,u){
 try{await auth.getUser(u.uid);await auth.updateUser(u.uid,{email:u.email,emailVerified:true,password:LAB_PW,disabled:false});}
 catch(_){await auth.createUser({uid:u.uid,email:u.email,emailVerified:true,password:LAB_PW,disabled:false});}
}
async function seed({auth,db}){
 for(const u of USERS)await ensureUser(auth,u);
 const batch=db.batch();
 for(const u of USERS)batch.set(db.collection(C.staff).doc(u.uid),{uid:u.uid,email:u.email,enabled:u.enabled,role:u.role,version:u.version});
 for(const p of PATIENTS)batch.set(db.collection(C.patients).doc(h(['p',p.id])),{id:p.id,exists:p.exists,deleted:p.deleted});
 // Grants de creación de episodio: a/b/super/revocable sobre cada paciente vivo (incluye el borrado para probar el rechazo).
 const creators=['p1i-fisio-a','p1i-fisio-b','p1i-super','p1i-revocable'];
 for(const uid of creators)for(const p of PATIENTS)batch.set(db.collection(C.createGrants).doc(h(['cg',uid,p.id])),{uid,patientId:p.id,active:true,mode:'create_episode',version:1});
 // Aprobaciones por ruta (ratificación). La ruta no ratificada no recibe documento.
 for(const routeId of APPROVED_ROUTES)batch.set(db.collection(C.approvals).doc(h(['a',routeId])),{authorized:true,routeId,catalogSha:gate.CATALOG_SHA,approvalId:'APPR-'+routeId.replace(/\./g,'-').toUpperCase(),version:1});
 await batch.commit();
 return {USERS,PATIENTS,APPROVED_ROUTES,UNRATIFIED_ROUTE,LAB_PW};
}
module.exports={seed,USERS,PATIENTS,APPROVED_ROUTES,UNRATIFIED_ROUTE,LAB_PW,h,PROJECT};
