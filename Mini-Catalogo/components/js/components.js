// js/components.js
async function cargarComponente(id, url) {
  const resp = await fetch(url);
  const html = await resp.text();
  document.getElementById(id).innerHTML = html;
}

// RUTAS RELATIVAS DESDE index.html
"components/header/header.html"
"components/footer/footer.html"