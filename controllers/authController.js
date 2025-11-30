// generar tokens jwt
const { generateToken } = require("../shared/utils/jwt");
const User = require("../shared/models/User");
// bcrypt para encriptar y comparar contraseña
const bcrypt = require("bcryptjs");

const register = async (req, res) => {
  try {
    const { username, email, password, documentNumber } = req.body;

  
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      // si usuario existe responder con error
      return res.status(400).json({
        message: "El usuario ya existe",
        timestamp: new Date().toISOString(),
        status: "error",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      username,
      email,
      password: hashedPassword,
      documentNumber,
      isActive: true,
    });

    // generar jwt con el id del usuario
    const token = generateToken({ userId: newUser.id, version: "v1" });

    // responder con token y datos del usuario
    res.status(201).json({
      message: "Usuario registrado exitosamente",
      timestamp: new Date().toISOString(),
      status: "success",
      token,
      tokenJWT: token,
      user: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
      },
    });
  } catch (error) {
    console.error("Error en registro:", error);
    res.status(500).json({
      message: "Error interno del servidor",
      timestamp: new Date().toISOString(),
      status: "error",
      error: error,
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // buscar usuario activo por correo
    const user = await User.findOne({
      where: { email, isActive: true },
    });

    // verificar contraseña comparando el hash
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        message: "Email o contrasena invalidos",
        status: "error",
      });
    }

    // generar jwt con el id del usuario
    const tokenJWT = generateToken({ userId: user.id, version: "v1" });

    res.json({
      status: "success",
      message: "Login exitoso",
      timestamp: new Date().toISOString(),
      tokenJWT,
      user: { id: user.id, email: user.email, username: user.username },
    });
  } catch (error) {
    res.status(500).json({ message: "Error interno", status: "error" });
  }
};

// exportar controladores para usarlos en las rutas
module.exports = {
  login,
  register,
};
