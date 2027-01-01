// Regresión P1 (auditorías 1ª y 2ª de ChatGPT sobre el PR #737).
// 1ª: exclusión, texto manual, edición segura.  2ª:
//  (A) exclusión SEMÁNTICA por atributo: «Engrosamiento palpable» + «Sin dolor» COEXISTEN;
//      «Dolor …» + «Sin dolor …» se excluyen; grados compatibles se conservan; todos los tejidos.
//      + contradicción entre registros SEPARADOS y borradores restaurados.
//  (B) _vcapRebuildText conserva el texto manual ÍNTEGRO (negaciones «No evaluado…», ';', saltos de línea).
//  (C) borrar una prueba con ';' en la respuesta no deja texto clínico huérfano (sin split(';')).
// Cubre: signos, palpación, pruebas; edición, eliminación, recuperación de borrador, guardado, reapertura.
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
ctx._qaPrbDup=function(){return true;};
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
ctx._VCAP_SINON={'angular de la escapula':'Elevador de la escápula','angular del omoplato':'Elevador de la escápula','elevador de la escapula':'Elevador de la escápula'};
ctx._vcapCanonEstr=function(name){ if(!name) return name; var k=String(name).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim(); return ctx._VCAP_SINON[k]||name; };
ctx._VCAP={sig:{estado:'con',build:null,zona:null,proc:null,q:'',zonaOpen:false,_manual:'',_genBlock:''},pal:{estado:'con',build:null,zona:null,proc:null,q:'',zonaOpen:false,_manual:'',_genBlock:''},prb:{estado:'real',build:null,zona:null,proc:null,q:'',zonaOpen:false,_manual:'',_genBlock:''}};
ctx._VCAP_EST={sig:[],pal:[],prb:[]};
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
vm.runInContext(tiss+'\n'+catalog+'\n'+newmod,ctx,{filename:'v4'});
vm.runInContext(`
var _VCAP_ZS={},_VCAP_ZN={},_VCAP_FEM={},_VCAP_ZOPC=[];
Object.keys(_VCAP_MAPA).forEach(function(k){var c=_VCAP_MAPA[k];_VCAP_ZS[k]=c.zs||k;_VCAP_ZN[k]=c.zn||'';if(c.fem)_VCAP_FEM[k]=1;if(k!=='_general')_VCAP_ZOPC.push(k);});
function _vcapSecZona(sec){return (_VCAP[sec]&&_VCAP[sec].zona)||'_general';}
function _vcapCat(z){return _VCAP_MAPA[z]||_VCAP_MAPA._general;}
function _vcapZS(z){return (_VCAP_ZS&&_VCAP_ZS[z])||z;}
function _vcapZN(z){return (_VCAP_ZN&&_VCAP_ZN[z])||'';}
`,ctx);

const V=ctx._VCAP, EST=ctx._VCAP_EST, F4=ctx._VCAP_FIND, confl=ctx._vcapHallConflict, axis=ctx._vcapAxis;
function reset(){ EST.sig.length=0;EST.pal.length=0;EST.prb.length=0; ['sig','pal','prb'].forEach(s=>{V[s].build=null;V[s]._manual='';V[s]._genBlock='';ctx.__TXT[s]='';}); ctx._toasts.length=0; }
const cat=ctx._vcapCat('rodilla');
const tend=(cat.pal||[]).find(s=>s.t==='tendon');

// =============== 2ª AUDITORÍA · (A) exclusión SEMÁNTICA por atributo ===============
// Engrosamiento palpable (estructura) + Sin dolor (ausencia de dolor) DEBEN coexistir
reset(); V.pal.zona='rodilla'; ctx._vcapPalPick(tend.n);
ctx._vcapPalHall('Engrosamiento palpable');       // positivo estructural
ctx._vcapPalHall('Sin dolor localizado');          // ausencia de dolor
ok(V.pal.build.hall.indexOf('Engrosamiento palpable')>=0 && V.pal.build.hall.indexOf('Sin dolor localizado')>=0,
   '(A) «Engrosamiento palpable» y «Sin dolor localizado» COEXISTEN (ejes distintos)');
ok(ctx._vcapFaltanPal(V.pal.build).every(x=>!/contradictorios/.test(x)),'(A) no se marca contradicción entre ejes distintos');
// Dolor localizado + Sin dolor localizado se EXCLUYEN (mismo eje, polaridad opuesta)
ctx._vcapPalHall('Dolor localizado');              // positivo de dolor -> quita la negación de dolor, deja engrosamiento
ok(V.pal.build.hall.indexOf('Sin dolor localizado')<0 && V.pal.build.hall.indexOf('Dolor localizado')>=0 && V.pal.build.hall.indexOf('Engrosamiento palpable')>=0,
   '(A) «Dolor localizado» excluye «Sin dolor localizado» pero CONSERVA «Engrosamiento palpable»');
ctx._vcapPalHall('Sin dolor localizado');          // negación de dolor -> quita el positivo de dolor, deja engrosamiento
ok(V.pal.build.hall.indexOf('Dolor localizado')<0 && V.pal.build.hall.indexOf('Engrosamiento palpable')>=0,
   '(A) «Sin dolor localizado» excluye «Dolor localizado» pero CONSERVA «Engrosamiento palpable»');
// grados compatibles se conservan al togglear la negación de dolor
reset(); V.pal.zona='rodilla'; ctx._vcapPalPick(tend.n);
ctx._vcapPalHall('Engrosamiento palpable'); ctx._vcapPalGrado('Engrosamiento palpable','Moderado');
ctx._vcapPalHall('Dolor localizado'); ctx._vcapPalHall('Sin dolor localizado'); // dolor+/- entran y salen; engrosamiento intacto
ok((V.pal.build.grados||{})['Engrosamiento palpable']==='Moderado' && V.pal.build.hall.indexOf('Engrosamiento palpable')>=0,
   '(A) el grado del hallazgo compatible (engrosamiento) se conserva al excluir dolor');
// contradicción de dolor sí se bloquea antes de agregar (estado forzado)
reset(); V.pal.zona='rodilla'; ctx._vcapPalPick(tend.n); V.pal.build.hall=['Dolor localizado','Sin dolor localizado'];
ok(ctx._vcapFaltanPal(V.pal.build).some(x=>/contradictorios/.test(x)),'(A) contradicción de dolor (mismo eje) sí se detecta en _vcapFaltanPal');
const n0=EST.pal.length; ctx._vcapPalAdd(); ok(EST.pal.length===n0,'(A) _vcapPalAdd NO agrega un estado contradictorio');
// exclusión semántica correcta en TODOS los tejidos: la negación convive con positivos de OTRO eje y excluye su propio eje
let tejPares=0, tejOK=0;
Object.keys(F4).forEach(function(tj){
  const lst=F4[tj]; const neg=lst.find(x=>axis(x).neg && axis(x).ax!=='*'); if(!neg) return;
  const negAx=axis(neg).ax;
  const samePos=lst.find(x=>!axis(x).neg && axis(x).ax===negAx && !axis(x).excl); // positivo del MISMO eje
  const otherPos=lst.find(x=>!axis(x).neg && axis(x).ax!==negAx && x!=='Otro' && !axis(x).excl); // positivo de OTRO eje
  if(!samePos||!otherPos) return; tejPares++;
  const mismoEjeRiñe=confl(neg,samePos)===true;
  const otroEjeCoexiste=confl(neg,otherPos)===false;
  if(mismoEjeRiñe&&otroEjeCoexiste) tejOK++;
  else fail.push('(A) tejido '+tj+': mismoEje='+mismoEjeRiñe+' otroEje='+otroEjeCoexiste);
});
ok(tejPares>=6 && tejOK===tejPares,'(A) exclusión semántica correcta en TODOS los tejidos con par neg/pos ('+tejOK+'/'+tejPares+')');
// neurovascular: pulso es eje de valor único (presente vs ausente riñen; pulso vs llenado coexisten)
ok(confl('Pulso presente','Pulso ausente')===true,'(A) pulso: «presente» y «ausente» se excluyen (valor único)');
ok(confl('Pulso presente','Llenado capilar retardado')===false,'(A) pulso y llenado coexisten (ejes distintos)');
// piel: «Sin alteración» es negación GLOBAL -> excluye cualquier otro
ok(confl('Sin alteración','Eritema')===true && confl('Eritema','Dolor')===false,'(A) piel: «Sin alteración» es global; positivos distintos coexisten');

// contradicción entre REGISTROS SEPARADOS (misma estructura + lado)
reset(); V.pal.zona='rodilla';
ctx._vcapPalPick(tend.n); ctx._vcapPalHall('Dolor localizado'); ctx._vcapPalAdd(); // A: dolor, Derecho
ok(EST.pal.length===1,'(A) registro A agregado');
ctx._vcapPalPick(tend.n); ctx._vcapPalHall('Sin dolor localizado'); /* lado Derecho heredado */ ctx._toasts.length=0; ctx._vcapPalAdd();
ok(EST.pal.length===1 && ctx._toasts.some(t=>/contradictorio/.test(t[0])),'(A) registro B contradictorio (misma estructura+lado) se BLOQUEA');
ctx._vcapPalPick(tend.n); ctx._vcapPalHall('Sin dolor localizado'); ctx._vcapPalB('lado','Izquierdo'); ctx._vcapPalAdd();
ok(EST.pal.length===2,'(A) mismo hallazgo opuesto en OTRO lado SÍ se permite');
// borrador restaurado: siembra EST + _genBlock (como _altaVcapRestore) y valida contradicción en el siguiente alta
reset(); V.pal.zona='rodilla';
EST.pal.push({id:'x1',estructuras:[tend.n],hallazgos:[{tipo:'Dolor localizado',grado:''}],lado:'Derecho',zona:'rodilla',tejido:'tendon',metodo:'palpacion',texto:'t restaurado'});
V.pal._genBlock='t restaurado'; ctx.__TXT.pal='t restaurado';
ctx._vcapPalPick(tend.n); ctx._vcapPalHall('Sin dolor localizado'); ctx._toasts.length=0; ctx._vcapPalAdd();
ok(EST.pal.length===1 && ctx._toasts.some(t=>/contradictorio/.test(t[0])),'(A) contradicción contra un registro de BORRADOR restaurado se detecta');

// =============== 2ª AUDITORÍA · (B) texto manual ÍNTEGRO (No evaluado / ';' / salto de línea) ===============
reset(); V.pal.zona='rodilla';
const MAN='No evaluado por dolor agudo; pendiente de RM.\nSegunda línea del fisio: (sin cambios)';
ctx.__TXT.pal=MAN; V.pal._genBlock='';
ctx._vcapPalPick(tend.n); ctx._vcapPalHall('Dolor localizado'); ctx._vcapPalAdd();
ok(ctx.__TXT.pal.indexOf(MAN)>=0,'(B) al AGREGAR, el texto manual «No evaluado…; …\\n…» se conserva ÍNTEGRO');
ok(ctx.__TXT.pal.indexOf(EST.pal[0].texto)>=0,'(B) el hallazgo generado se añade sin pisar el manual');
const idB=EST.pal[0].id; ctx._vcapEditPal(idB); ctx._vcapPalB('lado','Izquierdo'); ctx._vcapPalAdd();
ok(ctx.__TXT.pal.indexOf(MAN)>=0,'(B) al EDITAR, el texto manual sigue ÍNTEGRO');
ctx._vcapDelEntry('pal',EST.pal[0].id);
ok(ctx.__TXT.pal===MAN,'(B) al ELIMINAR el chip, queda EXACTAMENTE el texto manual (negación+;+salto de línea intactos)');
// signos: manual con «No evaluado» preservado
reset(); V.sig.zona='rodilla'; const MS='No evaluado; revisar la próxima sesión'; ctx.__TXT.sig=MS; V.sig._genBlock='';
ctx._vcapSigPick('Edema'); ctx._vcapSigAdd();
ok(ctx.__TXT.sig.indexOf(MS)>=0 && EST.sig.length===1,'(B) signos: texto manual con «No evaluado»+; preservado al agregar');
ctx._vcapDelEntry('sig',EST.sig[0].id); ok(ctx.__TXT.sig===MS,'(B) signos: al eliminar, queda exactamente el manual');

// =============== 2ª AUDITORÍA · (C) borrar prueba con ';' en la respuesta no deja texto huérfano ===============
reset(); V.prb.zona='rodilla'; V.prb.estado='real';
const pru=(cat.prueba||[])[0];
ctx._vcapPrbPick(pru.n,0); ctx._vcapPrbB('res','Positivo'); ctx._vcapField('prb','resp','dolor en arco; chasquido audible; aprensión'); ctx._vcapPrbAdd();
ok(EST.prb.length===1 && /;/.test(EST.prb[0].texto),"(C) prueba con punto y coma en la respuesta agregada");
const prbTxt=EST.prb[0].texto;
ctx._vcapDelEntry('prb',EST.prb[0].id);
ok(EST.prb.length===0,'(C) la prueba se elimina (tarjeta fuera)');
ok(ctx.__TXT.prb===''&&ctx.__TXT.prb.indexOf('chasquido')<0,'(C) NO queda texto clínico huérfano tras borrar (sin split(";"))');
// con texto manual que también tiene ';'
reset(); V.prb.zona='rodilla'; V.prb.estado='real';
const MPRB='Observación manual del fisio; con punto y coma'; ctx.__TXT.prb=MPRB; V.prb._genBlock='';
ctx._vcapPrbPick(pru.n,0); ctx._vcapPrbB('res','Positivo'); ctx._vcapField('prb','resp','clic; resalte'); ctx._vcapPrbAdd();
ok(ctx.__TXT.prb.indexOf(MPRB)>=0,"(C) manual con punto y coma preservado al agregar la prueba");
ctx._vcapDelEntry('prb',EST.prb[0].id);
ok(ctx.__TXT.prb===MPRB,"(C) al borrar la prueba, queda EXACTAMENTE el manual (su punto y coma intacto), sin fragmentos de la prueba");

// =============== 1ª auditoría: edición segura + id/procedencia (se mantiene) ===============
reset(); V.prb.zona='rodilla'; V.prb.estado='real';
const pA=(cat.prueba||[])[0]; ctx._vcapPrbPick(pA.n,0); ctx._vcapPrbB('res','Positivo'); ctx._vcapPrbAdd();
const A=EST.prb[0], idA=A.id, procA=JSON.stringify(A.procedencia);
ctx._vcapEditPrb(idA); ctx._vcapPrbB('res','Negativo'); ctx._vcapPrbAdd();
ok(EST.prb.length===1 && EST.prb[0].resultado==='Negativo' && EST.prb[0].id===idA && JSON.stringify(EST.prb[0].procedencia)===procA,
   'P1.3 edición de prueba conserva id+procedencia y no duplica');
const pB=(cat.prueba||[])[1]; ctx._vcapPrbPick(pB.n,0); ctx._vcapPrbB('res','Positivo'); ctx._vcapPrbB('lado','Izquierdo'); ctx._vcapPrbAdd();
const idB2=EST.prb[1].id, txtB=EST.prb[1].texto;
ctx._vcapEditPrb(idB2); V.prb.build.name=A.prueba; ctx._vcapPrbB('res','Negativo'); ctx._vcapPrbB('lado','Derecho'); ctx._toasts.length=0; ctx._vcapPrbAdd();
ok(EST.prb.length===2 && (EST.prb.find(x=>x.id===idB2)||{}).texto===txtB,'P1.3 cancelar por duplicado conserva el registro original íntegro');

// =============== reapertura (snapshot/restore) + guardado (collect) coherentes ===============
reset(); V.pal.zona='rodilla'; ctx._vcapPalPick(tend.n); ctx._vcapPalHall('Engrosamiento palpable'); ctx._vcapPalHall('Sin dolor localizado'); ctx._vcapPalAdd();
const snapEst=JSON.parse(JSON.stringify(EST)); const snapTxt=ctx.__TXT.pal;
// simula reapertura/restore: limpia y restaura
EST.pal.length=0; ctx.__TXT.pal=''; V.pal._genBlock='';
EST.pal.push.apply(EST.pal, snapEst.pal); ctx.__TXT.pal=snapTxt; V.pal._genBlock=(EST.pal).map(o=>o.texto||'').filter(Boolean).join('; ');
const coll=ctx._vcapHallazgos().filter(h=>h.seccion==='pal');
ok(coll.length===1 && (coll[0].hallazgos||[]).length===2,'reapertura: el hallazgo con 2 atributos compatibles se conserva para guardado/SOAP/reporte');
ctx._vcapDelEntry('pal',EST.pal[0].id);
ok(ctx.__TXT.pal==='' ,'reapertura: tras restaurar, eliminar el chip deja el espejo limpio (coherente)');

// =============== 3ª AUDITORÍA · (D) edición MANUAL del texto generado no crea contradicciones ni huérfanos ===============
// Repro exacto de ChatGPT: Lachman + obs "ZZ inicial; segunda parte" -> editar a mano el texto generado
// ("ZZ inicial"->"ZZ corregido") -> editar la tarjeta a Negativo -> NO deben coexistir positivo y negativo;
// al eliminar la tarjeta NO debe quedar el positivo anterior.
reset(); V.prb.zona='rodilla'; V.prb.estado='real';
var pL=(cat.prueba||[])[0];
ctx._vcapPrbPick(pL.n,0); ctx._vcapPrbB('res','Positivo'); ctx._vcapField('prb','resp','ZZ inicial; segunda parte'); ctx._vcapPrbAdd();
ok(/positivo/i.test(ctx.__TXT.prb) && /ZZ inicial/.test(ctx.__TXT.prb),'(D) prueba positiva con obs "ZZ inicial; segunda parte" agregada');
var idD=EST.prb[0].id;
// 2) el fisio edita A MANO el texto generado en el campo
ctx.__TXT.prb=ctx.__TXT.prb.replace('ZZ inicial','ZZ corregido');
// 3) edita la TARJETA y cambia el resultado a Negativo
ctx._vcapEditPrb(idD); ctx._vcapPrbB('res','Negativo'); ctx._vcapPrbAdd();
ok(/negativo/i.test(ctx.__TXT.prb),'(D) tras editar la tarjeta a Negativo, el campo dice negativo');
ok(!/positivo/i.test(ctx.__TXT.prb),'(D) NO coexisten positivo y negativo (el bloque se regenera del dato estructurado)');
ok(EST.prb.length===1 && EST.prb[0].resultado==='Negativo','(D) una sola prueba estructurada, negativa');
// 5) eliminar la tarjeta -> no queda el positivo anterior
ctx._vcapDelEntry('prb',EST.prb[0].id);
ok(EST.prb.length===0 && !/positivo/i.test(ctx.__TXT.prb) && ctx.__TXT.prb==='','(D) al eliminar la tarjeta NO queda el positivo anterior (sin huérfano)');

// =============== 3ª AUDITORÍA · (E) edición manual PARCIAL del texto LIBRE se conserva ===============
// El fisio escribe nota libre, agrega un chip, edita su nota libre (no el generado) y agrega/elimina otro chip.
reset(); V.pal.zona='rodilla';
ctx.__TXT.pal='nota libre inicial del fisio'; // texto manual (sin chips aún)
ctx._vcapPalPick(tend.n); ctx._vcapPalHall('Dolor localizado'); ctx._vcapPalAdd();
ok(/nota libre inicial del fisio/.test(ctx.__TXT.pal),'(E) nota libre conservada al agregar el 1.er chip');
var genBlk=(EST.pal).map(function(o){return o.texto;}).join('; ');
// el fisio edita SU nota libre (parte manual), dejando el bloque generado intacto
ctx.__TXT.pal='nota libre CORREGIDA por el fisio'+'\n'+genBlk;
ctx._vcapPalPick(tend.n); ctx._vcapPalHall('Engrosamiento palpable'); ctx._vcapPalB('lado','Izquierdo'); ctx._vcapPalAdd();
ok(/nota libre CORREGIDA por el fisio/.test(ctx.__TXT.pal) && !/nota libre inicial/.test(ctx.__TXT.pal),'(E) edición manual PARCIAL del texto libre se conserva al agregar otro chip');
ok(EST.pal.length===2,'(E) ambos hallazgos presentes');
// eliminar un chip conserva la nota libre corregida
ctx._vcapDelEntry('pal',EST.pal[0].id);
ok(/nota libre CORREGIDA por el fisio/.test(ctx.__TXT.pal),'(E) la nota libre corregida sobrevive al eliminar un chip');

console.log('P1 REGRESIÓN (1ª+2ª+3ª auditoría):  PASS='+P+'  FAIL='+F);
if(F){ console.log('FALLOS:'); fail.forEach(m=>console.log(' -',m)); process.exit(1);} else console.log('✅ exclusión semántica, texto manual íntegro y borrado sin huérfanos verificados');
