const nombreInput = document.getElementById("nombreTarea");
const horaInput = document.getElementById("horasTarea");
const btnTarea = document.getElementById("btnTarea");
const contenedor = document.getElementById("listaTareas");
const horasRestantesText = document.getElementById("horasRestantes");

const horaLevantarInput = document.getElementById("horaLevantar");
const horaDormirInput = document.getElementById("horaDormir");
const btnHorario = document.getElementById("btnHorario");

let horasLibres = 0;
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

    const ul = document.createElement("ul");
    ul.className = "list-group";

    tareas.forEach((tarea, index) => {

        const li = document.createElement("li");
        li.className = "list-group-item";
        li.setAttribute("data-index", index);

        li.innerHTML = `
            <strong>${tarea.nombre}</strong> - ${tarea.hora} horas
        `;

        ul.appendChild(li);
    });

    contenedor.appendChild(ul);

    new Sortable(ul, {
        animation: 150,
        onEnd: function () {

            const nuevasTareas = [];

            ul.querySelectorAll("li").forEach(li => {
                const index = li.getAttribute("data-index");
                nuevasTareas.push(tareas[index]);
            });

            tareas.length = 0;
            tareas.push(...nuevasTareas);
        }
    });
}