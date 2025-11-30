// rutas de autenticacion
const express = require("express");
const { login, register } = require("../controllers/authController");
const router = express.Router();

// iniciar sesion
router.post("/auth/login", login);
// crear nuevo usuario
router.post('/auth/register', register);


module.exports = router;
