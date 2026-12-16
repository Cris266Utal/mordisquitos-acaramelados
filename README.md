# Mordisquitos Acaramelados: sitio web

Tienda web hecha solo con HTML, CSS y JavaScript (sin instalar nada).

## Archivos
- `index.html`: la estructura de la página.
- `styles.css`: colores, tipografías y diseño.
- `script.js`: productos, carrito, pedidos y configuración.
- `img/`: aquí van las fotos de tus productos y tu logo.

## Ver la página en tu computador
Haz doble clic en `index.html`.

## Publicarla gratis
**Opción A: GitHub Pages**
1. Crea una cuenta en github.com y un repositorio **público** (por ejemplo, `mordisquitos`).
2. Sube todos los archivos y la carpeta `img` ("Add file", "Upload files").
3. En el repositorio entra a Settings, luego Pages. En "Source" elige "Deploy from a branch", rama `main`, carpeta `/ (root)`, y guarda.
4. Después de uno o dos minutos tu sitio queda en `https://TU-USUARIO.github.io/mordisquitos/`.

**Opción B: Cloudflare Pages o Netlify.** Son gratuitos y puedes arrastrar la carpeta completa. Los mismos archivos sirven.

**Importante:** las condiciones de GitHub Pages indican que no está pensado para sitios de comercio o negocios en línea. Antes de elegirlo para tu emprendimiento, revisa sus términos y los de la otra opción.

**Dominio propio (opcional):** un `.cl` cuesta aproximadamente $10.000 a $13.000 al año en nic.cl. Todas las opciones anteriores permiten conectarlo.

## Cómo editar
**Tus datos de contacto** (arriba de `script.js`):
```js
const CONFIG={whatsapp:"56912345678",instagram:"tu.usuario",logo:"img/logo.png"};
```
Con WhatsApp configurado, el pedido se envía con un botón. Sin él, el cliente puede copiar el pedido y pegarlo en tu Instagram.

**Productos** (lista `P` en `script.js`). Cada producto es:
`["Nombre","Categoría",precio,"i" o "e","🍫",{opciones}]`
- `"i"` = entrega inmediata, `"e"` = por encargo (pide fecha).
- Opciones: `v` y `vl` (variantes y su título), `w` y `wl` (segunda variante), `k:[3,1000]` (pack: 3 por $1.000), `x:200` y `xs:[...]` (extras con precio y su lista), `s:"Navidad"` (temporada), `d` (descripción), `a` (alérgenos), `img` (foto).

**Temporadas y plazos:** `T` guarda el último día para pedir de cada temporada, y `LEAD` los días mínimos de anticipación de la repostería.

**Fotos y logo:** guarda las imágenes en `img/` y agrega `img:"winergy.png"` al producto, por ejemplo:
`["Winergy","Chocolates",750,"i","🍫",{img:"winergy.png"}]`
Los productos sin foto muestran un dibujo.

## Qué no incluye
No tiene panel de administración ni pagos en línea. Para cambiar productos o precios se edita `script.js` y se vuelve a subir. Los pedidos llegan por WhatsApp o Instagram.

## Música en la página
Junto al carrito hay un botón "Música". Al tocarlo se abre un panel para elegir Spotify, Apple Music o YouTube Music, con el reproductor dentro de la página. La música sigue sonando aunque cierres el panel.
- **Iniciar sesión:** abre la página oficial de la plataforma. Después de entrar, el visitante toca "Ya inicié sesión: recargar" para oír las canciones completas. Safari y Firefox suelen bloquear que el reproductor reconozca la sesión; en Chrome, Edge u Opera funciona mejor.
- **Tu propia lista:** el visitante puede pegar el enlace público de su lista y escucharla en el panel.
- **Listas de la tienda:** en `CONFIG.musica` (arriba de `script.js`) pega el enlace de tu lista de cada plataforma ("Compartir", "Copiar enlace"). Las tres pestañas aparecen siempre; las que no tengan enlace muestran "Pronto tendremos nuestra lista".
- **Colores según la portada:** se toman de la portada de la lista (automático en Spotify; en YouTube si el enlace es de un video). Para otra plataforma, guarda una imagen en `img/` y escribe su ruta en `CONFIG.musica.portadas`. La página no sigue la canción que va sonando ni su ritmo.

**Por qué no se conecta la biblioteca personal de cada visitante:** eso exige registrar una aplicación con cada plataforma, y hoy Spotify limita las aplicaciones nuevas a 5 usuarios y pide que quien las crea tenga Premium. Apple Music requiere una cuenta de desarrollador de pago. La página nunca recibe correos ni contraseñas: el inicio de sesión lo maneja cada plataforma.
