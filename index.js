// backend/index.js // entrypoint del servidor express inicializa db middlewares y monta rutas
console.log("Mi primera app en express.js");
// cargar variables de entorno desde .env
require('dotenv').config();
const express = require('express');
const { corsMiddleware } = require('./shared/middleware/cors');
const { testConnection } = require('./config/database');
const { syncModels } = require('./shared/models');

const app = express();
const PORT = process.env.PORT || 3001;

// configurar middlewares basicos
app.use(express.json());
app.use(corsMiddleware);

const initializeDatabase = async () => {
  await testConnection();
  await syncModels();
};

// verificar que el servidor responde
app.get('/', (req, res) => {
  console.log(`Sistema de login funcionando correctamente en el puerto ${PORT}`);
  res.json({
    message: '¡Hola! Express funcionando con MySQL',
    timestamp: new Date().toISOString(),
    status: 'success'
  });
});

app.use('/api/v1', require('./routes/auth'));

// iniciar servidor 
const startServer = async () => {
  try {
    await initializeDatabase();
    app.listen(PORT, () => {
      console.log(`Servidor en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al iniciar el servidor:', error);
  }
};

startServer();
