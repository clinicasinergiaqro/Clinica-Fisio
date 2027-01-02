// FASE 4.1 BLOQUE 2 — FOTOGRAMAS CLÍNICOS del ROM de brazos (equiparar el modo dinámico al goniómetro).
// CONTRATO (nuevo; la base fa275cc NO lo cumple → [DIF] fallan ahí):
//   · cada muestra aceptada conserva identidad de cuadro (índice i + tiempo t + landmarks del motor);
//   · finalizarMedidas devuelve `picos` por REPETICIÓN {rep,v,i,t} y `tipoValor:'media-de-maximos'`
//     (la media NUNCA se atribuye a un solo cuadro);
//   · la evidencia de cada repetición se renderiza sobre SU cuadro con el valor de ESE cuadro
//     (no la media), con puntos anatómicos del motor, y declara honestamente cuando no hay imagen;
//   · la corrección manual conserva el valor automático;
//   · el paquete de subida usa la misma maquinaria del goniómetro (canvas anotado + original por rep).
// Diferencial:
//   node pruebas/rev-f41-rom-fotogramas.test.cjs                                   (candidato: todo verde)
//   node pruebas/rev-f41-rom-fotogramas.test.cjs scratchpad/f41/medidor.fa275cc.js (base B1: [DIF] fallan)
// Sin red, sin pacientes reales, sin MediaPipe (se alimenta al acumulador con ángulos sintéticos).
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const MOD=process.argv[2]||path.join(__dirname,'..','medidor-biomecanico.js');
const source=fs.readFileSync(MOD,'utf8');

// ── DOM mínimo con canvas GRABADOR (texto dibujado + drawImage) para verificar qué se anota ──
function mkCtx(cv){
  const log=[];
  const ctx=new Proxy({ canvas:cv, log, measureText:(s)=>({width:String(s).length*12}),
    fillText:(s,x,y)=>log.push({op:'text',s:String(s),x,y}), drawImage:(src)=>log.push({op:'img',w:src&&src.width,h:src&&src.height}),
    fillRect:()=>{}, strokeRect:()=>{}, beginPath:()=>{}, arc:()=>log.push({op:'arc'}), moveTo:()=>{}, lineTo:()=>{}, stroke:()=>{}, fill:()=>{},
    save:()=>{}, restore:()=>{}, setLineDash:()=>{}, clearRect:()=>{}, closePath:()=>{}, quadraticCurveTo:()=>{}, translate:()=>{}, scale:()=>{}, rotate:()=>{},
    getImageData:()=>({data:new Uint8ClampedArray(4)}) },{ get:(o,k)=>k in o?o[k]:(()=>{}), set:(o,k,v)=>{ o[k]=v; return true; } });
  return ctx;
}
function mkCanvas(){ const cv={ width:0, height:0, style:{}, classList:{add(){},remove(){},toggle(){},contains:()=>false}, _ctx:null,
  getContext(){ return this._ctx||(this._ctx=mkCtx(this)); }, toDataURL:()=>'data:image/jpeg;base64,AAAA', addEventListener(){}, querySelector:()=>null }; return cv; }
function env(){
  const el=(tag)=>(tag==='canvas'?mkCanvas():{style:{},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},addEventListener(){},querySelector:()=>null,dataset:{}});
  const cx={window:{},document:{getElementById:()=>null,createElement:el,head:{appendChild(){}},body:{appendChild(){}},querySelector:()=>null},navigator:{},console,
    setTimeout,clearTimeout,setInterval,clearInterval,Blob,atob,showToast:()=>{},confirm:()=>true,
    Image:function(){ const im=this; im.naturalWidth=640; im.naturalHeight=360; Object.defineProperty(im,'src',{set(){ setTimeout(()=>im.onload&&im.onload(),0); }}); },
    URL:{createObjectURL:()=>'blob:x',revokeObjectURL(){}}, Date, Math, JSON, Promise, Object, Array, Number, String, isFinite, Infinity, NaN };
  vm.createContext(cx); vm.runInContext(source,cx);
  return cx;
}
let pass=0,fail=0;
function chk(name,fn){ return Promise.resolve().then(fn).then(()=>{ pass++; console.log('PASS',name); },e=>{ fail++; console.log('FAIL',name,'—',e.message); }); }

// Landmarks sintéticos (33) con tronco y brazo izquierdo visibles; la muñeca (15) gira alrededor del codo.
function lmCodoIzq(deg){
  const lm=[]; for(let i=0;i<33;i++) lm.push({x:0.5,y:0.5,z:0,visibility:1});
  lm[11]={x:0.40,y:0.35,z:0,visibility:1}; lm[12]={x:0.60,y:0.35,z:0,visibility:1};
  lm[23]={x:0.42,y:0.75,z:0,visibility:1}; lm[24]={x:0.58,y:0.75,z:0,visibility:1};
  lm[13]={x:0.40,y:0.55,z:0,visibility:1};
  const r=0.18, a=(180-deg)*Math.PI/180;        // 0° = antebrazo alineado con el brazo (hacia abajo)
  lm[15]={x:0.40+Math.sin(a)*r*0.6, y:0.55+Math.cos(a)*r, z:0, visibility:1};   // 0.6: aspecto aprox. de 9:16 ignorado (es sintético)
  return lm;
}

(async()=>{
  const cx=env(), W=cx.window, A=W.__BIO_TEST||{};
  const esBase=!(A.acumular&&A.finalizarMedidas&&A.romRenderAnotada);

  // ── Simulación: 3 repeticiones de flexión de codo izquierdo (0°→120°→0°, luego 0→105→0, 0→130→0) a 12 fps ──
  let acc=null, medidas=null;
  await chk('[DIF] el acumulador conserva identidad de cuadro (t + landmarks) y finalizarMedidas emite picos por repetición',()=>{
    if(esBase) throw new Error('la base NO expone acumular/finalizarMedidas con identidad de cuadro (sin picos por repetición)');
    acc=A.nuevoAcumulador(); const fps=12; let frame=0;
    const reps=[120,105,130]; const perfil=[];
    reps.forEach((pico,ri)=>{ for(let k=0;k<=24;k++){ const v=pico*Math.sin(Math.PI*k/24); perfil.push(v); } for(let g=0;g<12;g++) perfil.push(null); });
    perfil.forEach((v)=>{ frame++; const t=frame/fps;
      if(v==null){ A.acumular(acc,{codo_flex_izq:{ok:false}},{t,lm:lmCodoIzq(0)}); return; }
      A.acumular(acc,{codo_flex_izq:{ok:true,val:v}},{t,lm:lmCodoIzq(v)}); });
    medidas=A.finalizarMedidas(acc);
    const m=medidas.find(x=>x.key==='codo_flex_izq');
    assert.ok(m,'medida de codo izq');
    assert.equal(m.tipoValor,'media-de-maximos');
    assert.ok(Array.isArray(m.picos)&&m.picos.length===3,'3 repeticiones → 3 picos, got '+(m.picos&&m.picos.length));
    const vals=m.picos.map(p=>Math.round(p.v)).sort((a,b)=>a-b);
    assert.equal(JSON.stringify(vals),'[105,120,130]','cada pico es el máximo de SU repetición (arrays del realm vm: comparar por JSON)');
    m.picos.forEach(p=>{ assert.ok(Number.isInteger(p.i)&&p.i>0,'índice de cuadro'); assert.ok(typeof p.t==='number'&&p.t>0,'tiempo del cuadro'); assert.ok(p.tieneLm,'landmarks conservados del cuadro'); });
    const is=m.picos.map(p=>p.i); assert.equal(new Set(is).size,3,'cuadros distintos por repetición');
    assert.equal(m.media,Math.round((120+105+130)/3),'la media sigue siendo la media de máximos');
    // la media NO coincide con ninguno de los picos: no puede atribuirse a un solo cuadro
    assert.ok(!m.picos.some(p=>Math.round(p.v)===m.media),'media ≠ cualquier pico individual en este caso');
  });

  await chk('[DIF] la imagen anotada de cada repetición lleva el ángulo de ESE cuadro (no la media) y puntos anatómicos del motor',()=>{
    if(esBase) throw new Error('la base no tiene _romRenderAnotada');
    const m=medidas.find(x=>x.key==='codo_flex_izq'), MED=A.romMedida('codo_flex_izq');
    m.picos.forEach(pk=>{
      const fr=acc._fr[pk.i]; assert.ok(fr&&fr.lm,'cuadro con landmarks');
      const base=cx.document.createElement('canvas'); base.width=640; base.height=360;
      const ren=A.romRenderAnotada(base, fr.lm, MED, pk.v, {rep:pk.rep,t:pk.t,cuadro:'pico-rep'});
      assert.ok(ren&&ren.annot,'render');
      assert.ok(ren.dibujado,'ejes dibujados sobre puntos del motor');
      assert.ok(ren.pxPts&&ren.pxPts.V,'vértice anatómico (codo) en px');
      assert.ok(Math.abs(ren.pxPts.V.x-0.40*640)<1e-6&&Math.abs(ren.pxPts.V.y-0.55*360)<1e-6,'vértice = codo del motor (lm 13)');
      const textos=ren.annot.getContext('2d').log.filter(e=>e.op==='text').map(e=>e.s);
      assert.ok(textos.some(s=>s===Math.round(pk.v)+'°'),'etiqueta del cuadro = '+Math.round(pk.v)+'°; textos='+JSON.stringify(textos));
      assert.ok(!textos.some(s=>s===m.media+'°'),'la media ('+m.media+'°) NO se rotula como el valor del cuadro');
      assert.ok(textos.some(s=>/rep\s+\d+/.test(s)&&/Codo/.test(s)),'barra de procedencia con movimiento y repetición');
      assert.ok(textos.some(s=>/pico de repetici/.test(s)),'declara "pico de repetición"');
      assert.ok(ren.orig&&ren.orig.width===640,'original del cuadro conservado aparte de la anotada');
    });
  });

  await chk('[DIF] evidencia de cámara: snapshot congelado al máximo de cada repetición, emparejado por cuadro; sin snapshot → declarado sin imagen',async()=>{
    if(esBase) throw new Error('la base no tiene _romPrepararEvidencias');
    // Acumulador fresco con snapshots sintéticos (como los toma _romSnapshotVivo en vivo) solo para reps 1 y 3.
    const acc2=A.nuevoAcumulador(); const fps=20; let frame=0; const reps=[110,95,125];
    reps.forEach((pico,ri)=>{ for(let k=0;k<=30;k++){ frame++; const v=pico*Math.sin(Math.PI*k/30);
        const nuevos=A.acumular(acc2,{codo_flex_izq:{ok:true,val:v}},{t:frame/fps,lm:lmCodoIzq(v)});
        if(nuevos.length && ri!==1){ const s=acc2.codo_flex_izq; s._snapCur={ i:s._runMaxI, du:'data:image/jpeg;base64,QUJD' }; } }
      for(let g=0;g<12;g++){ frame++; A.acumular(acc2,{codo_flex_izq:{ok:false}},{t:frame/fps,lm:null}); } });
    const med2=A.finalizarMedidas(acc2);
    W.BIO_TEST_noop=1;
    const ev=await A.romPrepararEvidencias(acc2, med2, {fuente:'camara'}, null);
    const e=ev.codo_flex_izq; assert.ok(e&&e.length===3,'3 evidencias');
    const conImg=e.filter(x=>x.annot), sinImg=e.filter(x=>x.sinImagen);
    assert.equal(conImg.length,2,'2 reps con snapshot → 2 imágenes');
    assert.equal(sinImg.length,1,'la rep sin snapshot se DECLARA sin imagen (no se reutiliza otra)');
    assert.match(String(sinImg[0].motivoSinImagen),/snapshot/);
    conImg.forEach(x=>{ assert.equal(x.cuadro,'pico-rep'); assert.ok(x.cuadroExacto,'snapshot del cuadro exacto del máximo'); assert.equal(x.grado,x.gradoAuto); assert.ok(x.lm,'landmarks conservados'); });
  });

  await chk('[DIF] paquete de subida por repetición (anotada + original) con clave por movimiento y rep; lado y etiqueta honestos',()=>{
    if(esBase) throw new Error('la base no tiene _romImgsParaSubir');
    const pack=A.romImgsParaSubir(); assert.equal(pack.n,2,'solo las reps CON imagen entran al paquete');
    Object.keys(pack.imgs).forEach(k=>{ const it=pack.imgs[k]; assert.match(k,/^codo_flex_izq__rep\d$/); assert.ok(it.canvas&&it.orig); assert.equal(it.grupo,'Codo'); assert.equal(it.lado,'izq'); assert.match(it.etq,/rep \d/); assert.equal(it.grado,it._ev.gradoAuto); });
  });

  await chk('[UNIT] corrección manual: el valor automático se conserva y el manual se registra aparte (3 puntos en px)',()=>{
    if(esBase) throw new Error('la base no tiene _romValorDesdePx');
    const MED=A.romMedida('codo_flex_izq');
    // codo a 90°: hombro arriba del codo, muñeca a la derecha del codo
    const r=A.romValorDesdePx({P:{x:100,y:100},V:{x:100,y:300},C:{x:300,y:300}}, MED);
    assert.ok(r.ok); assert.ok(Math.abs(r.val-90)<0.5,'90° esperado, got '+r.val);
    const deg=A.romValorDesdePx({P:{x:100,y:100},V:{x:100,y:300},C:{x:100,y:301}}, MED);
    assert.equal(deg.ok,false,'puntos degenerados → no medible, nunca un número inventado');
  });

  await chk('[UNIT] hombro/cuello: la referencia neutra es la prolongación del eje del tronco (no el eje en sí)',()=>{
    if(esBase) throw new Error('base sin helpers');
    const H=A.romMedida('hombro_abd_izq');
    // tronco vertical (cadera→hombro), brazo horizontal hacia afuera → 90° de abducción
    const r=A.romValorDesdePx({P:{x:200,y:500},V:{x:200,y:300},C:{x:400,y:300}}, H);
    assert.ok(r.ok&&Math.abs(r.val-90)<0.5,'90° esperado, got '+r.val);
    const r0=A.romValorDesdePx({P:{x:200,y:500},V:{x:200,y:300},C:{x:200,y:500}}, H);   // brazo colgando junto al tronco → 0°
    assert.ok(r0.ok&&r0.val<0.5,'brazo colgando = 0°, got '+r0.val);
  });

  await chk('[DIF] pico aislado (filtro anti-chispazo): la evidencia rotula el valor CRUDO del cuadro y declara el valor que entró a la media',async()=>{
    if(esBase) throw new Error('base sin picos');
    const a=A.nuevoAcumulador(); let f=0;
    // subida 85 → chispazo 130 (un solo cuadro) → 88: el filtro baja el chispazo a 88 (vecino mayor) y el
    // detector de picos apunta a ESE cuadro (primer 88) → el cuadro real midió 130, la media usó 88.
    const vals=[0,20,40,60,80,85,130,88,80,60,40,20,0];
    vals.forEach(v=>{ f++; A.acumular(a,{codo_flex_izq:{ok:true,val:v}},{t:f/12,lm:lmCodoIzq(v)}); });
    const m=A.finalizarMedidas(a).find(x=>x.key==='codo_flex_izq');
    assert.equal(m.picos.length,1); const pk=m.picos[0];
    assert.equal(pk.v,88,'la media usa el valor filtrado (vecino)'); assert.equal(pk.vCuadro,130,'pero el cuadro apuntado midió 130 (crudo)'); assert.ok(pk.filtrado);
    const ev=await A.romPrepararEvidencias(a, [m], {fuente:'camara'}, null);   // sin snapshot → sin imagen, pero la identidad del valor se conserva
    const e=ev.codo_flex_izq[0]; assert.equal(e.gradoAuto,130,'valor rotulado = el real del cuadro'); assert.equal(e.gradoEnMedia,88); assert.ok(e.filtrado);
    // y un pico LIMPIO (meseta) no se marca filtrado
    const b=A.nuevoAcumulador(); f=0; [0,20,40,60,80,90,90,90,80,60,40,20,0].forEach(v=>{ f++; A.acumular(b,{codo_flex_izq:{ok:true,val:v}},{t:f/12,lm:lmCodoIzq(v)}); });
    const m2=A.finalizarMedidas(b).find(x=>x.key==='codo_flex_izq'); assert.equal(m2.picos[0].v,90); assert.equal(m2.picos[0].vCuadro,90); assert.ok(!m2.picos[0].filtrado);
  });

  await chk('[conserva] acumular sin ctx mantiene el contrato previo (min/max/muestras/serie)',()=>{
    if(esBase) throw new Error('base sin hooks');
    const a=A.nuevoAcumulador(); for(let i=0;i<10;i++) A.acumular(a,{codo_flex_izq:{ok:true,val:50+i}});
    assert.equal(a.codo_flex_izq.muestras,8,'histéresis de 3 cuadros conservada'); assert.equal(a.codo_flex_izq.max,59); assert.equal(a.framesValidos,8); assert.equal(a._fr,undefined,'sin ctx no se guardan cuadros');
  });

  console.log(`\nRESULTADO: ${pass} PASS / ${fail} FAIL`);
  process.exit(fail?1:0);
})();
