const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const esquemaUsuario = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre es obligatorio'],
    trim: true
  },
  correo: {
    type: String,
    required: [true, 'El correo es obligatorio'],
    unique: true,
    lowercase: true,
    trim: true
  },
  contraseña: {
    type: String,
    required: [true, 'La contraseña es obligatoria'],
    minlength: 6
  },
  cursosInscritos: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Curso'
  }],
  rol: {
    type: String,
    enum: ['estudiante', 'instructor', 'admin'],
    default: 'estudiante'
  },
  fechaRegistro: {
    type: Date,
    default: Date.now
  }
});

esquemaUsuario.pre('save', async function(next) {
  if (!this.isModified('contraseña')) return next();
  this.contraseña = await bcrypt.hash(this.contraseña, 10);
  next();
});

esquemaUsuario.methods.compararContraseña = async function(contraseñaIngresada) {
  return await bcrypt.compare(contraseñaIngresada, this.contraseña);
};

module.exports = mongoose.model('Usuario', esquemaUsuario);