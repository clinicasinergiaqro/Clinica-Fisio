// Regresión de las 3 incidencias P1 (auditoría ChatGPT del PR #737):
//  P1.1 hallazgos contradictorios (exclusión positivo<->«Sin …», todos los tejidos) + validación antes de agregar
//  P1.2 pérdida de texto manual en _vcapRebuildText (conservar texto libre al agregar/editar/eliminar en sig/pal/prb)
//  P1.3 pérdida al cancelar edición de prueba (_vcapPrbAdd valida ANTES de borrar el original) + conservar id/procedencia
// Cubre: bilateralidad, negaciones, texto libre, edición y cancelación.
const fs=require('fs'),vm=require('vm');
const H=__dirname;
const catalog=fs.readFileSync(H+'/catalog_js.txt','utf8');
const tiss=fs.readFileSync(H+'/tissuemaps.js','utf8');
const newmod=fs.readFileSync(H+'/newmod.js','utf8');
let P=0,F=0; const fail=[];
function ok(c,m){ if(c)P++; else {F++;fail.push(m);} }

const ctx={}; ctx.window=ctx;
ctx.document={getElementById:function(){return null;}};
ctx._qaNorm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim();
ctx._SIDE='Derecho'; ctx._qaSide=function(){return ctx._SIDE;};
ctx._qaPrbDup=function(){return true;}; // ya no se usa (newmod3 valida sin confirm); se deja por compat
ctx._toasts=[]; ctx.showToast=function(m,t){ctx._toasts.push([m,t]);};
ctx._vcapHt=s=>String(s); ctx._vcapEsc=s=>String(s).replace(/\\/g,'\\\\').replace(/'/g,"\\'");
ctx._vcapCap=s=>{s=String(s);return s.charAt(0).toUpperCase()+s.slice(1);};
ctx._vcapUnir=a=>a.length>1?a.slice(0,-1).join(', ')+' y '+a[a.length-1]:(a[0]||'');
ctx._vcapSub=(l,arr,cur,fn)=>'<sub>'+(arr||[]).map(v=>cur===v?('['+v+']'):v).join('|')+'</sub>';
ctx._vcapTog=(l,arr,cur,fn)=>'<tog>'+(arr||[]).map(v=>(cur||[]).indexOf(v)>=0?('['+v+']'):v).join('|')+'</tog>';
ctx._vcapAddBtn=(sec,fal,on,lab)=>'<add dis='+(fal.length?1:0)+'>';
ctx._vcapMotivoHTML=()=>'<mot>';
ctx._vcapField=(sec,k,v)=>{if(ctx._VCAP[sec].build)ctx._VCAP[sec].build[k]=v;};
ctx._vcapRenderSec=function(){};
ctx._vcapHoyISO=()=>'2026-12-21';
ctx._vcapProc=sec=>{var p=ctx._VCAP[sec].proc;if(!p)p=ctx._VCAP[sec].proc={tipo:'fisio',fecha:''};return p;};
ctx.__TXT={sig:'',pal:'',prb:''};
ctx._vcapGet=sec=>ctx.__TXT[sec]||''; ctx._vcapSet=(sec,v)=>{ctx.__TXT[sec]=v;};
ctx._vcapSinFrase=sec=>sec==='sig'?'Sin edema ni otros signos':sec==='pal'?'Sin hallazgos a la palpación':'';
ctx._vcapAppend=(sec,line)=>{};
ctx._VCAP={sig:{estado:'con',build:null,zona:null,proc:null,q:'',zonaOpen:false,_ownedText:[]},pal:{estado:'con',build:null,zona:null,proc:null,q:'',zonaOpen:false,_ownedText:[]},prb:{estado:'real',build:null,zona:null,proc:null,q:'',zonaOpen:false,_ownedText:[]}};
ctx._VCAP_EST={sig:[],pal:[],prb:[]};
// pushEst que PRESERVA id existente (igual que el fix de index) para verificar P1.3
ctx._vcapPushEst=function(sec,o){o.seccion=sec;try{var n=ctx._qaNorm(o.texto||'');if(n&&(ctx._VCAP_EST[sec]||[]).some(x=>ctx._qaNorm(x.texto||'')===n))return;}catch(e){}o.id=o.id||('h'+Date.now().toString(36)+Math.random().toString(36).slice(2,6));if(!o.procedencia){var p=ctx._vcapProc(sec);o.procedencia={tipo:p.tipo,fecha:p.fecha};}ctx._VCAP_EST[sec].push(o);};
ctx._vcapHallazgos=function(){var out=[];['sig','pal','prb'].forEach(s=>(ctx._VCAP_EST[s]||[]).forEach(o=>{var c=Object.assign({},o);c.fechaAlta='2026-12-21';c.fuente='valoracion';c.reeval=[];out.push(c);}));return out;};
ctx._VCAP_RES=['Positivo','Negativo','No concluyente','No realizada'];
ctx._VCAP_LADOSP=['Derecho','Izquierdo','Bilateral','No aplica'];
ctx._VCAP_GRADO=['Leve','Moderado','Marcado'];
ctx._VCAP_INTENS=['Leve','Moderada','Marcada']; ctx._VCAP_LADOS=['Derecho','Izquierdo','Bilateral'];
ctx._VCAP_REG=['Anterior','Posterior','Medial','Lateral','Difuso'];
ctx._vcapFaltanSig=function(b){var f=[];if(b.signo==='Otro'&&!(b.otro||'').trim())f.push('cuál signo');if(!b.lado)f.push('lado');return f;};
ctx._vcapFaltanPrb=function(b){var f=[];if(b.name==='Otra'&&!(b.custom||'').trim())f.push('nombre');if(!b.res)f.push('resultado');if(!b.lado)f.push('lado');if(b.res==='No realizada'&&!(b.resp||'').trim())f.push('motivo');return f;};
ctx._VCAP_SIGNOS=['Edema','Equimosis','Calor','Enrojecimiento','Derrame local','Otro'];
vm.createContext(ctx);
vm.runInContext(tiss+'\n'+catalog+'\n'+newmod,ctx,{filename:'v3'});
vm.runInContext(`
var _VCAP_ZS={},_VCAP_ZN={},_VCAP_FEM={},_VCAP_ZOPC=[];
Object.keys(_VCAP_MAPA).forEach(function(k){var c=_VCAP_MAPA[k];_VCAP_ZS[k]=c.zs||k;_VCAP_ZN[k]=c.zn||'';if(c.fem)_VCAP_FEM[k]=1;if(k!=='_general')_VCAP_ZOPC.push(k);});
function _vcapSecZona(sec){return (_VCAP[sec]&&_VCAP[sec].zona)||'_general';}
function _vcapCat(z){return _VCAP_MAPA[z]||_VCAP_MAPA._general;}
function _vcapZS(z){return (_VCAP_ZS&&_VCAP_ZS[z])||z;}
function _vcapZN(z){return (_VCAP_ZN&&_VCAP_ZN[z])||'';}
`,ctx);

const V=ctx._VCAP, EST=ctx._VCAP_EST, F3=ctx._VCAP_FIND, esNeg=ctx._vcapEsNeg;
function reset(){ EST.sig.length=0;EST.pal.length=0;EST.prb.length=0; ['sig','pal','prb'].forEach(s=>{V[s].build=null;V[s]._ownedText=[];ctx.__TXT[s]='';}); }

// ===================== P1.1 — hallazgos contradictorios =====================
reset(); V.pal.zona='rodilla';
const cat=ctx._vcapCat('rodilla');
const tend=(cat.pal||[]).find(s=>s.t==='tendon'); // tendón tiene 'Dolor localizado' y 'Sin dolor localizado'
ok(!!tend,'P1.1 hay tendón en rodilla');
const fT=ctx._vcapFindFor('tendon'); const pos=fT.find(x=>!esNeg(x)), neg=fT.find(x=>esNeg(x));
ok(!!pos&&!!neg&&/^sin/i.test(neg),'P1.1 tendón ofrece positivo + negación «Sin …»');
ctx._vcapPalPick(tend.n);
ctx._vcapPalHall(pos);                 // marca positivo
ok(V.pal.build.hall.length===1&&V.pal.build.hall[0]===pos,'P1.1 positivo marcado');
ctx._vcapPalHall(neg);                 // marca negación -> excluye el positivo
ok(V.pal.build.hall.length===1&&V.pal.build.hall[0]===neg,'P1.1 marcar «Sin …» excluye el positivo (queda solo la negación)');
ctx._vcapPalHall(pos);                 // marca positivo -> quita la negación
ok(V.pal.build.hall.length===1&&V.pal.build.hall[0]===pos,'P1.1 marcar positivo quita la negación (no coexisten)');
// validación antes de agregar: estado contradictorio forzado NO pasa
V.pal.build.hall=[pos,neg];
ok(ctx._vcapFaltanPal(V.pal.build).some(x=>/contradictorios/.test(x)),'P1.1 _vcapFaltanPal detecta contradicción');
const nAntes=EST.pal.length; ctx._vcapPalAdd();
ok(EST.pal.length===nAntes,'P1.1 _vcapPalAdd NO agrega un hallazgo contradictorio (valida antes de agregar)');
// exclusión genérica: para TODOS los tejidos con negación
let tejOk=0, tejNeg=0;
Object.keys(F3).forEach(function(tj){
  const lst=F3[tj]; const n=lst.find(x=>esNeg(x)); const p=lst.find(x=>!esNeg(x)&&x!=='Otro');
  if(!n) return; tejNeg++;
  V.pal.build={name:'x',struct:null,tejido:tj,hall:[],grados:{},lado:'Derecho',extra:[],zona:'rodilla'};
  ctx._vcapPalHall(p); ctx._vcapPalHall(n);
  const soloNeg=V.pal.build.hall.length===1&&V.pal.build.hall[0]===n;
  ctx._vcapPalHall(p); // positivo quita negación
  const sinNeg=!V.pal.build.hall.some(esNeg);
  if(soloNeg&&sinNeg) tejOk++;
});
ok(tejNeg>=9&&tejOk===tejNeg,'P1.1 exclusión funciona en TODOS los tejidos con negación ('+tejOk+'/'+tejNeg+')');
// bilateralidad conservada en la captura
reset(); V.pal.zona='rodilla'; ctx._vcapPalPick(tend.n); ctx._vcapPalHall(pos); ctx._vcapPalB('lado','Bilateral'); ctx._vcapPalAdd();
ok(EST.pal.length===1&&EST.pal[0].lado==='Bilateral'&&/bilateral/i.test(EST.pal[0].texto),'P1.1/bilateralidad: lado Bilateral se conserva');

// ===================== P1.2 — texto manual preservado =====================
// PAL: nota libre + agregar/editar/eliminar conserva la nota
reset(); V.pal.zona='rodilla';
const MAN='nota libre del fisio: molestia difusa al final del dia';
ctx.__TXT.pal=MAN; V.pal._ownedText=[]; // texto manual escrito a mano, sin chips
ctx._vcapPalPick(tend.n); ctx._vcapPalHall(pos); ctx._vcapPalAdd();
ok(ctx.__TXT.pal.indexOf(MAN)>=0,'P1.2 pal: al AGREGAR un chip se conserva el texto manual');
ok(ctx.__TXT.pal.indexOf(EST.pal[0].texto)>=0,'P1.2 pal: el hallazgo estructurado también está en el espejo');
const idEd=EST.pal[0].id;
ctx._vcapEditPal(idEd); ctx._vcapPalB('lado','Izquierdo'); ctx._vcapPalAdd();
ok(ctx.__TXT.pal.indexOf(MAN)>=0,'P1.2 pal: al EDITAR se conserva el texto manual');
ctx._vcapDelEntry('pal',EST.pal[0].id);
ok(ctx.__TXT.pal.indexOf(MAN)>=0&&EST.pal.length===0,'P1.2 pal: al ELIMINAR el chip se conserva el texto manual');
ok(ctx._qaNorm(ctx.__TXT.pal)===ctx._qaNorm(MAN),'P1.2 pal: tras borrar el chip queda SOLO la nota manual');
// SIG: manual preservado al agregar
reset(); V.sig.zona='rodilla';
const MSIG='comentario manual: refiere hinchazon matutina';
ctx.__TXT.sig=MSIG; V.sig._ownedText=[];
ctx._vcapSigPick('Edema'); /* lado ya heredado 'Derecho' */ ctx._vcapSigAdd();
ok(ctx.__TXT.sig.indexOf(MSIG)>=0&&EST.sig.length===1,'P1.2 sig: texto manual preservado al agregar');
// PRB: manual preservado al agregar
reset(); V.prb.zona='rodilla'; V.prb.estado='real';
const MPRB='observacion manual: dolor global anterior';
ctx.__TXT.prb=MPRB; V.prb._ownedText=[];
const pru0=(cat.prueba||[])[0]; ctx._vcapPrbPick(pru0.n,0); ctx._vcapPrbB('res','Positivo'); ctx._vcapPrbAdd();
ok(ctx.__TXT.prb.indexOf(MPRB)>=0&&EST.prb.length===1,'P1.2 prb: texto manual preservado al agregar');
// restore: ledger sembrado con los textos restaurados -> borrar conserva manual
reset(); V.pal.zona='rodilla'; ctx._vcapPalPick(tend.n); ctx._vcapPalHall(pos); ctx._vcapPalAdd();
const estTxt=EST.pal[0].texto;
ctx.__TXT.pal='nota previa del fisio; '+estTxt; // simula borrador restaurado con manual + chip
V.pal._ownedText=[estTxt];                        // _altaVcapRestore siembra el ledger
ctx._vcapDelEntry('pal',EST.pal[0].id);
ok(/nota previa del fisio/.test(ctx.__TXT.pal)&&ctx.__TXT.pal.indexOf(estTxt)<0,'P1.2 restore: borrar el chip conserva la nota manual previa y quita solo el chip');

// ===================== P1.3 — edición segura de prueba + id/procedencia =====================
reset(); V.prb.zona='rodilla'; V.prb.estado='real';
const pA=(cat.prueba||[])[0]; ctx._vcapPrbPick(pA.n,0); ctx._vcapPrbB('res','Positivo'); /* lado ya heredado 'Derecho' */ ctx._vcapPrbAdd();
const A=EST.prb[0], idA=A.id, procA=JSON.stringify(A.procedencia);
ok(EST.prb.length===1,'P1.3 prueba A agregada');
// edición normal: cambia resultado, CONSERVA id y procedencia
ctx._vcapEditPrb(idA); ctx._vcapPrbB('res','Negativo'); ctx._vcapPrbAdd();
ok(EST.prb.length===1&&EST.prb[0].resultado==='Negativo','P1.3 edición cambia resultado sin duplicar');
ok(EST.prb[0].id===idA,'P1.3 la edición CONSERVA el identificador (id)');
ok(JSON.stringify(EST.prb[0].procedencia)===procA,'P1.3 la edición conserva la procedencia');
// segunda prueba B
const pB=(cat.prueba||[])[1]; ctx._vcapPrbPick(pB.n,0); ctx._vcapPrbB('res','Positivo'); ctx._vcapPrbB('lado','Izquierdo'); ctx._vcapPrbAdd();
ok(EST.prb.length===2,'P1.3 prueba B agregada');
const B=EST.prb[1], idB=B.id, txtB=B.texto;
// cancelación por duplicado: editar B para que sea EXACTO a A -> se rechaza y B queda íntegro
ctx._vcapEditPrb(idB); V.prb.build.name=A.prueba; ctx._vcapPrbB('res','Negativo'); ctx._vcapPrbB('lado','Derecho');
ctx._toasts.length=0; ctx._vcapPrbAdd();
ok(EST.prb.length===2,'P1.3 edición->duplicado NO borra ni agrega (sigue habiendo 2)');
const Bnow=EST.prb.find(x=>x.id===idB);
ok(!!Bnow&&Bnow.texto===txtB,'P1.3 al cancelar por duplicado, el registro original B se conserva ÍNTEGRO (id+texto+datos)');
ok(EST.prb.some(x=>x.id===idA),'P1.3 la prueba A también sigue intacta');
ok(ctx._toasts.some(t=>/ya está registrada/.test(t[0])),'P1.3 avisa duplicado en vez de perder datos');
// cancelación por falta de requerido: editar y borrar resultado -> no se borra el original
const C0=EST.prb.length; ctx._vcapEditPrb(idB); V.prb.build.res=''; ctx._vcapPrbAdd();
ok(EST.prb.length===C0&&EST.prb.some(x=>x.id===idB),'P1.3 edición sin resultado no borra el original (falta requerido)');
// pal/sig también preservan id al editar
reset(); V.pal.zona='rodilla'; ctx._vcapPalPick(tend.n); ctx._vcapPalHall(pos); ctx._vcapPalAdd();
const idP=EST.pal[0].id; ctx._vcapEditPal(idP); ctx._vcapPalB('lado','Bilateral'); ctx._vcapPalAdd();
ok(EST.pal.length===1&&EST.pal[0].id===idP,'P1.3 pal: edición conserva id');
reset(); V.sig.zona='rodilla'; ctx._vcapSigPick('Edema'); /* lado ya heredado 'Derecho' */ ctx._vcapSigAdd();
const idS=EST.sig[0].id; ctx._vcapEditSig(idS); ctx._vcapSigB('inten','Moderada'); ctx._vcapSigAdd();
ok(EST.sig.length===1&&EST.sig[0].id===idS,'P1.3 sig: edición conserva id');

console.log('P1 REGRESIÓN:  PASS='+P+'  FAIL='+F);
if(F){ console.log('FALLOS:'); fail.forEach(m=>console.log(' -',m)); process.exit(1);} else console.log('✅ P1.1 + P1.2 + P1.3 verificados (contradicción, texto manual, edición segura)');
