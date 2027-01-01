# Registro compartido de la tabla general

La tabla se guarda siempre en cada celular. Para que varios celulares sumen a la
misma tabla hace falta una base de datos: se usa **Firestore** (Firebase), en el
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

- Alguien toca **Tabla → Armar un grupo** e invita a los demás con el link.
- El link lleva un código al azar de 20 caracteres. No hay cuentas: **quien
  tiene el link puede ver y modificar la tabla**. No lo publiques.
- Sin conexión todo queda guardado en el celular y se sube solo después.
- Un jugador se reconoce por el nombre, sin importar mayúsculas ni tildes. Dos
  personas distintas necesitan nombres distintos.
- Cuentan las partidas sueltas terminadas con al menos un jugador guardado. Los
  invitados no suman, y los torneos tampoco.
