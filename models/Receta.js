const mongoose = require('mongoose');

const recetaSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    ingredientes: { type: String, required: true },
    pasos: { type: String, required: true },
    tiempo: { type: Number, required: true } // Tiempo en minutos
});

module.exports = mongoose.model('Receta', recetaSchema);