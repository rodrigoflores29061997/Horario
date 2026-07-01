const nombreInput = document.getElementById("nombreTarea");
const horaInput = document.getElementById("horasTarea");
const btnTarea = document.getElementById("btnTarea");
const contenedor = document.getElementById("listaTareas");
const horasRestantesText = document.getElementById("horasRestantes");

const horaLevantarInput = document.getElementById("horaLevantar");
const horaDormirInput = document.getElementById("horaDormir");
const btnHorario = document.getElementById("btnHorario");

let horasLibres = 0;
let horaInicio = 0;
const tareas = [];

// Convierte "7:00 AM" a minutos
function convertirAMPM(horaTexto) {
    const partes = horaTexto.trim().toUpperCase().split(" ");

    if (partes.length !== 2) return null;

    const [horaCompleta, periodo] = partes;
    let [hora, minutos] = horaCompleta.split(":").map(Number);

    if (
        isNaN(hora) || isNaN(minutos) ||
        hora < 1 || hora > 12 ||
        minutos < 0 || minutos > 59
    ) return null;

    if (periodo !== "AM" && periodo !== "PM") return null;

    if (periodo === "PM" && hora !== 12) hora += 12;
    if (periodo === "AM" && hora === 12) hora = 0;

    return hora * 60 + minutos;
}

function convertirHora(minutos) {

    minutos = minutos % (24 * 60);

    let hora = Math.floor(minutos / 60);
    let min = minutos % 60;

    const periodo = hora >= 12 ? "PM" : "AM";

    hora = hora % 12;

    if (hora === 0) {
        hora = 12;
    }

    return `${hora}:${String(min).padStart(2, "0")} ${periodo}`;
}
// Definir horario
btnHorario.addEventListener("click", function () {

    const minutosLevantar = convertirAMPM(horaLevantarInput.value);
    const minutosDormir = convertirAMPM(horaDormirInput.value);

    if (minutosLevantar === null || minutosDormir === null) {
        alert("Formato inválido. Usa 7:00 AM o 11:00 PM");
        return;
    }

    let diferencia = minutosDormir - minutosLevantar;

    if (diferencia < 0) {
        diferencia += 24 * 60;
    }

    horasLibres = diferencia / 60;
    horaInicio = minutosLevantar;

    horaLevantarInput.disabled = true;
    horaDormirInput.disabled = true;
    btnHorario.disabled = true;

    horasRestantesText.textContent = horasLibres;

    mostrarTareas();

    alert(`Tienes ${horasLibres} horas disponibles`);
});

// Agregar tarea
btnTarea.addEventListener("click", function () {

    const nombre = nombreInput.value.trim();
    const horas = Number(horaInput.value);

    if (!nombre) {
        alert("Escribe una actividad");
        return;
    }

    if (!horas || horas <= 0) {
        alert("Horas inválidas");
        return;
    }

    if (horas > horasLibres) {
        alert("No tienes suficientes horas");
        return;
    }

    tareas.push({ nombre, hora: horas });
    horasLibres -= horas;

    nombreInput.value = "";
    horaInput.value = "";

    horasRestantesText.textContent = horasLibres;

    mostrarTareas();
});

// Mostrar tareas + drag & drop
function mostrarTareas() {

    contenedor.innerHTML = "";

    const card = document.createElement("div");
    card.className = "card shadow";

    card.innerHTML = `
        <div class="card-header">
            <h5 class="mb-0">📋 Mis actividades</h5>
        </div>

        <ul id="listaSortable" class="list-group list-group-flush"></ul>
    `;

    contenedor.appendChild(card);

    const lista = document.getElementById("listaSortable");
    let horaActual = horaInicio;

    tareas.forEach((tarea, index) => {

    const inicio = convertirHora(horaActual);
    const fin = convertirHora(horaActual + tarea.hora * 60);

    const li = document.createElement("li");
    li.className = "list-group-item";
    li.setAttribute("data-index", index);

    li.innerHTML = `
    <div class="d-flex justify-content-between align-items-center">

        <div>
            <strong>☰ ${tarea.nombre}</strong><br>
            <small class="text-muted">🕗 ${inicio} → ${fin}</small>
        </div>

        <div class="d-flex align-items-center gap-2">

            <span class="badge bg-primary">
                ${tarea.hora} h
            </span>

            <button class="btn btn-sm btn-danger eliminar">
                ✕
            </button>

        </div>

    </div>
`;

    lista.appendChild(li);
    const btnEliminar = li.querySelector(".eliminar");

btnEliminar.addEventListener("click", function () {

    // Regresar las horas disponibles
    horasLibres += tarea.hora;
    horasRestantesText.textContent = horasLibres;

    // Eliminar la tarea
    tareas.splice(index, 1);

    // Volver a mostrar la lista
    mostrarTareas();

});

    horaActual += tarea.hora * 60;

});

    new Sortable(lista, {
        animation: 150,
        onEnd: function () {

            const nuevasTareas = [];

            lista.querySelectorAll("li").forEach(li => {
                nuevasTareas.push(tareas[li.dataset.index]);
            });

            tareas.length = 0;
            tareas.push(...nuevasTareas);

            mostrarTareas();
        }
    });

}