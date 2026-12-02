# Entorno pendiente para medir el flujo de ejercicios EN RED REAL

Las métricas de `METRICAS_antes_despues.md` son **automáticas y con subida simulada** (un temporizador
en memoria, idéntico en ambos modos). **No** miden velocidad de red ni tiempo humano. Para la
validación real —cuánto tarda de verdad "selecciono 10 videos → suben → dosifico → rutina lista" en
Wi-Fi y en datos— hace falta este entorno, que **no está disponible en el sandbox** y queda PENDIENTE.

## Regla de oro: hacen falta LAS DOS cosas, no una
Un **celular no sustituye** a un backend de pruebas, y un backend de pruebas no sustituye al celular:

1. **Backend de PRUEBAS con acceso RESTRINGIDO.** Mide la subida/procesamiento reales sin tocar
   producción ni exponer datos. **NO es "reglas abiertas".**
2. **Dispositivo físico (iPhone *y* Android).** Mide lo que solo pasa en el equipo: velocidad real en
   **Wi-Fi** y en **datos móviles**, teclado del celular, cámara, memoria, reanudación tras bloquear.

Faltando cualquiera de las dos, la medición no es representativa.

## 1) Backend de pruebas con acceso restringido (lo provee Carlos)
Un lugar aislado donde subir, que **no sea** el bucket de producción `clinicasinergia-ec2cf` y que
**no** use reglas abiertas. Dos opciones, ambas con acceso restringido:

- **Opción A — proyecto Firebase de pruebas aparte** (recomendado): un proyecto nuevo (p. ej.
  `sinergia-pruebas`) con su propio Storage. Reglas que permiten escribir **solo** a un usuario de
  prueba y **solo** bajo una carpeta de prueba:
  ```
  rules_version = '2';
  service firebase.storage {
    match /b/{bucket}/o {
      match /pruebas/{allPaths=**} {
        allow read, write: if request.auth != null
                           && request.auth.token.email == 'pruebas@sinergia.test';
      }
      match /{other=**} { allow read, write: if false; }  // todo lo demás, cerrado
    }
  }
  ```
  → NO es `allow write: if true`. Solo ese usuario, solo esa carpeta.
- **Opción B — carpeta de pruebas en el proyecto actual** con una cuenta de prueba dedicada y reglas
  que la acoten a `clinica/sinergia/__pruebas__/…` (mismo patrón de arriba). Más simple, pero mezcla
  con producción; preferible A.

**Qué entrega Carlos:** el `firebaseConfig` del proyecto/carpeta de pruebas (apiKey, authDomain,
projectId, storageBucket, appId) + las credenciales del usuario de prueba (correo/clave o un custom
token). Eso **no** son secretos de producción y el acceso queda restringido al usuario de prueba.
No se pega en el chat ni se commitea: se pasa por un canal privado.

## 2) Réplica aislada de la app real apuntando al backend de pruebas (lo armo yo)
La misma `index.html` con el `firebaseConfig` del paso 1, cargada en un dispositivo físico. El flujo de
ejercicios es el real (evolucionado: dosificar mientras sube). No toca producción porque el config
apunta al Storage de pruebas.

## 3) Videos ficticios (listos)
`videos_ficticios/` — 10 clips reproducibles (~37 MB, 1–10 MB c/u), generador `gen.sh` + `manifest.csv`.
Carlos recibe el zip por `SendUserFile` para tenerlos en el equipo.

## 4) Qué se mide (con cronómetro, en el dispositivo)
Misma tarea: 10 videos de un jalón, 6 comparten dosis + 4 individuales. Por cada corrida anotar
**dispositivo** (iPhone/Android + modelo), **conexión** (Wi-Fi / datos) y:
- Tiempo hasta poder **empezar a dosificar** (deben entrar las tarjetas al instante).
- **Espera bloqueada** (si la hubiera) sin poder avanzar.
- Tiempo de **subida/procesamiento** de los 10.
- **Tiempo total hasta tener los 10 ejercicios disponibles con su dosis correcta** ← la cifra clave.
- Fallos/reintentos, y si la dosis tecleada sobrevivió a un fallo.

## Reparto
| Parte | Quién |
|---|---|
| Proyecto/carpeta Firebase de pruebas con acceso restringido + credenciales de prueba | **Carlos** |
| Dispositivos físicos (iPhone + Android, Wi-Fi + datos) | **Carlos / un fisio** |
| Videos ficticios reproducibles | **Listo** (`videos_ficticios/`) |
| Réplica aislada de la app real apuntando al backend de pruebas | **Claude** (cuando llegue el config) |
| Correr las corridas y anotar los tiempos | **Carlos / fisio** (con guía de Claude) |
| Publicar la tabla real (reemplaza la simulada) | **Claude** |

Mientras no exista este entorno, el tiempo real **queda pendiente** y es una **validación previa a
producción**, no un bloqueo de la integración (que avanza con el stub).
