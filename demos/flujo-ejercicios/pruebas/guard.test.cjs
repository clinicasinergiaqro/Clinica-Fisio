#!/usr/bin/env node
/* Prueba de LÓGICA PURA de la guardia de contexto reforzada de _grabarEjSesion (riesgo #3 ChatGPT).
   Reproduce la DECISIÓN de "marcar el video en la nota actual" sin navegador: el predicado real en
   index.html es:
     _mismoCtx = currentPatient.id===p.id  (mismo paciente)
              && window._soapOpenSeq===_apAlIniciar  (misma APERTURA de editor)
              && editingSoapId===_editAlIniciar       (misma nota)
              && document.getElementById('ej-ses-capture')  (editor SOAP sigue abierto)
   Antes del fix la guardia era solo (mismo paciente && editor abierto) -> cerrar la nota y abrir OTRA
   del MISMO paciente la pasaba y el video se marcaba en la nota equivocada.
   Correr:  node demos/flujo-ejercicios/pruebas/guard.test.cjs
*/
'use strict';

// Réplica EXACTA del predicado del fix (ver index.html _grabarEjSesion).
function marcaEnNotaActual(ini, ahora){
  return ahora.pid === ini.pid
      && ahora.seq === ini.seq
      && ahora.editId === ini.editId
      && !!ahora.hasEl;
}

var casos = [
  // nombre, estado al iniciar la subida, estado al terminar, esperado
  ['misma nota abierta (caso normal)',
    {pid:'p1', seq:5, editId:null},
    {pid:'p1', seq:5, editId:null, hasEl:true}, true],

  ['cerro la nota y abrio OTRA del MISMO paciente (el bug que reprodujo ChatGPT)',
    {pid:'p1', seq:5, editId:null},
    {pid:'p1', seq:6, editId:null, hasEl:true}, false],

  ['cambio de paciente durante la subida',
    {pid:'p1', seq:5, editId:null},
    {pid:'p2', seq:6, editId:null, hasEl:true}, false],

  ['cerro el editor SOAP por completo (no hay #ej-ses-capture)',
    {pid:'p1', seq:5, editId:null},
    {pid:'p1', seq:5, editId:null, hasEl:false}, false],

  ['abrio a EDITAR otra nota existente del mismo paciente (distinto editingSoapId)',
    {pid:'p1', seq:5, editId:null},
    {pid:'p1', seq:6, editId:'soap_abc', hasEl:true}, false],

  ['editando la MISMA nota todo el tiempo',
    {pid:'p1', seq:9, editId:'soap_xyz'},
    {pid:'p1', seq:9, editId:'soap_xyz', hasEl:true}, true],
];

var fallos = 0;
casos.forEach(function(c){
  var got = marcaEnNotaActual(c[1], c[2]);
  var ok = (got === c[3]);
  if(!ok) fallos++;
  console.log((ok?'PASS':'FAIL')+' - '+c[0]+'  (marca='+got+', esperado='+c[3]+')');
});
console.log('\nguard.test: '+(casos.length-fallos)+'/'+casos.length+' OK');
process.exit(fallos ? 1 : 0);
