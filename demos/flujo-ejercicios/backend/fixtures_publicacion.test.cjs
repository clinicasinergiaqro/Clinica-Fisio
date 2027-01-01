// REV02 §G — Prueba de FIXTURES del parche aislado del filtro de publicación del servidor.
// Compara el filtro ANTES (actual, en config/Codigo.gs) vs DESPUÉS (con _ejDosisPendienteSrv_):
// demuestra que el parche EXCLUYE la casa-sin-dosis/placeholder (incluida la LEGADA estado:'activo')
// y conserva idéntico todo lo demás. NO toca producción ni despliega nada: es fixtures puras en Node.
// Correr: node demos/flujo-ejercicios/backend/fixtures_publicacion.test.cjs

// ── Filtro ACTUAL (copiado 1:1 de config/Codigo.gs getEjerciciosPublicos) ──
const filtroActual = (ej) => ej && (ej.estado || 'activo') === 'activo' && ej.privado !== true && ej.paraCasa !== false;

// ── Helper del PARCHE (espeja _ejDosisPendiente del cliente) ──
function _ejDosisPendienteSrv_(ej) {
  if (!ej) return false;
  var d = String(ej.dosis || '').trim().toLowerCase();
  var comp = [ej.series, ej.repeticiones, ej.tiempo, ej.frecuencia, ej.duracion].filter(Boolean).join(' ').trim();
  if (!d && !comp) return true;
  return (d === 'por definir' || d === 'pendiente' || d === '[pendiente]' || d === '—' || d === '-' || d === 'n/a' || d === 'na');
}
// ── Filtro CON PARCHE ──
const filtroParche = (ej) => filtroActual(ej) && !_ejDosisPendienteSrv_(ej);

// ── Fixtures (casos reales + legados) ──
const fx = [
  { n:'casa con dosis (válido)',          e:{estado:'activo', paraCasa:true,  dosis:'3×15 · diario'},          publica:true  },
  { n:'casa con dosis compuesta',         e:{estado:'activo', paraCasa:true,  series:'3', repeticiones:'15'},  publica:true  },
  { n:'casa SIN dosis (borrador nuevo)',  e:{estado:'borrador', paraCasa:true, dosis:''},                      publica:false },
  { n:'casa SIN dosis LEGADA (activo)',   e:{estado:'activo', paraCasa:true,  dosis:''},                       publica:false, legado:true },
  { n:'casa placeholder "Por definir"',   e:{estado:'activo', paraCasa:true,  dosis:'Por definir'},            publica:false, legado:true },
  { n:'casa placeholder "—"',             e:{estado:'activo', paraCasa:true,  dosis:'—'},                       publica:false, legado:true },
  { n:'casa placeholder "pendiente"',     e:{estado:'activo', paraCasa:true,  dosis:'PENDIENTE'},              publica:false, legado:true },
  { n:'solo clínica (paraCasa:false)',    e:{estado:'activo', paraCasa:false, dosis:''},                       publica:false },
  { n:'privado',                          e:{estado:'activo', privado:true, paraCasa:true, dosis:'3×10'},      publica:false },
  { n:'no activo (pausado)',              e:{estado:'pausado', paraCasa:true, dosis:'3×10'},                   publica:false },
  { n:'dosis ANTIGUA válida por componentes (series/reps, sin texto dosis)', e:{estado:'activo', paraCasa:true, dosis:'', series:'3', repeticiones:'15'}, publica:true },
  { n:'dosis compuesta tiempo/frecuencia válida', e:{estado:'activo', paraCasa:true, dosis:'', tiempo:'45 seg', frecuencia:'diario'}, publica:true },
  { n:'marcador estructurado en dosis "[pendiente]"', e:{estado:'activo', paraCasa:true, dosis:'[pendiente]'}, publica:false, legado:true },
  { n:'proyección de video: casa con dosis y media con type', e:{estado:'activo', paraCasa:true, dosis:'3×12', media:{type:'video/mp4',url:'u'}}, publica:true },
];

let PASS=0, FAIL=0, cambios=0;
function ok(c,m){ if(c){PASS++; console.log('  ✓ '+m);} else {FAIL++; console.log('  ✗ '+m);} }

console.log('\n[FIXTURES] Filtro de publicación del servidor — ANTES vs DESPUÉS del parche\n');
fx.forEach(f=>{
  const antes = !!filtroActual(f.e);
  const desp  = !!filtroParche(f.e);
  if(antes!==desp) cambios++;
  ok(desp===f.publica, f.n+' → con parche publica='+desp+' (esperado '+f.publica+')'
     + (antes!==desp ? '  [el parche lo CORRIGE: antes='+antes+']' : ''));
});

// Invariante de seguridad: el parche SOLO puede cambiar casos de casa-sin-dosis/placeholder; jamás
// debe EMPEZAR a publicar algo que antes no se publicaba (solo puede quitar, nunca agregar).
let agregaPublicacion = fx.some(f => !filtroActual(f.e) && filtroParche(f.e));
ok(!agregaPublicacion, 'el parche NUNCA publica algo que antes estaba oculto (solo puede excluir)');

// Los LEGADOS de casa-sin-dosis que el filtro actual SÍ publicaba, ahora quedan excluidos.
let legadosCorregidos = fx.filter(f => f.legado && filtroActual(f.e) && !filtroParche(f.e)).length;
ok(legadosCorregidos>=4, 'corrige los '+legadosCorregidos+' legados de casa-sin-dosis que hoy se fugaban');

// Lo válido NO cambia.
let validosIntactos = fx.filter(f => f.publica).every(f => filtroActual(f.e)===filtroParche(f.e));
ok(validosIntactos, 'los ejercicios válidos (casa con dosis) se publican igual antes y después');

console.log('\n==================================================');
console.log('FIXTURES PUBLICACIÓN: '+PASS+' ✓ · '+FAIL+' ✗   (casos que el parche cambia: '+cambios+')');
console.log('==================================================');
process.exit(FAIL?1:0);
