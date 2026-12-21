const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8')
const fields={},document={getElementById(id){return fields[id]??={value:'',style:{}}}},ctx={document,console,confirm:()=>true,_HC:{zona:'rodilla',lado:'derecho'}};ctx.window=ctx;vm.createContext(ctx);
const part=(a,b)=>html.slice(html.indexOf(a),html.indexOf(b,html.indexOf(a)));
const run=s=>vm.runInContext(s,ctx)
run(part('var _VCAP_MAPA=','/* ---- SOAP: reevaluación')+part('function _vcapRenderSec','function showNuevoPaciente()')+html.split('\n').filter(x=>/^function (_qaNorm|_qaSide)\(/.test(x)).join('\n'))
const sections=['sig','pal','prb'],note='No evaluado por dolor; QA\nDolor al bajar escaleras.',manual=s=>ctx._vcapEl(s),read=s=>ctx._vcapGet(s);
ctx._vcapInit()
run(`_vcapSetEstado('prb','real');for(let r of ['Positivo','Negativo']){_vcapPrbPick('Lachman',0);_vcapPrbB('res',r);_vcapPrbAdd()}`)
assert.equal(ctx._VCAP_EST.prb.length,1)
const p=ctx._VCAP_EST.prb[0],neg={...p,id:'otro',resultado:'Negativo'}
assert(ctx._vcapPrbOpposed(p,neg))
assert(ctx._vcapPrbOpposed(p,{...neg,lado:'Bilateral'}))
assert(!ctx._vcapPrbOpposed(p,{...neg,lado:'Izquierdo'}))
assert(!ctx._vcapPrbOpposed(p,{...neg,procedencia:{tipo:'informe'}}))
const data=ctx._altaVcapSnap()
data.est.prb.push(neg)
ctx._altaVcapRestore(data)
assert.equal(ctx._vcapValidarAlta().ok,false)
ctx._vcapDelEntry('prb','otro')
assert(ctx._vcapValidarAlta().ok)
run("_vcapEditPrb(_VCAP_EST.prb[0].id);_vcapPrbB('res','Negativo');_vcapPrbAdd()")
assert.equal(ctx._VCAP_EST.prb[0].resultado,'Negativo')
run(html.split('\n').filter(x=>/^function (_qaMaPercent|_qaMaHitos)\(/.test(x)).join('\n'))
const a={der:'0',fuente:'Medido',nota:'Báscula',asistencia:'Dos muletas'}
const b={...a,der:'100'}
assert.equal(ctx._qaMaHitos(a,b).length,1)
assert.equal(ctx._qaMaHitos(a,{...b,nota:'Plataforma'}).length,0)
assert.equal(ctx._qaMaHitos(a,{...b,fuente:'Referido por paciente'}).length,0)
assert.equal(ctx._qaMaHitos(a,{...b,fuente:'Referido por paciente',asistencia:'Una muleta'})[0],'Retiro de una muleta')
assert.match(ctx._qaMaHitos(a,{...b,der:'25'})[0],/Medido/)
console.log('Integridad clínica OK')
