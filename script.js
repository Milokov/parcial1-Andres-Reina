

let contador = 0

function solicitarServicio() {

    contador++

    alert("Servicios solicitados: " + contador)

}
const myModal = document.getElementById('myModal')
const myInput = document.getElementById('myInput')

myModal.addEventListener('shown.bs.modal', () => {
  myInput.focus()
})


let form = document.getElementById("registroForm")

function registrar() {

    let nombre = document.getElementById("nombre").value
    let apellido = document.getElementById("apellido").value
    let correo = document.getElementById("correo").value
    let edad = document.getElementById("edad").value
    let ciudad = document.getElementById("ciudad").value
    let telefono = document.getElementById("telefono").value
    
    
    let modalBody = document.getElementById("modalBody")
    modalBody.innerHTML = "<p>Nombre: " + nombre + "</p><p>Apellido: " + apellido + "</p><p>Correo: " + correo + "</p><p>Edad: " + edad + "</p><p>Ciudad: " + ciudad + "</p><p>Teléfono: " + telefono + "</p>"

    
    let modal = new bootstrap.Modal(document.getElementById('modalRegistro'))
    modal.show()   
}

document.getElementById("modoBtn").addEventListener("click", function() {

    document.body.classList.toggle("dark")

})