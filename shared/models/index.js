// importar instancia de sequelize y modelos
const { sequelize } = require('../../config/database');
const User = require('../models/User');

// sincronizar modelos con la base de datos si hay cambios en las definiciones
const syncModels = async () => {
  try {
    await sequelize.sync({ alter: true }); 
    console.log('modelos sincronizados con la base de datos');
  } catch (error) {
    
    console.error('error al sincronizar modelos:', error);
  }
};

module.exports = {
  User,
  syncModels
};
