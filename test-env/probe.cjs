// Prueba de fundación: ¿arrancan los emuladores y la capa de datos Firestore responde?
// Corre DENTRO de `firebase emulators:exec`, que exporta *_EMULATOR_HOST al proceso.
(async () => {
  const PRJ = 'demo-sinergia-test';
  const fh = process.env.FIRESTORE_EMULATOR_HOST;
  const ah = process.env.FIREBASE_AUTH_EMULATOR_HOST;
  const sh = process.env.FIREBASE_STORAGE_EMULATOR_HOST || process.env.STORAGE_EMULATOR_HOST;
  console.log('FIRESTORE_EMULATOR_HOST =', fh || '(no set)');
  console.log('FIREBASE_AUTH_EMULATOR_HOST =', ah || '(no set)');
  console.log('STORAGE_EMULATOR_HOST =', sh || '(no set)');
  if (!fh) { console.log('RESULT: FAIL (firestore host no exportado)'); process.exit(2); }
  const base = `http://${fh}/v1/projects/${PRJ}/databases/(default)/documents`;
  // 1) escribir doc paciente con lateralidad de zona secundaria
  const docId = 'p_probe_' + Date.now();
  const body = { fields: {
    name: { stringValue: 'ZZ PRUEBA EMULADOR' },
    zonaPrincipal: { stringValue: 'tobillo_pie' },
    ladoPrincipal: { stringValue: 'derecho' },
    zonaSecundariaLado: { stringValue: 'hombro:Izquierdo' }
  }};
  let r = await fetch(`${base}/pacientes?documentId=${docId}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
  });
  console.log('WRITE status =', r.status);
  if (r.status !== 200) { console.log('WRITE body:', (await r.text()).slice(0,300)); console.log('RESULT: FAIL (write)'); process.exit(3); }
  // 2) releer
  r = await fetch(`${base}/pacientes/${docId}`);
  console.log('READ status =', r.status);
  const j = await r.json();
  const got = j && j.fields && j.fields.zonaSecundariaLado && j.fields.zonaSecundariaLado.stringValue;
  console.log('READ zonaSecundariaLado =', got);
  const ok = r.status === 200 && got === 'hombro:Izquierdo';
  console.log('RESULT:', ok ? 'PASS (round-trip Firestore emulado OK)' : 'FAIL (round-trip)');
  process.exit(ok ? 0 : 4);
})().catch(e => { console.log('RESULT: FAIL (excepción)', e && e.message); process.exit(5); });
