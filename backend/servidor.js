require('dotenv').config();
const express = require('express');
const cors = require('cors');
const conectarBD = require('./configuracion/basedatos');

const app = express();

// Conectar a la base de datos
conectarBD();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api/cursos', require('./rutas/cursos'));

// Ruta principal
app.get('/', (req, res) => {
  res.json({ 
    mensaje: '🚀 API de Plataforma de Cursos Online',
    version: '1.0.0',
    estado: 'Funcionando correctamente'
  });
});

const PUERTO = process.env.PUERTO || 3000;
app.listen(PUERTO, () => {
  console.log(`🌐 Servidor corriendo en http://localhost:${PUERTO}`);
});