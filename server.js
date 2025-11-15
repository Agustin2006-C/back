const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ message: '✅ Backend funcionando!' });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Servidor corriendo correctamente',
    timestamp: new Date().toISOString()
  });
});

// Conexión a MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/classroom';

mongoose.connect(MONGODB_URI)
.then(() => console.log('✅ Conectado a MongoDB'))
.catch(err => {
  console.error('❌ Error MongoDB:', err.message);
  console.log('💡 Consejo: Si no tienes MongoDB instalado, puedes:');
  console.log('1. Instalar MongoDB localmente');
  console.log('2. Usar MongoDB Atlas (gratis)');
  console.log('3. O comentar las líneas de MongoDB por ahora');
});

// Iniciar servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
  console.log(`📚 Health check: http://localhost:${PORT}/health`);
  console.log(`🏠 Página principal: http://localhost:${PORT}/`);
});