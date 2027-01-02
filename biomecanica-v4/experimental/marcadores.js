/* SINERGIA BIOMECÁNICA — MÓDULO EXPERIMENTAL: marcadores físicos adhesivos (ORDEN 76, Bloque 9).
 * ⚠️ EXPERIMENTAL Y DESACTIVADO POR DEFECTO (ENABLED=false). NO está cableado al medidor ni a ningún
 *    guardado. NO se le atribuye mayor precisión que al modo automático/manual: eso exige validación
 *    física (ver 08_PROTOCOLO_VALIDACION_FISICA). Análisis local en navegador; sin red, sin datos de
 *    paciente, sin dependencias. Geometría idéntica a la clínica (atan2). Coordenadas en PX del raster.
 *
 * Vías:
 *  - COLOR (HSV): umbral por tono/saturación/valor + centroide por marcador. Robusto a iluminación
 *    (tono estable) y escala (área relativa). Da CENTROIDES 2D, NO pose métrica.
 *  - ArUco: pluggable (js-aruco2 / OpenCV.js). La POSE 6-DoF exige calibración de cámara + tamaño real
 *    del marcador; aquí sólo se define el contrato (detectAruco) — el detector real se inyecta.
 */
(function(root,factory){
  const api=factory();
  if(typeof module!=='undefined' && module.exports) module.exports=api;
  if(root) root.SINERGIA_MARKERS=api;
})(typeof window!=='undefined'?window:globalThis,function(){
 'use strict';
 const ENABLED=false;                 // candado duro: no medir clínicamente por esta vía hasta validarla
 const RAD=180/Math.PI;

 function rgb2hsv(r,g,b){
   r/=255; g/=255; b/=255;
   const mx=Math.max(r,g,b), mn=Math.min(r,g,b), d=mx-mn;
   let h=0;
   if(d>1e-6){
     if(mx===r) h=((g-b)/d)%6;
     else if(mx===g) h=(b-r)/d+2;
     else h=(r-g)/d+4;
     h*=60; if(h<0) h+=360;
   }
   return { h:h, s:(mx<=0?0:d/mx), v:mx };
 }
 // ¿el tono cae en la ventana [hMin,hMax] (con envoltura circular para el rojo)?
 function hueEn(h, hMin, hMax){ return hMin<=hMax ? (h>=hMin&&h<=hMax) : (h>=hMin||h<=hMax); }

 // Detecta UN marcador de color en un ImageData (RGBA). Devuelve centroide, área (px) y bounding box.
 // spec: { name, hMin, hMax, sMin=0.45, vMin=0.35 }. minAreaFrac = área mínima como fracción de la imagen.
 function detectColorMarker(imageData, spec, minAreaFrac){
   if(!imageData || !imageData.data) return { found:false, reason:'NO_IMAGE' };
   const W=imageData.width, H=imageData.height, d=imageData.data;
   const sMin=spec.sMin==null?0.45:spec.sMin, vMin=spec.vMin==null?0.35:spec.vMin;
   let sx=0, sy=0, n=0, minx=W, miny=H, maxx=0, maxy=0;
   for(let y=0;y<H;y++){ for(let x=0;x<W;x++){
     const i=(y*W+x)*4, hsv=rgb2hsv(d[i],d[i+1],d[i+2]);
     if(hsv.s>=sMin && hsv.v>=vMin && hueEn(hsv.h, spec.hMin, spec.hMax)){
       sx+=x; sy+=y; n++; if(x<minx)minx=x; if(x>maxx)maxx=x; if(y<miny)miny=y; if(y>maxy)maxy=y;
     }
   } }
   const minArea=Math.max(6, Math.round((minAreaFrac==null?0.0004:minAreaFrac)*W*H));
   if(n<minArea) return { found:false, reason:'MARKER_LOST', n:n, name:spec.name };  // oclusión / escala / iluminación
   return { found:true, name:spec.name, cx:sx/n, cy:sy/n, n:n, bbox:{minx,miny,maxx,maxy},
            compacidad: n/Math.max(1,(maxx-minx+1)*(maxy-miny+1)) };   // compacidad baja ⇒ posible confusión/ruido
 }

 // Tres marcadores (proximal A, vértice V, distal C) → ángulo interior (grados). Honesto: si falta o es
 // ambiguo cualquiera, NO devuelve número (igual que los motores Pose/V4).
 function anguloDesdeMarcadores(imageData, specs, opts){
   opts=opts||{};
   const A=detectColorMarker(imageData, specs.A, opts.minAreaFrac);
   const V=detectColorMarker(imageData, specs.V, opts.minAreaFrac);
   const C=detectColorMarker(imageData, specs.C, opts.minAreaFrac);
   const faltan=[A,V,C].filter(m=>!m.found).map((m,i)=>m.name||['A','V','C'][i]);
   if(faltan.length) return { ok:false, reason:'MARKER_LOST', faltan:faltan, A:A, V:V, C:C };
   // confusión: dos centroides demasiado juntos = probablemente el mismo blob detectado por dos specs
   const dAV=Math.hypot(A.cx-V.cx,A.cy-V.cy), dCV=Math.hypot(C.cx-V.cx,C.cy-V.cy);
   const minSeg=(opts.minSegPx==null?10:opts.minSegPx);
   if(dAV<minSeg || dCV<minSeg) return { ok:false, reason:'DEGENERATE', A:A, V:V, C:C };
   const u={x:A.cx-V.cx,y:A.cy-V.cy}, w={x:C.cx-V.cx,y:C.cy-V.cy};
   let cos=(u.x*w.x+u.y*w.y)/(Math.hypot(u.x,u.y)*Math.hypot(w.x,w.y)); cos=Math.max(-1,Math.min(1,cos));
   return { ok:true, interiorDeg:Math.acos(cos)*RAD, A:{x:A.cx,y:A.cy}, V:{x:V.cx,y:V.cy}, C:{x:C.cx,y:C.cy},
            metodo:'marcador-color-2d', anatomyCertified:false, validado:false };
 }

 // Seguimiento temporal simple: conserva el último centroide conocido por marcador y marca perdido/recuperado.
 function crearTracker(specs, opts){
   const last={}; const estado={};
   return {
     paso(imageData){
       const out={};
       ['A','V','C'].forEach(k=>{
         const m=detectColorMarker(imageData, specs[k], opts&&opts.minAreaFrac);
         if(m.found){ last[k]={x:m.cx,y:m.cy}; estado[k]=(estado[k]==='perdido'?'recuperado':'ok'); out[k]={found:true,x:m.cx,y:m.cy,estado:estado[k]}; }
         else { estado[k]='perdido'; out[k]={found:false,estado:'perdido',ultimo:last[k]||null}; }
       });
       return out;
     }
   };
 }

 // Contrato para ArUco (detector inyectado: js-aruco2 / OpenCV.js). La pose métrica exige calibración +
 // tamaño real del marcador; sin ellos NO se da pose, sólo esquinas/ID. No validado.
 function detectAruco(imageData, detector, opts){
   if(typeof detector!=='function') return { ok:false, reason:'DETECTOR_REQUIRED' };
   if(opts && opts.pose && !(opts.cameraMatrix && opts.markerSizeMm>0)) return { ok:false, reason:'CALIBRATION_REQUIRED' };
   try{ const markers=detector(imageData); return { ok:true, markers:markers||[], pose:false, validado:false }; }
   catch(e){ return { ok:false, reason:'DETECTOR_ERROR', error:String(e&&e.message||e) }; }
 }

 return { ENABLED, VERSION:'marcadores-exp-2027-01-02', rgb2hsv, hueEn, detectColorMarker,
          anguloDesdeMarcadores, crearTracker, detectAruco };
});
