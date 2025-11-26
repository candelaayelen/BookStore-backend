const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const userRepository = require('../repositories/userRepository');
const emailService = require('./emailService');

class AuthService {
  async register(name, email, password) {
    // Verificar si el usuario ya existe
    const existingUser = await userRepository.findByEmail(email);
    if (existingUser) {
      const error = new Error('El email ya está registrado');
      error.statusCode = 400;
      throw error;
    }

    // Hash de la contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generar token de verificación
    const verificationToken = crypto.randomBytes(32).toString('hex');
    const verificationExpires = Date.now() + 24 * 60 * 60 * 1000; // 24 horas

    // Crear usuario
    const user = await userRepository.create({
      name,
      email,
      password: hashedPassword,
      verificationToken,
      verificationExpires
    });

    // Enviar email de verificación
    await emailService.sendVerificationEmail(email, verificationToken);

    return {
      message: 'Usuario registrado exitosamente. Por favor verifica tu email.',
      userId: user._id
    };
  }

  async login(email, password) {
    // Buscar usuario
    const user = await userRepository.findByEmail(email);
    if (!user) {
      const error = new Error('Credenciales inválidas');
      error.statusCode = 401;
      throw error;
    }

    // Verificar contraseña
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      const error = new Error('Credenciales inválidas');
      error.statusCode = 401;
      throw error;
    }

    // Verificar que el email esté verificado
    if (!user.isVerified) {
      const error = new Error('Por favor verifica tu email antes de iniciar sesión');
      error.statusCode = 403;
      throw error;
    }

    // Generar JWT
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    return {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        isVerified: user.isVerified
      }
    };
  }

  async verifyEmail(token) {
    const user = await userRepository.findByVerificationToken(token);
    
    if (!user) {
      const error = new Error('Token de verificación inválido o expirado');
      error.statusCode = 400;
      throw error;
    }

    await userRepository.updateVerificationStatus(user._id);

    return { message: 'Email verificado exitosamente' };
  }

  async resendVerification(email) {
    const user = await userRepository.findByEmail(email);
    
    if (!user) {
      const error = new Error('Usuario no encontrado');
      error.statusCode = 404;
      throw error;
    }

    if (user.isVerified) {
      const error = new Error('El email ya está verificado');
      error.statusCode = 400;
      throw error;
    }

    // Generar nuevo token
    const verificationToken = crypto.randomBytes(32).toString('hex');
    user.verificationToken = verificationToken;
    user.verificationExpires = Date.now() + 24 * 60 * 60 * 1000;
    await user.save();

    await emailService.sendVerificationEmail(email, verificationToken);

    return { message: 'Email de verificación reenviado' };
  }

  async getCurrentUser(userId) {
    const user = await userRepository.findById(userId);
    if (!user) {
      const error = new Error('Usuario no encontrado');
      error.statusCode = 404;
      throw error;
    }
    return user;
  }
}

module.exports = new AuthService();