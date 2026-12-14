/* Definiciones */
const formulario = document.querySelector("#form-tarea");
const campoTitulo = document.querySelector("#titulo");
const campoPrioridad = document.querySelector("#prioridad");
const aviso = document.querySelector("#aviso");
let tareas = [];

function esTituloValido(titulo) {
  return titulo.length >= 3 && titulo.length <= 80;
}

/* Renderiza y Pinta */
function renderTareas() {
  lista.innerHTML = "";

  if (tareas.length === 0) {
    lista.innerHTML = "<li>No hay tareas. Crea la primera.</li>";
    return;
  }

  for (let i = 0; i < tareas.length; i++) {
    
    const tarea = tareas[i];
    const li = document.createElement("li");
    li.textContent = `${tarea.titulo} (${tarea.prioridad}) `;
    li.classList.add("tarea", "tarjeta-actividad");
   
    if (tarea.estado === "hecha") {
      li.classList.add("hecha");
    }
    li.dataset.indice = i;

        // Crear el título
        const titulo = document.createElement("span");
        titulo.textContent = tarea.titulo;

        // Crear la etiqueta de prioridad
        const prioridad = document.createElement("span");
        prioridad.classList.add("badge-prioridad");
        prioridad.textContent = tarea.prioridad;

    const hacer = document.createElement("button");
    hacer.textContent = "Hacer";
    hacer.classList.add("hacer");

    const borrar = document.createElement("button");
    borrar.textContent = "Borrar";
    borrar.classList.add("borrar");

    const botones = document.createElement("div");
    botones.classList.add("contenedor-botones");

    botones.append(hacer, borrar);

    li.append(botones);
    lista.append(li);
  }
}
 
/* Evento de Inserción */
formulario.addEventListener("submit", (e) => {
  e.preventDefault();
  aviso.textContent = "";

  const titulo = campoTitulo.value.trim();
  if (!esTituloValido(titulo)) {
    aviso.textContent = "El título debe tener entre 3 y 80 caracteres.";
    return;
  }

  tareas.push({ titulo: titulo, prioridad: campoPrioridad.value, estado: "pendiente" });
  renderTareas();
  campoTitulo.value = "";
  // Ocultar el formulario y mostrar las tareas
  location.hash = "tareas";
});

const listar = document.querySelector("#lista");

listar.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  const indice = Number(li.dataset.indice);

  if (e.target.classList.contains("hacer")) {
    tareas[indice].estado = "hecha";
    renderTareas();
  }

  if (e.target.classList.contains("borrar")) {
    tareas.splice(indice, 1);   // quita una tarea del arreglo
    renderTareas();
  }
});

/* Cargar archivo Json */
async function cargarTareas() {
  try {
    const respuesta = await fetch("datos/datos.json");
    if (!respuesta.ok) {
      throw new Error("No se pudo cargar");
    }
    tareas = await respuesta.json();
    renderTareas();
  } catch (error) {
    aviso.textContent = "No se pudieron cargar las tareas. Intenta recargar.";
    location.hash = "nueva";
  }
}

cargarTareas();
renderTareas();