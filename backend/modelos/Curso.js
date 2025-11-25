const mongoose = require('mongoose');

const esquemaCurso = new mongoose.Schema({
  titulo: {
    type: String,
    required: [true, 'El título es obligatorio'],
    trim: true
  },
  descripcion: {
    type: String,
    required: [true, 'La descripción es obligatoria']
  },
  instructor: {
    type: String,
    required: [true, 'El instructor es obligatorio']
  },
  categoria: {
    type: String,
    required: [true, 'La categoría es obligatoria'],
    enum: ['Programación', 'Diseño', 'Marketing', 'Negocios', 'Idiomas', 'Música', 'Fotografía', 'Desarrollo Personal']
  },
  precio: {
    type: Number,
    required: [true, 'El precio es obligatorio'],
    min: 0
  },
  duracion: {
    type: String,
    required: [true, 'La duración es obligatoria']
  },
  nivel: {
    type: String,
    enum: ['Principiante', 'Intermedio', 'Avanzado'],
    required: [true, 'El nivel es obligatorio']
  },
  imagen: {
    type: String,
    default: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800'
  },
  calificacion: {
    type: Number,
    default: 4.5,
    min: 0,
    max: 5
  },
  estudiantes: {
    type: Number,
    default: 0
  },
  loQueAprenderas: [String],
  requisitos: [String],
  fechaCreacion: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Curso', esquemaCurso);