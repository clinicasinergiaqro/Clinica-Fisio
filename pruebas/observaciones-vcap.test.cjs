const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8')
const fields={},document={getElementById(id){return fields[id]??={value:'',style:{}}}},ctx={document,console,confirm:()=>true,_HC:{zona:'rodilla',lado:'derecho'}};ctx.window=ctx;vm.createContext(ctx);
const part=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)));
const run=s=>vm.runInContext(s,ctx)
run(part('var _VCAP_MAPA=','/* ---- SOAP: reevaluación')+part('function _vcapRenderSec','function showNuevoPaciente()')+html.split('\n').filter(x=>/^function (_qaNorm|_qaSide)\(/.test(x)).join('\n'))
const sections=['sig','pal','prb'],note='No evaluado por dolor; QA\nDolor al bajar escaleras.',manual=s=>ctx._vcapEl(s),read=s=>ctx._vcapGet(s);
ctx._vcapInit()
for(let s of sections){manual(s).value=note;ctx._vcapSetEstado(s,s==='prb'?'real':'con')}
run(`_vcapSigPick('Edema');_vcapSigAdd();_vcapPalPick('Tendón rotuliano');_vcapPalHall('Dolor localizado');_vcapPalHall('Engrosamiento palpable');_vcapPalHall('Sin dolor localizado');_vcapPalAdd();_vcapPrbPick('Lachman',0);_vcapPrbB('res','Positivo');_VCAP.prb.build.resp='ZZ inicial; segunda parte';_vcapPrbAdd()`)
console.log(sections.map(read))
assert.match(read('pal'),/engrosamiento palpable y sin dolor localizado/i)
const data=JSON.parse(JSON.stringify(ctx._altaVcapSnap()))
for(let s of sections){assert.equal(data.est[s].length,1);assert.equal(manual(s).value,note);manual(s).value=''}
ctx._vcapInit()
for(let s of sections)manual(s).value=note
ctx._altaVcapRestore(data)
run(`_vcapEditPrb(_VCAP_EST.prb[0].id);_vcapPrbB('res','Negativo');_vcapPrbAdd()`)
assert.match(read('prb'),/negativo/);assert.doesNotMatch(read('prb'),/positivo/)
run("_vcapEditSig(_VCAP_EST.sig[0].id);_vcapSigB('inten','Leve');_vcapSigAdd();_vcapEditPal(_VCAP_EST.pal[0].id);_vcapPalAdd()");assert.match(read("sig"),/leve/i);assert.equal(ctx._vcapHallazgos().length,3);
let h=ctx._vcapHallazgos()
ctx._vcapInit(h)
for(let s of sections){assert.equal(manual(s).value,note);assert.equal(read(s).split(note).length,2);manual(s).value+='\nSegunda maniobra suspendida.';ctx._vcapDelEntry(s,ctx._VCAP_EST[s][0].id);assert.equal(read(s),note+'\nSegunda maniobra suspendida.')}
delete data.manualOnly
for(let s of sections)manual(s).value=note+'\n'+data.est[s][0].texto
ctx._altaVcapRestore(data)
for(let s of sections)assert.equal(manual(s).value,note)
console.log('PASS')
manual('prb').value=note+'\nLachman derecho: ZZ corregido'
ctx._altaVcapRestore(data)
assert.equal(ctx._vcapValidarAlta().ok,false)
assert.equal(manual('prb').value,note+'\nLachman derecho: ZZ corregido')
console.log('Legacy review OK')
