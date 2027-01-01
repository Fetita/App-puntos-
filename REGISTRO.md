# Tabla general

Hay una sola tabla para todos los que usan la app. Para que los celulares sumen a
la misma tabla hace falta una base de datos: se usa **Firestore** (Firebase), en el
plan gratis, sin tarjeta.

## Activarlo (una sola vez)

1. Entrá a https://console.firebase.google.com con tu cuenta de Google →
   **Crear un proyecto**. Google Analytics no hace falta.
2. En el proyecto: **Firestore Database → Crear base de datos**. Dejá el ID
   `(default)`, elegí una región (por ejemplo `southamerica-east1`) y **modo de
   producción**.
3. En la pestaña **Reglas**, borrá lo que haya, pegá el contenido de
   [`firestore.rules`](firestore.rules) y tocá **Publicar**.
4. En **Configuración del proyecto** copiá el **ID del proyecto** y ponelo en
   `CLOUD.project`, en `www/index.html`. Es público, no es una clave.

## Cómo funciona

- Con que uno anote cada partida alcanza: al terminar, suma sola a la tabla.
- No hay cuentas: **cualquiera que abra la app puede ver y modificar la tabla**.
- Si dos celulares anotan la misma partida, cuenta dos veces (se puede borrar una
  desde la Tabla).
- Sin conexión todo queda guardado en el celular y se sube solo después.
- Un jugador se reconoce por el nombre, sin importar mayúsculas ni tildes. Dos
  personas distintas necesitan nombres distintos.
- Cuentan las partidas sueltas terminadas con al menos un jugador guardado. Los
  invitados no suman, y los torneos tampoco.
