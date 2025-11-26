const errorHandler = (err, req, res, next) => {
  console.error('❌ Error:', err);

  // Error de validación de Mongoose
  if (err.name === 'ValidationError') {
    const errors = {};
    Object.keys(err.errors).forEach(key => {
      errors[key] = [err.errors[key].message];
    });

    return res.status(400).json({
      message: 'Error de validación',
      errors
    });
  }

  // Error de clave duplicada (MongoDB)
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    return res.status(400).json({
      message: 'Error de duplicación',
      errors: {
        [field]: [`Este ${field} ya está registrado`]
      }
    });
  }

  // Error por defecto
  res.status(err.statusCode || 500).json({
    message: err.message || 'Error interno del servidor'
  });
};

module.exports = errorHandler;