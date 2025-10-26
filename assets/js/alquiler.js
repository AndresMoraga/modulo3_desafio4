import propiedadesAlquiler from "./propiedades_alquiler.js";

const mostarPropiedadesAlquiler = () => {
    const container = document.getElementById("soloPropiedadesAlquiler");
    for (const propiedad of propiedadesAlquiler) {
        const card = document.createElement("div");
        card.className = "col-md-4 mb-4";
        card.innerHTML = `
        <div class="card">
        <img 
            src="${propiedad.src}"
            class="card-img-top"
            alt="Imagen de la propiedad"
        />
        <div class="card-body">
            <h5 class="card-title">${propiedad.nombre}</h5>
            <p class="card-text">${propiedad.descripcion}</p>
            <p><i class="fas fa-bed"></i> ${propiedad.habitaciones} habitaciones</p>
            <p><i class="fas fa-bath"></i> ${propiedad.banos} baños</p>
            <p><i class="fas fa-dollar-sign"></i> ${propiedad.costo}</p>
            <p class="${propiedad.smoke ? "text-success" : "text-danger"}">
                <i class="fas ${
                    propiedad.smoke ? "fa-smoking" : "fa-smoking-ban"
                }"></i>
                ${
                    propiedad.smoke ? "Está permitido fumar" : "No se permite fumar"
                }
            <p class="${propiedad.pets ? "text-success" : "text-danger"}">
                <i class="fas ${
                    propiedad.pets ? "fa-paw" : "fa-ban"
                }"></i>
                ${
                    propiedad.pets ? "Masotas permitidas" : "No se permite mascotas"
                }
        </div>
        </div>
        `;
        container.appendChild(card);
    };
}

mostarPropiedadesAlquiler();