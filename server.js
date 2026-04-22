require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Receta = require('./models/Receta');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static('public')); // Servir archivos frontend

// Conexión a MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Conectado a MongoDB'))
    .catch(err => console.error('Error conectando a MongoDB:', err));

// Rutas CRUD (API REST)
// Leer todas (Read)
app.get('/api/recetas', async (req, res) => {
    try {
        const recetas = await Receta.find();
        res.json(recetas);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Crear (Create)
app.post('/api/recetas', async (req, res) => {
    const receta = new Receta(req.body);
    try {
        const nuevaReceta = await receta.save();
        res.status(201).json(nuevaReceta);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Actualizar (Update)
app.put('/api/recetas/:id', async (req, res) => {
    try {
        const recetaActualizada = await Receta.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(recetaActualizada);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Eliminar (Delete)
app.delete('/api/recetas/:id', async (req, res) => {
    try {
        await Receta.findByIdAndDelete(req.params.id);
        res.json({ message: 'Receta eliminada' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});