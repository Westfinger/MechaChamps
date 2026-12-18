# MechaChamps

Juego de combate de robots en 3D. Rescata a VOLTA del desguace, cambia cada pieza de tu robot y sube desde un torneo clandestino hasta el Campeonato Mundial. Incluye modo historia, combate libre, dos mazmorras con jefes, taller, tienda, pintura y modo debug.

Funciona sin conexión a internet: todo lo que necesita está en esta carpeta.

## Cómo se juega

| Acción | Teclado (por defecto) | Móvil |
|---|---|---|
| Moverse | W A S D o flechas | Joystick izquierdo |
| Golpe | J o clic izquierdo | GOLPE |
| Disparo | K o clic derecho | DISPARO |
| Guardia | L o Mayús | GUARDIA (mantener) |
| Ataque especial | R | ESPECIAL |
| Impulso | Espacio | IMPULSO |
| Fijar objetivo | F | FIJAR |
| Cambiar objetivo | Q / E o rueda | ◀ ▶ |
| Cámara | Ratón | Arrastrar el dedo |
| Opciones y pausa | Esc | Engranaje |

Las teclas se pueden cambiar en **Opciones › Controles**.

## Qué hay en la carpeta

- `index.html`: el juego completo.
- `lib/`: la librería 3D (three.js).
- `fonts/`: las tipografías.
- `icons/`: el icono del juego.
- `electron/` y `package.json`: lo necesario para convertirlo en programa de escritorio.
- `manifest.webmanifest` y `sw.js`: para instalarlo en el móvil como una app y jugar sin conexión.
- `.github/workflows/`: instrucciones para que GitHub cree los ejecutables y la página web automáticamente.

## Subirlo a GitHub (paso a paso, sin programar)

1. Entra en [github.com](https://github.com), inicia sesión y pulsa **New repository**. Ponle de nombre `mechachamps` y pulsa **Create repository**.
2. En la página del repositorio vacío, pulsa **uploading an existing file**.
3. Arrastra **todo el contenido** de esta carpeta (no la carpeta en sí). Importante: la carpeta `.github` está oculta en Windows; activa *Vista › Elementos ocultos* en el Explorador para verla y arrástrala también.
4. Pulsa **Commit changes**.

## Conseguir el ejecutable (.exe)

1. En tu repositorio, ve a la pestaña **Actions**. Si te lo pide, pulsa el botón verde para activar los workflows.
2. Elige **Crear ejecutables** en la lista de la izquierda y pulsa **Run workflow › Run workflow**.
3. Espera unos 5-10 minutos hasta que salga el tic verde.
4. Entra en esa ejecución y, abajo del todo, en **Artifacts**, descarga:
   - `MechaChamps-Windows`: dentro hay un **instalador** y una versión **portable** (se abre sin instalar).
   - `MechaChamps-Mac` y `MechaChamps-Linux` para esos sistemas.

Windows puede mostrar un aviso de "Windows protegió su PC" porque el programa no está firmado. Pulsa **Más información › Ejecutar de todas formas**.

**Publicar una versión descargable para todo el mundo:** ve a **Releases › Draft a new release**, escribe una etiqueta como `v1.0.0` en *Choose a tag*, y publica. GitHub creará los ejecutables y los colgará en esa versión automáticamente.

## Jugar en el móvil (página web)

1. En tu repositorio ve a **Settings › Pages**.
2. En **Source** elige **GitHub Actions**.
3. Ve a **Actions › Publicar versión web › Run workflow** (después se actualiza sola cada vez que subas cambios).
4. Tu juego quedará en `https://TU-USUARIO.github.io/mechachamps/`.
5. En el móvil, abre esa dirección y usa **Añadir a pantalla de inicio** para instalarlo como una app. Juega en horizontal.

Si el repositorio es privado, GitHub Pages puede requerir un plan de pago; con un repositorio público es gratis.

## Probarlo en tu ordenador sin GitHub

- Basta con abrir `index.html` con doble clic en Chrome, Edge o Firefox.
- Para probar la versión de escritorio necesitas [Node.js](https://nodejs.org). Abre una terminal en esta carpeta y escribe `npm install` y luego `npm start`. Para crear el `.exe` en tu propio ordenador: `npm run dist:win` (aparece en la carpeta `dist`).

## Partidas guardadas

La partida se guarda en el propio navegador o programa. Para pasarla a otro dispositivo usa **Opciones › Partida › Copiar mi partida** y luego **Cargar una partida** en el otro.

## Créditos

- Motor 3D: [three.js](https://threejs.org) (licencia MIT, ver `lib/LICENSE-three.txt`).
- Tipografías: Russo One, Nunito y Share Tech Mono (licencia SIL OFL, ver `fonts/LICENSE.txt`).
