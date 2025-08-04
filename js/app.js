const urlImagen = document.getElementById("urlImagen");
const agregarImagen = document.getElementById("agregarImagen");
const mostrarImagenes = document.getElementById("mostrarImagenes");



function cargarImgDesdeLocalStorage() {
    const imgGuardadas = localStorage.getItem("imagenes")
    console.log(imgGuardadas)
    if (imgGuardadas) {
        console.log("entra")
        return JSON.parse(imgGuardadas)
    }
    console.log("no entra")
    return []
}
const imagenes = cargarImgDesdeLocalStorage();

agregarImagen.addEventListener("click", () => {
    if (!urlImagen.value) {
        alert("Por favor, ingresa una URL de la imagen");
        return;
    }
    imagenes.push({id: imagenes.length + 1, url: urlImagen.value});
    localStorage.setItem('imagenes', JSON.stringify(imagenes))
    cargarImagenes();
    urlImagen.value = "";
});

function cargarImagenes(){
    mostrarImagenes.innerHTML = "";
    imagenes.forEach((imagen, index) => {
        mostrarImagenes.innerHTML += `
        <div class="col-md-3 mb-3">
            <div class="position-relative">
                <img src="${imagen.url}" alt="Imagen ${imagen.id}" class="img-fluid rounded " data-img="${imagen.url}" data-bs-toggle="modal" data-bs-target="#mostrarImg">
                <button class="btn btn-danger position-absolute top-0 end-0" data-bs-toggle="modal" data-bs-target="#modalEliminarImagen" data-imagen-id="${imagen.id}">X</button>
            </div>
        </div>
        `
    })
}

// Función para eliminar imagen
function eliminarImagen(id) {
    const index = imagenes.findIndex(imagen => imagen.id === id);
    if (index !== -1) {
        imagenes.splice(index, 1);
        localStorage.setItem('imagenes', JSON.stringify(imagenes))
        cargarImagenes();
    }
}

document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn-danger') && e.target.textContent === 'Eliminar') {
        const modal = document.getElementById('modalEliminarImagen');
        const imagenId = parseInt(modal.getAttribute('data-current-imagen-id'));
        if (imagenId) {
            eliminarImagen(imagenId);
        }
    }
});

document.addEventListener('click', function(e) {
    console.log(e.target);
    if (e.target.hasAttribute('data-imagen-id')) {
        const imagenId = parseInt(e.target.getAttribute('data-imagen-id'));
        console.log(imagenId);
        const modal = document.getElementById('modalEliminarImagen');
        modal.setAttribute('data-current-imagen-id', imagenId);
    }
});

document.addEventListener('click', function(e) {
    if (e.target.hasAttribute('data-img')){
        const imagenId = e.target.getAttribute('data-img');
        console.log(imagenId);
        const modal = document.getElementById('mostrarImg');
        modal.setAttribute('data-current-imagen-id', imagenId);
        const imgModal = document.getElementById('imgModal');
        imgModal.src = e.target.getAttribute('data-img');
    }
});



window.addEventListener('DOMContentLoaded', ()=>{
    cargarImagenes()
})