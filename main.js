const horasLibresInput = document.getElementById("horasLibres");
const btnHoras = document.getElementById("btnHoras");
const nombreInput = document.getElementById("nombreTarea");
const horaInput = document.getElementById("horasTarea");
const btnTarea = document.getElementById("btnTarea");
const contenedor = document.getElementById("contenedorTareas");

let horasLibres = 0; // Aquí se guardan las horas totales libres
const tareas = [];

// Definimos las horas libres una vez con el botón
btnHoras.addEventListener("click", function() {
    const horas = horasLibresInput.value.trim();
    if (horas === "" || isNaN(horas) || Number(horas) <= 0) {
        alert("Define un número de horas libres válido.");
        return;
    }
    horasLibres = Number(horas);
    horasLibresInput.disabled = true;
    btnHoras.disabled = true;
    alert(`Has definido ${horasLibres} horas libres.`);
});

// Agregar actividad
btnTarea.addEventListener("click", function() {
    if (horasLibres <= 0) {
        alert("No tienes horas libres disponibles. Define las horas primero.");
        return;
    }

    const nombre = nombreInput.value.trim();
    const hora = horaInput.value.trim();

    if (nombre === "") {
        alert("Escribe una actividad.");
        return;
    }

    if (hora === "" || isNaN(hora) || Number(hora) <= 0) {
        alert("Escribe un número de horas válido para la actividad.");
        return;
    }

    const horasActividad = Number(hora);

    if (horasActividad > horasLibres) {
        alert("No hay suficientes horas libres para esta actividad.");
        return;
    }

    // Guardamos la tarea
    tareas.push({
        nombre: nombre,
        hora: horasActividad
    });

    // Restamos las horas utilizadas
    horasLibres -= horasActividad;

    // Limpiamos inputs
    nombreInput.value = "";
    horaInput.value = "";

    // Mostramos las tareas
    mostrarTareas();
});

function mostrarTareas() {
    contenedor.innerHTML = ""; // Limpiamos el contenedor

    // Creamos una card general que agrupe todo
    const card = document.createElement("div");
    card.className = "card shadow-sm mb-3";

    let contenido = `
        <div class="card-body">
            <h4 class="card-title">Planificador de Actividades</h4>
            <p class="card-text"><strong>Horas libres restantes:</strong> ${horasLibres}</p>
            <ul class="list-group">
    `;

    // Añadimos cada tarea en una lista
    tareas.forEach((tarea) => {
        contenido += `
            <li class="list-group-item">
                <strong>${tarea.nombre}</strong> - ${tarea.hora} horas
            </li>
        `;
    });

    contenido += `
            </ul>
        </div>
    `;

    card.innerHTML = contenido;
    contenedor.appendChild(card);
}