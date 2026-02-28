// Variables
const tareaInput = document.getElementById("tarea");
const agregarBtn = document.getElementById("agregar");
const listaUl = document.getElementById("lista");
const contador = document.getElementById("contador");

let tareas = [];

// Función para actualizar el contador de tareas
function actualizarContador() {
  contador.textContent = tareas.length;
}

// Función para agregar tarea
function agregarTarea() {
  const tarea = tareaInput.value.trim();
  
  if (tarea === "") {
    alert("Por favor, ingresa una tarea.");
    return;
  }
  
  tareas.push(tarea);
  tareaInput.value = "";  // Limpiar el input

  renderizarLista();
  actualizarContador();
}

// Función para eliminar tarea
function eliminarTarea(index) {
  tareas.splice(index, 1);
  renderizarLista();
  actualizarContador();
}

// Función para renderizar la lista de tareas
function renderizarLista() {
  listaUl.innerHTML = ""; // Limpiar la lista antes de volver a renderizar
  tareas.forEach((tarea, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${tarea} 
      <button onclick="eliminarTarea(${index})">Eliminar</button>
    `;
    listaUl.appendChild(li);
  });
}

// Agregar tarea al hacer clic en el botón
agregarBtn.addEventListener("click", agregarTarea);

// Agregar tarea al presionar Enter
tareaInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    agregarTarea();
  }
});