// src/controllers/auth.controller.js
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
import { pool } from "../db.js"
import dotenv from "dotenv"
import { sendPasswordResetEmail } from "../service/email.service.js"

dotenv.config();

// Generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  })
}
const generateResetToken = (id) => {
  return jwt.sign(
    { id, purpose: 'password_reset' },
    process.env.JWT_RESET_SECRET,
    { expiresIn: '1h' }
  );
};

// @desc    Login user & get token
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    // Check if email and password are provided
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide email and password",
      })
    }

    // Check if user exists
    const [users] = await pool.query(
      `
      SELECT u.*, r.name as roleName, r.permissionEdit 
      FROM Users u
      JOIN Roles r ON u.roleId = r.id
      WHERE u.email = ?
    `,
      [email],
    )

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      })
    }

    const user = users[0]

    // Check if password matches
    const isMatch = await bcrypt.compare(password, user.password)
    console.log(user.password, isMatch);


    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      })
    }

    // Generate token
    const token = generateToken(user.id)

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.roleName,
        permissionEdit: user.permissionEdit === 1, // Convert to boolean
      },
    })
  } catch (error) {
    console.error("Login error:", error)
    res.status(500).json({
      success: false,
      message: "Server error",
    })
  }
}

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Private/Admin
export const register = async (req, res) => {
  try {
    const { email, password, roleName } = req.body

    // Check if user already exists
    const [existingUsers] = await pool.query("SELECT * FROM Users WHERE email = ?", [email])

    if (existingUsers.length > 0) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      })
    }

    // Get role by name
    const [roles] = await pool.query("SELECT * FROM Roles WHERE name = ?", [roleName || "user"])

    if (roles.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid role",
      })
    }

    const role = roles[0]

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create user
    const [result] = await pool.query("INSERT INTO Users (email, password, roleId) VALUES (?, ?, ?)", [
      email,
      hashedPassword,
      role.id,
    ])

    if (result.affectedRows > 0) {
      // Generate token
      const token = generateToken(result.insertId)

      res.status(201).json({
        success: true,
        token,
        user: {
          id: result.insertId,
          email,
          role: role.name,
          permissionEdit: role.permissionEdit === 1, // Convert to boolean
        },
      })
    } else {
      res.status(400).json({
        success: false,
        message: "Invalid user data",
      })
    }
  } catch (error) {
    console.error("Register error:", error)
    res.status(500).json({
      success: false,
      message: "Server error",
    })
  }
}

// @desc    Get current user profile
// @route   GET /api/auth/profile
// @access  Private
export const getProfile = async (req, res) => {
  try {
    const [users] = await pool.query(
      `
      SELECT u.*, r.name as roleName, r.permissionEdit 
      FROM Users u
      JOIN Roles r ON u.roleId = r.id
      WHERE u.id = ?
    `,
      [req.user.id],
    )

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      })
    }

    const user = users[0]

    res.status(200).json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        role: user.roleName,
        permissionEdit: user.permissionEdit === 1, // Convert to boolean
      },
    })
  } catch (error) {
    console.error("Get profile error:", error)
    res.status(500).json({
      success: false,
      message: "Server error",
    })
  }
}
export const requestPasswordReset = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Por favor proporcione un correo electrónico",
      });
    }

    const [users] = await pool.query("SELECT * FROM Users WHERE email = ?", [email]);

    if (users.length === 0) {
      // Por seguridad, no revelamos si el email existe o no
      return res.status(200).json({
        success: true,
        message: "Si el email existe, se ha enviado un correo con instrucciones",
      });
    }

    const user = users[0];
    const resetToken = generateResetToken(user.id);

    // Enviar correo electrónico con el enlace de restablecimiento
    await sendPasswordResetEmail(user.email, resetToken);

    res.status(200).json({
      success: true,
      message: "Si el email existe, se ha enviado un correo electrónico con instrucciones",
    });
  } catch (error) {
    console.error("Error al solicitar restablecimiento:", error);
    res.status(500).json({
      success: false,
      message: "Error del servidor",
    });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Token y nueva contraseña son requeridos",
      });
    }

    // Verificar el token JWT
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_RESET_SECRET);

      // Verificar que el token es específico para resetear contraseña
      if (decoded.purpose !== 'password_reset') {
        throw new Error('Token inválido');
      }
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: "Token inválido o expirado",
      });
    }

    // Hashear la nueva contraseña
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // Actualizar la contraseña del usuario
    await pool.query("UPDATE Users SET password = ? WHERE id = ?", [
      hashedPassword,
      decoded.id,
    ]);

    res.status(200).json({
      success: true,
      message: "Contraseña actualizada exitosamente",
    });
  } catch (error) {
    console.error("Error al restablecer contraseña:", error);
    res.status(500).json({
      success: false,
      message: "Error del servidor",
    });
  }
};