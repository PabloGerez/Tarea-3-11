const deteccion = document.getElementById("tecla");

document.addEventListener("keydown", (event) =>{
    deteccion.textContent = `${event.key}`
})