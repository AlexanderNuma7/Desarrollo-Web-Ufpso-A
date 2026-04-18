// Botones de las card para abrir una ventana Modal
let botones = document.querySelectorAll(".btn-modal");
botones.forEach(boton => {
    boton.addEventListener("click", function(){
        let modal = new bootstrap.Modal(document.getElementById("exampleModal"));
        modal.show();
    })
})

// Validacion del formulario
document.getElementById("loginForm").addEventListener("submit", function(e){
e.preventDefault()
let email = document.getElementById("email").value
let password = document.getElementById("password").value
let message = document.getElementById("message")
// Valores didacticos para esta actividad
const USER_DEFAULT = "prueba@gmail.com"
const PASSWORD_DEFAULT = "12345"

if (email === "" || password === "") {
    message.innerHTML = "Por favor, complete todos los campos."
    message.className = "text-warning"
    console.log("Por favor, complete todos los campos.")
 } 
 else if (email === USER_DEFAULT && password === PASSWORD_DEFAULT) {
    message.innerHTML = "Inicio de sesión exitoso."
    message.className = "text-success"
 } 
 else {
    message.innerHTML = "Correo o contraseña incorrectos."
    message.className = "text-danger"
 }
})   
