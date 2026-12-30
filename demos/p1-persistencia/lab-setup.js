'use strict';
// Laboratorio: asegura usuarios ficticios en el Auth Emulator con contraseña conocida de laboratorio.
// Idempotente. Solo emulador (assertLocal). Sin credenciales reales, sin proyecto real.
const {assertLocal}=require('./emulador-p1');assertLocal();
const {initializeApp,deleteApp}=require('firebase-admin/app'),{getAuth}=require('firebase-admin/auth');
const PROJECT='demo-sinergia-p1';
const LAB_PW=process.env.P1_LAB_PW||'demo-lab-p1-9Q2x'; // contraseña SOLO-emulador; nunca productiva
const UIDS=['p1-demo-fisio-a','p1-demo-fisio-b','p1-demo-lector','p1-demo-otro-ext'];
(async()=>{
 const app=initializeApp({projectId:PROJECT},'setup'),auth=getAuth(app);
 for(const uid of UIDS){
  const email=uid+'@fixture.invalid';
  try{await auth.createUser({uid,email,password:LAB_PW});}catch(_){ await auth.updateUser(uid,{email,password:LAB_PW,disabled:false}); }
 }
 console.log(JSON.stringify({ok:true,users:UIDS,mode:'auth emulator fixtures ready (lab password in memory only)'}));
 await deleteApp(app);
})().catch(e=>{console.error(e.message);process.exit(1)});
