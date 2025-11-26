const express = require('express');
const router = express.Router();
const { body, param } = require('express-validator');
const categoryController = require('../controllers/categoryController');
const auth = require('../middlewares/auth');
const validate = require('../middlewares/validate');

// Validaciones
const createCategoryValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('El nombre es requerido')
    .isLength({ min: 2, max: 50 }).withMessage('El nombre debe tener entre 2 y 50 caracteres'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 200 }).withMessage('La descripción no puede exceder 200 caracteres'),
  validate
];

const updateCategoryValidation = [
  param('id').isMongoId().withMessage('ID de categoría inválido'),
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 }).withMessage('El nombre debe tener entre 2 y 50 caracteres'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 200 }).withMessage('La descripción no puede exceder 200 caracteres'),
  validate
];

const idValidation = [
  param('id').isMongoId().withMessage('ID de categoría inválido'),
  validate
];

// Rutas públicas
router.get('/', categoryController.getAll);
router.get('/slug/:slug', categoryController.getBySlug);
router.get('/:id', idValidation, categoryController.getById);

// Rutas protegidas (requieren autenticación)
router.post('/', auth, createCategoryValidation, categoryController.create);
router.put('/:id', auth, updateCategoryValidation, categoryController.update);
router.delete('/:id', auth, idValidation, categoryController.delete);

module.exports = router;
