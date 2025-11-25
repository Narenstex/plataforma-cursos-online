const express = require('express');
const router = express.Router();
const Curso = require('../modelos/Curso');

// Obtener todos los cursos
router.get('/', async (req, res) => {
  try {
    const { categoria, busqueda, nivel } = req.query;
    let filtro = {};
    
    if (categoria) filtro.categoria = categoria;
    if (nivel) filtro.nivel = nivel;
    if (busqueda) {
      filtro.$or = [
        { titulo: { $regex: busqueda, $options: 'i' } },
        { descripcion: { $regex: busqueda, $options: 'i' } },
        { instructor: { $regex: busqueda, $options: 'i' } }
      ];
    }
    
    const cursos = await Curso.find(filtro).sort({ fechaCreacion: -1 });
    res.json({
      exito: true,
      cantidad: cursos.length,
      datos: cursos
    });
  } catch (error) {
    res.status(500).json({ 
      exito: false,
      mensaje: 'Error al obtener los cursos',
      error: error.message 
    });
  }
});

// Obtener un curso por ID
router.get('/:id', async (req, res) => {
  try {
    const curso = await Curso.findById(req.params.id);
    if (!curso) {
      return res.status(404).json({ 
        exito: false,
        mensaje: 'Curso no encontrado' 
      });
    }
    res.json({
      exito: true,
      datos: curso
    });
  } catch (error) {
    res.status(500).json({ 
      exito: false,
      mensaje: 'Error al obtener el curso',
      error: error.message 
    });
  }
});

// Crear un nuevo curso
router.post('/', async (req, res) => {
  try {
    const curso = new Curso(req.body);
    const nuevoCurso = await curso.save();
    res.status(201).json({
      exito: true,
      mensaje: 'Curso creado exitosamente',
      datos: nuevoCurso
    });
  } catch (error) {
    res.status(400).json({ 
      exito: false,
      mensaje: 'Error al crear el curso',
      error: error.message 
    });
  }
});

// Actualizar un curso
router.put('/:id', async (req, res) => {
  try {
    const curso = await Curso.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!curso) {
      return res.status(404).json({ 
        exito: false,
        mensaje: 'Curso no encontrado' 
      });
    }
    res.json({
      exito: true,
      mensaje: 'Curso actualizado exitosamente',
      datos: curso
    });
  } catch (error) {
    res.status(400).json({ 
      exito: false,
      mensaje: 'Error al actualizar el curso',
      error: error.message 
    });
  }
});

// Eliminar un curso
router.delete('/:id', async (req, res) => {
  try {
    const curso = await Curso.findByIdAndDelete(req.params.id);
    if (!curso) {
      return res.status(404).json({ 
        exito: false,
        mensaje: 'Curso no encontrado' 
      });
    }
    res.json({
      exito: true,
      mensaje: 'Curso eliminado exitosamente'
    });
  } catch (error) {
    res.status(500).json({ 
      exito: false,
      mensaje: 'Error al eliminar el curso',
      error: error.message 
    });
  }
});

module.exports = router;