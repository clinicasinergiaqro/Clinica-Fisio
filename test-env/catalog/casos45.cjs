// 45 casos clínicos (3/región) manejando las funciones de commit REALES (newmod.js) + catálogo real.
const fs=require('fs'),vm=require('vm');
const HERE=__dirname;
const catalog=fs.readFileSync(HERE+'/catalog_js.txt','utf8');
const tiss=fs.readFileSync(HERE+'/tissuemaps.js','utf8');
const newmod=fs.readFileSync(HERE+'/newmod.js','utf8');
// ---- contexto con stubs de los helpers que newmod usa (los que vienen del resto de index.html) ----
const ctx={};
ctx.document={getElementById:function(){return {value:'',innerHTML:'',style:{}};}};
ctx.window=ctx;
ctx._qaNorm=function(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim();};
ctx._qaSide=function(){return '';};
ctx._qaPrbDup=function(){return true;};
ctx._vcapHt=function(s){return String(s);};
ctx._vcapEsc=function(s){return String(s).replace(/\\/g,'\\\\').replace(/'/g,"\\'");};
ctx._vcapCap=function(s){s=String(s);return s.charAt(0).toUpperCase()+s.slice(1);};
ctx._vcapUnir=function(a){return a.length>1?a.slice(0,-1).join(', ')+' y '+a[a.length-1]:(a[0]||'');};
ctx._vcapSub=function(){return '';};
ctx._vcapTog=function(){return '';};
ctx._vcapAddBtn=function(){return '';};
ctx._vcapMotivoHTML=function(){return '';};
ctx._vcapZonaPickerHTML=function(){return '<zona>';};
ctx._vcapProcHTML=function(){return '';};
ctx._vcapField=function(sec,k,v){if(ctx._VCAP[sec].build)ctx._VCAP[sec].build[k]=v;};
ctx._vcapRenderSec=function(){};
ctx._vcapHoyISO=function(){return '2026-12-21';};
ctx._vcapProc=function(sec){var p=ctx._VCAP[sec].proc;if(!p)p=ctx._VCAP[sec].proc={tipo:'fisio',fecha:''};return p;};
// texto espejo por sección (in-memory)
ctx.__TXT={sig:'',pal:'',prb:''};
ctx._vcapGet=function(sec){return ctx.__TXT[sec]||'';};
ctx._vcapSet=function(sec,v){ctx.__TXT[sec]=v;};
ctx._vcapSinFrase=function(sec){return sec==='sig'?'Sin edema ni otros signos':sec==='pal'?'Sin hallazgos a la palpación':'';};
ctx._vcapAppend=function(sec,line){var cur=(ctx._vcapGet(sec)||'').trim();if(cur.split(';').some(function(x){return ctx._qaNorm(x)===ctx._qaNorm(line);}))return;if(cur===''||cur===ctx._vcapSinFrase(sec)||/^No evaluado/.test(cur))ctx._vcapSet(sec,line);else ctx._vcapSet(sec,cur+'; '+line);};
ctx._VCAP={sig:{estado:'pendiente',build:null,zona:null,proc:null,q:''},pal:{estado:'pendiente',build:null,zona:null,proc:null,q:''},prb:{estado:'pendiente',build:null,zona:null,proc:null,q:''}};
ctx._VCAP_EST={sig:[],pal:[],prb:[]};
ctx._vcapPushEst=function(sec,o){o.seccion=sec;try{var _n=ctx._qaNorm(o.texto||'');if(_n&&(ctx._VCAP_EST[sec]||[]).some(function(x){return ctx._qaNorm(x.texto||'')===_n;}))return;}catch(e){}o.id='h'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);if(!o.procedencia){var p=ctx._vcapProc(sec);o.procedencia={tipo:p.tipo||'fisio',fecha:p.fecha||''};}ctx._VCAP_EST[sec].push(o);};
ctx._vcapHallazgos=function(){var out=[];['sig','pal','prb'].forEach(function(s){(ctx._VCAP_EST[s]||[]).forEach(function(o){var c=Object.assign({},o);c.fechaAlta='2026-12-21';c.fuente='valoracion';c.reeval=[];out.push(c);});});return out;};
ctx._VCAP_RES=['Positivo','Negativo','No concluyente','No realizada'];
ctx._VCAP_LADOSP=['Derecho','Izquierdo','Bilateral','No aplica'];
ctx._VCAP_GRADO=['Leve','Moderado','Marcado'];
ctx._VCAP_SINON={'angular de la escapula':'Elevador de la escápula','angular del omoplato':'Elevador de la escápula','elevador de la escapula':'Elevador de la escápula'};
ctx._vcapCanonEstr=function(name){ if(!name) return name; var k=String(name).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim(); return ctx._VCAP_SINON[k]||name; };
vm.createContext(ctx);
var ZONEDERIVE="var _VCAP_ZS={},_VCAP_ZN={},_VCAP_FEM={},_VCAP_ZOPC=[];Object.keys(_VCAP_MAPA).forEach(function(k){if(k==='_general')return;var r=_VCAP_MAPA[k];_VCAP_ZS[k]=r.zs||k;_VCAP_ZN[k]=r.zn||('de '+(r.zs||k));_VCAP_FEM[k]=!!r.fem;_VCAP_ZOPC.push(k);});";
var STUBS="function _vcapZona(){return null;}function _vcapCat(z){return _VCAP_MAPA[z||_vcapZona()]||_VCAP_MAPA._general;}function _vcapSecZona(sec){return (_VCAP[sec]&&_VCAP[sec].zona)||_vcapZona()||'_general';}function _vcapZS(z){return (_VCAP_ZS&&_VCAP_ZS[z])||z||'';}function _vcapZN(z){return (_VCAP_ZN&&_VCAP_ZN[z])||'';}function _vcapFaltanPrb(b){var f=[];if(b.name==='Otra'&&!(b.custom||'').trim())f.push('nombre');if(!b.res)f.push('resultado');if(!b.lado)f.push('lado');if(b.res==='No realizada'&&!(b.resp||'').trim())f.push('motivo');return f;}";
vm.runInContext(catalog+'\n'+tiss+'\n'+ZONEDERIVE+'\n'+STUBS+'\n'+newmod,ctx,{filename:'mod.js'});
const M=ctx._VCAP_MAPA,F=ctx._VCAP_FIND;
let pass=0,fail=0;const E=[];function ok(c,m){if(c)pass++;else{fail++;E.push(m);}}
const REG=['atm','cuello','dorsal','lumbar','pelvis','cadera','hombro','brazo','codo','muneca_mano','mano','muslo','rodilla','pierna','tobillo_pie'];
function capPal(region,struct,finding,lado,subloc,dedo){
  ctx._VCAP.pal.zona=region;ctx._VCAP.pal.estado='con';ctx._VCAP.pal.build=null;
  ctx._vcapPalPick(struct);var b=ctx._VCAP.pal.build;
  if(!b)return {err:'no abrió build para '+struct};
  b.hall=[finding];b.lado=lado||'Derecho';if(subloc)b.subloc=subloc;if(dedo)b.dedo=dedo;
  var before=ctx._VCAP_EST.pal.length;ctx._vcapPalAdd();
  if(ctx._VCAP_EST.pal.length!==before+1)return {err:'no se agregó hallazgo para '+struct+' / '+finding};
  return {h:ctx._VCAP_EST.pal[ctx._VCAP_EST.pal.length-1],b:b};
}
function capPrb(region,prueba,res,lado){
  ctx._VCAP.prb.zona=region;ctx._VCAP.prb.estado='real';ctx._VCAP.prb.build=null;
  ctx._vcapPrbPick(prueba,0);var b=ctx._VCAP.prb.build;if(!b)return {err:'no abrió prueba '+prueba};
  b.res=res||'Positivo';b.lado=lado||'Derecho';var before=ctx._VCAP_EST.prb.length;ctx._vcapPrbAdd();
  if(ctx._VCAP_EST.prb.length!==before+1)return {err:'no se agregó prueba '+prueba};
  return {h:ctx._VCAP_EST.prb[ctx._VCAP_EST.prb.length-1]};
}
let casos=0;
REG.forEach(function(region){
  const r=M[region];
  // 3 estructuras palpables de tejidos variados (evita cicatriz para variedad; incluye 1 músculo, 1 no-músculo)
  const pal=r.pal.filter(x=>!/cicatriz/i.test(x.n));
  const picks=[pal[0],pal[Math.floor(pal.length/2)],pal[pal.length-1]].filter(Boolean);
  // asegura al menos un músculo y un no-músculo si existen
  const mus=pal.find(x=>x.t==='musculo'),nomus=pal.find(x=>x.t!=='musculo');
  if(mus&&picks.indexOf(mus)<0)picks[0]=mus; if(nomus&&picks.indexOf(nomus)<0)picks[1]=nomus;
  const uniq=[];picks.forEach(p=>{if(p&&uniq.indexOf(p)<0)uniq.push(p);});
  while(uniq.length<3&&pal.length>=3){for(const p of pal){if(uniq.indexOf(p)<0){uniq.push(p);break;}}}
  uniq.slice(0,3).forEach(function(st){
    casos++;
    const finds=F[st.t]||[];const finding=finds[0]||'Dolor';
    const subloc=(st.sub&&st.sub.length)?st.sub[0]:'';
    const dedo=r.dedos?(r.dedos==='pie'?'1.er dedo (hallux)':'Índice'):'';
    const res=capPal(region,st.n,finding,'Derecho',subloc,dedo);
    if(res.err){ok(false,region+': '+res.err);return;}
    const h=res.h;
    ok(h.tejido===st.t,region+' '+st.n+': tejido '+h.tejido+' != '+st.t);
    ok(h.metodo==='palpacion',region+' '+st.n+': metodo != palpacion');
    ok(h.estructuras&&h.estructuras[0]===st.n,region+' '+st.n+': estructura mal');
    ok(h.hallazgos&&h.hallazgos[0]&&h.hallazgos[0].tipo===finding,region+' '+st.n+': hallazgo mal');
    ok(h.lado==='Derecho',region+' '+st.n+': lado mal');
    ok(h.zona===region,region+' '+st.n+': zona mal');
    ok(typeof h.texto==='string'&&h.texto.indexOf((r.zs||'').toLowerCase())>=0||h.texto.indexOf(r.zs)>=0,region+' '+st.n+': texto sin zona ('+h.texto+')');
    ok(finds.indexOf(finding)>=0,region+' '+st.n+': hallazgo no válido para tejido');
    // músculo nunca derrame/bloqueo
    if(st.t==='musculo')ok(!finds.some(f=>/derrame|bloqueo/i.test(f)),region+' '+st.n+': músculo ofrece derrame/bloqueo');
    if(subloc)ok((h.subloc===subloc)||(h.texto.indexOf(subloc)>=0),region+' '+st.n+': subloc no reflejada');
  });
  // 1 prueba si existe
  if(r.prueba&&r.prueba.length){const pr=capPrb(region,r.prueba[0].n,'Positivo','Derecho');ok(!pr.err,region+' prueba: '+(pr.err||''));if(pr.h){ok(pr.h.metodo==='prueba_especial',region+' prueba metodo');ok(pr.h.resultado==='Positivo',region+' prueba resultado');}}
  // body render no lanza y trae favoritos
  ctx._VCAP.pal.estado='con';ctx._VCAP.pal.zona=region;ctx._VCAP.pal.build=null;
  var bodyHTML=ctx._vcapBodyPal(ctx._VCAP.pal);
  ok(typeof bodyHTML==='string'&&bodyHTML.indexOf('Frecuentes')>=0,region+': bodyPal sin favoritos');
});
// round-trip hallazgos
const todos=ctx._vcapHallazgos();
ok(todos.length>=casos,'hallazgos round-trip: '+todos.length+' < casos '+casos);
ok(todos.every(h=>h.fechaAlta&&h.fuente==='valoracion'&&Array.isArray(h.reeval)),'round-trip: falta fechaAlta/fuente/reeval');
// profundas NO aparecen como palpadas (ninguna estructura profunda capturable por _vcapPalPick)
const deepTry=ctx._vcapPalStruct('rodilla','Menisco medial');
ok(!deepTry,'rodilla: menisco medial NO debe ser palpable (está en prof)');
console.log('CASOS='+casos+' (3/región × 15) | PASS='+pass+' FAIL='+fail);
if(fail){E.slice(0,40).forEach(m=>console.log('  X '+m));process.exit(1);}
console.log('✅ 45 casos clínicos OK + round-trip + profundas no palpables');
