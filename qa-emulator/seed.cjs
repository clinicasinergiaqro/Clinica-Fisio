// QA seed — usuarios sintéticos de prueba + expedientes ficticios en EMULADORES (nunca producción).
process.env.FIRESTORE_EMULATOR_HOST     = '127.0.0.1:8080';
process.env.FIREBASE_AUTH_EMULATOR_HOST = '127.0.0.1:9099';
process.env.FIREBASE_STORAGE_EMULATOR_HOST = '127.0.0.1:9199';
const admin = require('firebase-admin');
admin.initializeApp({ projectId: 'demo-sinergia-qa', storageBucket: 'demo-sinergia-qa.appspot.com' });
const auth = admin.auth(), db = admin.firestore();
const PW = 'QAtest-emulador-1234';   // SOLO emulador local, no es credencial real
const USERS = [
  { uid:'qa-sup',   email:'supervisor.qa@demo-sinergia.test', role:'supervisor' },
  { uid:'qa-f1',    email:'fisio1.qa@demo-sinergia.test',     role:'terapeuta' },
  { uid:'qa-f2',    email:'fisio2.qa@demo-sinergia.test',     role:'terapeuta' },
  { uid:'qa-norol', email:'norol.qa@demo-sinergia.test',      role:'(sin rol / no writer)' },
];
(async()=>{
  for(const u of USERS){
    try{ await auth.createUser({uid:u.uid, email:u.email, password:PW, emailVerified:true, displayName:u.role}); }
    catch(e){ if(e.code==='auth/uid-already-exists'||e.code==='auth/email-already-exists'){ await auth.updateUser(u.uid,{password:PW}); } else throw e; }
    console.log('AUTH user:', u.email, '·', u.role);
  }
  // Expediente MIGRADO sintético + una nota SOAP (para historia/SOAP). Sin datos reales.
  const pid='mig_pac_qa0001';
  await db.doc(`pacientes/${pid}`).set({
    id:pid, name:'QA Paciente Uno', nombreNormalizado:'qa paciente uno',
    creadoPor:'MIGRACION', terapeuta:'QA FISIO1', terapeutaSeguimiento:'QA FISIO1',
    age:34, sexo:'F', fechaNacimiento:'01/01/1992', telefono:'5215500000001',
    dx:'Tendinopatía rotuliana (ficticio QA)',
    motivo:{ padecimiento:'Dolor anterior de rodilla al subir escaleras (caso ficticio QA).', zonaPrincipal:'Rodilla', lado:'Derecho', mecanismo:'Sobreuso', evolucion:'3 meses', dxMedico:'Tendinopatía rotuliana' },
    valoracion:{ eva:5, rom:'Flexión 120° activa', fuerza:'Cuádriceps 4/5', dermato:{es:false} },
    dxFuncional:{ dxClinico:'Tendinopatía rotuliana', objetivosCP:'Reducir dolor', objetivosLP:'Retorno a correr' },
    seguridadClinica:{ implantes:[], condiciones:[] },
    fechaCreacion:'2026-12-11', updatedAt:Date.now(), ultimoUsuario:'QA'
  });
  await db.doc(`pacientes/${pid}/sesiones/s1`).set({
    id:'s1', num:1, fecha:'2026-12-10', fechaHoraISO:'2026-12-10T16:00:00', terapeuta:'QA FISIO1',
    s:'Refiere dolor 5/10 al subir escaleras (QA).', o:'Dolor a la palpación del polo inferior; sentadilla dolorosa (QA).',
    a:'Tendinopatía rotuliana en fase reactiva (QA).', p:'Isométricos de cuádriceps; educación de carga (QA).',
    evaI:5, evaF:4, modalidades:'Ejercicio terapéutico', completa:true, creadoPor:'QA', createdAt:Date.now(), updatedAt:Date.now()
  });
  // Segundo expediente para el directorio
  await db.doc(`pacientes/mig_pac_qa0002`).set({
    id:'mig_pac_qa0002', name:'QA Paciente Dos', nombreNormalizado:'qa paciente dos',
    creadoPor:'MIGRACION', terapeuta:'QA FISIO2', age:52, sexo:'M', dx:'Esguince lateral de tobillo (ficticio QA)',
    motivo:{ padecimiento:'Torcedura de tobillo hace 2 semanas (QA).', zonaPrincipal:'Tobillo', lado:'Izquierdo' },
    valoracion:{ eva:3 }, updatedAt:Date.now()
  });
  const snap=await db.collection('pacientes').get();
  console.log('FIRESTORE pacientes sembrados:', snap.size);
  console.log('SEED OK');
  process.exit(0);
})().catch(e=>{ console.error('SEED FAIL', e); process.exit(1); });
