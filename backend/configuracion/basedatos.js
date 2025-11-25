const mongoose = require('mongoose');

const conectarBD = async () => {
  try {
    await mongoose.connect(process.env.URI_MONGODB);
    console.log('✅ MongoDB conectado exitosamente');
  } catch (error) {
    console.error('❌ Error al conectar MongoDB:', error.message);
    process.exit(1);
  }
};

module.exports = conectarBD;