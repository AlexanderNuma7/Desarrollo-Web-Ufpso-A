const template = document.getElementById("product-template");
const catalogo = document.getElementById("catalogo");

const productos = [

{
titulo:"Laptop Gamer",
descripcion:"Laptop con 16GB RAM",
precio:"$1200"
},

{
titulo:"Mouse Inalámbrico",
descripcion:"Mouse ergonómico",
precio:"$25"
},

{
titulo:"Teclado Mecánico",
descripcion:"Teclado RGB profesional",
precio:"$80"
}

];

productos.forEach(p => {

const clon = template.content.cloneNode(true);

clon.querySelector(".titulo").textContent = p.titulo;
clon.querySelector(".descripcion").textContent = p.descripcion;
clon.querySelector(".precio").textContent = p.precio;

catalogo.appendChild(clon);

});