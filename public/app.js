const API_URL = 'http://localhost:3000/api/recetas';
let recetasGlobales = [];
let recetaAEliminar = null;

// Elementos del DOM
const form = document.getElementById('recetaForm');
const grid = document.getElementById('recetasGrid');
const emptyState = document.getElementById('emptyState');
const statsSpan = document.getElementById('totalRecetas');
const buscador = document.getElementById('buscador');
const formMensaje = document.getElementById('formMensaje');
const cancelBtn = document.getElementById('cancelBtn');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');

// Modal Elementos
const deleteModal = document.getElementById('deleteModal');
const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');

// Cargar recetas al iniciar [cite: 34]
document.addEventListener('DOMContentLoaded', fetchRecetas);

// Event Listeners
form.addEventListener('submit', handleFormSubmit);
buscador.addEventListener('input', filtrarRecetas);
cancelBtn.addEventListener('click', resetForm);
cancelDeleteBtn.addEventListener('click', () => deleteModal.classList.add('hidden'));
confirmDeleteBtn.addEventListener('click', ejecutarEliminacion);

// Funciones CRUD
async function fetchRecetas() {
    try {
        const response = await fetch(API_URL);
        recetasGlobales = await response.json();
        renderRecetas(recetasGlobales);
        actualizarStats();
    } catch (error) {
        console.error('Error fetching recetas:', error);
    }
}

async function handleFormSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('recetaId').value;
    const nuevaReceta = {
        nombre: document.getElementById('nombre').value,
        ingredientes: document.getElementById('ingredientes').value,
        pasos: document.getElementById('pasos').value,
        tiempo: parseInt(document.getElementById('tiempo').value)
    };

    try {
        let res;
        if (id) {
            // Actualizar [cite: 38]
            res = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(nuevaReceta)
            });
            mostrarMensaje('Receta actualizada con éxito');
        } else {
            // Crear [cite: 29]
            res = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(nuevaReceta)
            });
            mostrarMensaje('Receta guardada con éxito');
        }
        
        resetForm();
        fetchRecetas(); // Refresca la lista [cite: 39]
    } catch (error) {
        console.error('Error guardando receta:', error);
    }
}

function prepararEdicion(id) {
    const receta = recetasGlobales.find(r => r._id === id);
    if (!receta) return;

    // Llenar formulario [cite: 38]
    document.getElementById('recetaId').value = receta._id;
    document.getElementById('nombre').value = receta.nombre;
    document.getElementById('ingredientes').value = receta.ingredientes;
    document.getElementById('pasos').value = receta.pasos;
    document.getElementById('tiempo').value = receta.tiempo;

    formTitle.textContent = 'Editar Receta';
    submitBtn.textContent = 'Actualizar Receta';
    cancelBtn.classList.remove('hidden'); // Botón de cancelar [cite: 40]
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function confirmarEliminacion(id) {
    recetaAEliminar = id;
    deleteModal.classList.remove('hidden'); // Diálogo de confirmación [cite: 43]
}

async function ejecutarEliminacion() {
    if (!recetaAEliminar) return;
    try {
        await fetch(`${API_URL}/${recetaAEliminar}`, { method: 'DELETE' }); // [cite: 43]
        deleteModal.classList.add('hidden');
        recetaAEliminar = null;
        fetchRecetas(); // Registro desaparece inmediatamente [cite: 44]
    } catch (error) {
        console.error('Error eliminando:', error);
    }
}

// Funciones de UI y Utilidades
function renderRecetas(recetas) {
    grid.innerHTML = '';
    if (recetas.length === 0) {
        emptyState.classList.remove('hidden'); // Indicador sin resultados [cite: 35]
    } else {
        emptyState.classList.add('hidden');
        recetas.forEach(receta => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <h3>${receta.nombre}</h3>
                <p><strong>⏱️ Tiempo:</strong> ${receta.tiempo} min</p>
                <p><strong>🛒 Ingredientes:</strong> ${receta.ingredientes.substring(0, 50)}...</p>
                <div class="card-actions">
                    <button onclick="prepararEdicion('${receta._id}')">✏️ Editar</button>
                    <button class="btn-danger" onclick="confirmarEliminacion('${receta._id}')">🗑️ Eliminar</button> </div>
            `;
            grid.appendChild(card);
        });
    }
}

function filtrarRecetas() {
    const termino = buscador.value.toLowerCase();
    const filtradas = recetasGlobales.filter(r => 
        r.nombre.toLowerCase().includes(termino) || 
        r.ingredientes.toLowerCase().includes(termino)
    );
    renderRecetas(filtradas); // Funciona sin recargar la página 
}

function actualizarStats() {
    statsSpan.textContent = recetasGlobales.length; // Indicador actualizado automáticamente 
}

function resetForm() {
    form.reset();
    document.getElementById('recetaId').value = '';
    formTitle.textContent = 'Añadir Nueva Receta';
    submitBtn.textContent = 'Guardar Receta';
    cancelBtn.classList.add('hidden');
}

function mostrarMensaje(texto) {
    formMensaje.textContent = texto;
    formMensaje.classList.remove('hidden'); // Confirmación visual [cite: 30]
    setTimeout(() => formMensaje.classList.add('hidden'), 3000);
}