// Test de cobertura del catálogo (datos + mapas de tejido). Sin DOM.
const fs=require('fs'),vm=require('vm');
const HERE=__dirname;
const tm=fs.readFileSync(HERE+'/tissuemaps.js','utf8');
const cat=fs.readFileSync(HERE+'/catalog_js.txt','utf8');
const ctx={}; vm.createContext(ctx);
vm.runInContext(tm+'\n'+cat+'\n;this.M=_VCAP_MAPA;this.F=_VCAP_FIND;this.T=_VCAP_TEJ;this.G=_VCAP_GRUPOS;this.DM=_VCAP_DEDOS_MANO;this.DP=_VCAP_DEDOS_PIE;this.RP=_VCAP_REPROD;',ctx);
const M=ctx.M,F=ctx.F,T=ctx.T;
const TISS=['hueso','articulacion','capsula','ligamento','tendon','musculo','miotendinoso','fascia','bursa','fibrocartilago','nervio','neurovascular','cutaneo','vaina','cartilago'];
let pass=0,fail=0; const F_=[];
function ok(c,m){ if(c){pass++;} else {fail++;F_.push(m);} }
// 15 categorías clínicas (tejidos)
ok(TISS.length===15,'enum tejidos != 15');
Object.keys(TISS).length;
// regiones
const REG=['atm','cuello','dorsal','lumbar','pelvis','cadera','hombro','brazo','codo','muneca_mano','mano','muslo','rodilla','pierna','tobillo_pie'];
ok(REG.every(k=>M[k]),'faltan regiones clínicas');
ok(!!M._general,'falta _general');
ok(Object.keys(M).length===16,'regiones != 16 (15+_general): '+Object.keys(M).length);
// mapas de tejido coherentes
TISS.forEach(t=>{ if(t==='fibrocartilago'||t==='cartilago'){ ok(!F[t],'tejido profundo '+t+' NO debe tener hallazgos de palpación'); } else { ok(Array.isArray(F[t])&&F[t].length>0,'_VCAP_FIND falta/vacío para '+t); } });
// NINGÚN hallazgo de palpación puede ser derrame/bloqueo/laxitud (son de método, no de palpación por tejido)
Object.keys(F).forEach(t=>{ (F[t]||[]).forEach(h=>{ const n=h.toLowerCase(); ok(!/derrame|bloqueo|laxitud/.test(n),'tejido '+t+': hallazgo prohibido "'+h+'" (derrame/bloqueo/laxitud son de método/prueba)'); }); });
// músculo NUNCA ofrece derrame/bloqueo (regla auditada explícita)
ok(!(F.musculo||[]).some(h=>/derrame|bloqueo/i.test(h)),'músculo con derrame/bloqueo');
// cada región
let totPal=0,totProf=0,totPru=0,conAlias=0,palTot=0;
REG.concat(['_general']).forEach(k=>{
  const r=M[k]; if(!r) return;
  ['label','zs','zn','pal','prof','prueba','otros','fav'].forEach(f=>ok(f in r,k+': falta '+f));
  ok(Array.isArray(r.pal)&&r.pal.length>0,k+': pal vacío');
  totPal+=r.pal.length; totProf+=r.prof.length; totPru+=r.prueba.length;
  const palNames=r.pal.map(x=>x.n);
  r.pal.forEach(x=>{ palTot++;
    ok(TISS.indexOf(x.t)>=0,k+' pal "'+x.n+'": tejido inválido '+x.t);
    ok(x.t!=='fibrocartilago'&&x.t!=='cartilago',k+' pal "'+x.n+'": profundo en pal');
    ok(x.acc==='directa'||x.acc==='regional',k+' pal "'+x.n+'": acc inválido');
    // cada estructura palpable debe producir >=1 hallazgo por su tejido
    const ff=F[x.t]; ok(Array.isArray(ff)&&ff.length>0,k+' pal "'+x.n+'": sin hallazgos para tejido '+x.t);
    ok(Array.isArray(x.a),k+' pal "'+x.n+'": a no es array'); ok(Array.isArray(x.sub),k+' pal "'+x.n+'": sub no es array');
    if((x.a||[]).length) conAlias++;
  });
  // fav resuelven
  const validFav=new Set([].concat(palNames, r.prueba.map(x=>x.n), r.otros.map(x=>x.n)));
  r.fav.forEach(fv=>ok(validFav.has(fv),k+' fav "'+fv+'" no existe'));
  ok(r.fav.length>=3,k+': fav<3');
  // profundas: deben estar fuera de pal (no duplicadas)
  r.prof.forEach(p=>ok(palNames.indexOf(p.n)<0,k+' prof "'+p.n+'" también en pal'));
  // pruebas no están en pal
  r.prueba.forEach(p=>ok(palNames.indexOf(p.n)<0,k+' prueba "'+p.n+'" también en pal'));
});
// dedos
ok(M.mano.dedos==='mano','mano sin dedos=mano');
ok(M.tobillo_pie.dedos==='pie','tobillo_pie sin dedos=pie');
ok(!M.hombro.dedos&&!M.rodilla.dedos,'región sin dedos tiene dedos');
// deep tissues presentes en prof de rodilla (LCA/menisco/cartílago)
const rpt=M.rodilla.prof.map(x=>x.t);
ok(rpt.indexOf('fibrocartilago')>=0&&rpt.indexOf('cartilago')>=0,'rodilla prof sin menisco/cartílago');
// cicatriz transversal en TODAS las regiones clínicas
ok(REG.every(k=>M[k].pal.some(x=>x.t==='cutaneo'&&/cicatriz/i.test(x.n))),'falta cicatriz transversal en alguna región');
console.log('REGIONES=16 | pal='+totPal+' prof='+totProf+' prueba='+totPru+' | estructuras con alias='+conAlias+'/'+palTot);
console.log('COVERAGE: '+pass+' PASS / '+fail+' FAIL');
if(fail){ F_.slice(0,40).forEach(m=>console.log('  X '+m)); process.exit(1); }
console.log('✅ catálogo coherente');
