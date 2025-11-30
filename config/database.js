// config/database.js // configuracion de sequelize y conexion a mysql
const { Sequelize } = require('sequelize');
require('dotenv').config();

// instancia de sequelize 
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'mysql',
    logging: false,
    
  }
);

// funcion para probar la conexion a la base de datos
const testConnection = async () => {
  try {
    
    await sequelize.authenticate();
    console.log('conexión a mysql establecida correctamente');
  } catch (error) {
    console.error('error al conectar con mysql:', error);
  }
};

// exportar utilidades de base de datos
module.exports = {
  testConnection,
  sequelize
};
