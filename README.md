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
