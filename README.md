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
Al terminar el pedido, el cliente elige WhatsApp o Instagram y presiona «Enviar mi pedido». WhatsApp abre tu chat con el mensaje ya escrito. Instagram no permite prellenar mensajes: la página copia el pedido y el cliente lo pega en tu chat. Escribe el WhatsApp como `569XXXXXXXX` y el Instagram sin `@`; solo aparecen las opciones que configures.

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

## Etiquetas de temporada
Los productos de temporada llevan una etiqueta sencilla en forma de píldora: en Navidad, fondo rojo con un arbolito con bolitas y el texto "Navidad"; en Halloween, fondo morado con una calabaza. Se definen en la lista `TEMP` de `script.js`, donde puedes agregar otras temporadas. El nombre de la temporada del producto (`s:"Navidad"`) debe coincidir con el de la lista.

## Música en la página
Junto al carrito hay un botón "Música". Al tocarlo se abre un panel para elegir Spotify, Apple Music o YouTube Music, con el reproductor dentro de la página. La música sigue sonando aunque cierres el panel.
- **Ícono animado:** mientras suena la música, el ícono del botón se mueve y salen de él pequeñas notas. En Spotify y YouTube se detecta si hay música sonando; Apple Music no lo informa, así que allí se anima mientras el reproductor está cargado.
- **Listas y canciones por enlace:** el visitante pega el enlace de una lista, un álbum o una canción de Spotify, Apple Music o YouTube Music y se reproduce en el panel (las canciones usan un reproductor más pequeño). Para oír las canciones completas debe tener su sesión iniciada en la plataforma, en el mismo navegador; si no, oye fragmentos.
- **Al elegir una plataforma** se abre su lista de éxitos del día. Quien prefiera otra copia el enlace de su lista o canción y lo pega en el campo del panel.
- **Logos y colores por plataforma:** cada pestaña muestra el logo de su plataforma (`img/logo-spotify.webp`, `img/logo-apple-music.webp`, `img/logo-youtube-music.webp`). Al elegir una, los colores de la tienda cambian al color de esa marca: verde para Spotify, rojo para YouTube Music y rojo rosado para Apple Music. Se definen en `MARCA` (`script.js`): `h` es el tono, `s` la saturación y `l` la luminosidad del color de acento.
- **Buscar en la plataforma:** abre el buscador oficial para encontrar la lista o canción y copiar su enlace.
- **Listas de la tienda:** en `CONFIG.musica` (arriba de `script.js`) pega el enlace de tu lista de cada plataforma ("Compartir", "Copiar enlace"). Las tres pestañas aparecen siempre; las que no tengan enlace muestran "Pronto tendremos nuestra lista". Estas son las listas que trae la página en cada reproductor (cámbialas cuando quieras):
  - **Spotify:** Today's Top Hits
  - **Apple Music:** Today's Hits
  - **YouTube Music:** Top 100 Songs Chile

**Por qué no hay inicio de sesión ni biblioteca personal:** las plataformas no permiten mostrar su pantalla de acceso dentro de otra página, y conectar la biblioteca de cada visitante exige registrar una aplicación con cada una (Spotify limita las nuevas a 5 usuarios; Apple Music pide una cuenta de desarrollador de pago). La página nunca recibe correos ni contraseñas.

## Visor holográfico: colores por imagen y sabores
- **Color del holograma:** cada producto con foto puede elegir su paleta con `hc` (por ejemplo `{img:"sprite.webp",hc:"green"}`). Paletas disponibles: `cyan` (frío, la de siempre), `amber` (caramelo), `gold` (dorado), `orange` (naranjo), `ember` (rojo brasa), `rose` (rosado), `violet` (violeta) y `green` (verde). Si no pones `hc`, se usa `cyan`. Para crear otra, copia una línea `.hl.pal-...` al final de `styles.css` y cambia sus colores.
- **Sabores y tipos:** los productos con varias opciones y una foto por opción son Fracs (lista `FR`), Gomitas (`GM`), Carioca y Serranitas (`CS`), Suflitos (`SF`), Monster (`MO`) y Coca-Cola o Sprite 591 ml (`BT`), todas en `script.js`. Cada opción lleva nombre, foto, paleta del holograma y descripción. Para agregar una, súmala a su lista y guarda su foto en `img/` como `nombre.webp`, más una miniatura de 96 px llamada `nombre-mini.webp`.
- **Precio distinto por opción:** si una opción cuesta distinto que las demás, se indica con `vp` en el producto, por ejemplo `vp:{"Aussie Lemonade":1900}` en Monster. El precio base (`1850`) es el de las demás opciones, y la tarjeta muestra “Desde”.
- **Anillos:** son dos órbitas finas con cola que se desvanece, apoyadas en la base del holograma y detrás de la imagen, para que no tapen el producto.
