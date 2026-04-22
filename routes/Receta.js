const express = require("express");
const router = express.Router();
const Receta = require("../models/Receta");

// CREATE
router.post("/", async (req, res) => {
    const nueva = new Receta(req.body);
    const guardada = await nueva.save();
    res.json(guardada);
});

// READ
router.get("/", async (req, res) => {
    const recetas = await Receta.find();
    res.json(recetas);
});

// UPDATE
router.put("/:id", async (req, res) => {
    const actualizada = await Receta.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(actualizada);
});

// DELETE
router.delete("/:id", async (req, res) => {
    await Receta.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Eliminado" });
});

module.exports = router;