const express = require('express');
const { body, param, query } = require('express-validator');
const productController = require('../controllers/productController');
const auth = require('../middlewares/auth');
const validate = require('../middlewares/validate');

const router = express.Router();

// =============== VALIDACIONES ===============

// Validación para crear producto
const createProductValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('El título es requerido')
    .isLength({ max: 200 })
    .withMessage('El título no puede exceder 200 caracteres'),
  body('author')
    .trim()
    .notEmpty()
    .withMessage('El autor es requerido')
    .isLength({ max: 100 })
    .withMessage('El autor no puede exceder 100 caracteres'),
  body('category')
    .notEmpty()
    .withMessage('La categoría es requerida')
    .isIn(['libro', 'manga', 'comic'])
    .withMessage('La categoría debe ser: libro, manga o comic'),
  body('price')
    .notEmpty()
    .withMessage('El precio es requerido')
    .isFloat({ min: 0.01 })
    .withMessage('El precio debe ser mayor a 0'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('La descripción es requerida')
    .isLength({ max: 2000 })
    .withMessage('La descripción no puede exceder 2000 caracteres'),
  body('coverImage')
    .trim()
    .notEmpty()
    .withMessage('La imagen de portada es requerida')
    .isURL()
    .withMessage('La imagen debe ser una URL válida'),
  body('downloadUrl')
    .trim()
    .notEmpty()
    .withMessage('La URL de descarga es requerida'),
  body('featured')
    .optional()
    .isBoolean()
    .withMessage('featured debe ser true o false'),
  body('badge')
    .optional()
    .isIn(['new', 'bestseller', null, ''])
    .withMessage('El badge debe ser: new, bestseller o vacío')
];

// Validación para actualizar producto (campos opcionales)
const updateProductValidation = [
  body('title')
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage('El título no puede exceder 200 caracteres'),
  body('author')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('El autor no puede exceder 100 caracteres'),
  body('category')
    .optional()
    .isIn(['libro', 'manga', 'comic'])
    .withMessage('La categoría debe ser: libro, manga o comic'),
  body('price')
    .optional()
    .isFloat({ min: 0.01 })
    .withMessage('El precio debe ser mayor a 0'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 2000 })
    .withMessage('La descripción no puede exceder 2000 caracteres'),
  body('coverImage')
    .optional()
    .trim()
    .isURL()
    .withMessage('La imagen debe ser una URL válida'),
  body('featured')
    .optional()
    .isBoolean()
    .withMessage('featured debe ser true o false'),
  body('badge')
    .optional()
    .isIn(['new', 'bestseller', null, ''])
    .withMessage('El badge debe ser: new, bestseller o vacío')
];

// Validación de ID de MongoDB
const idValidation = [
  param('id')
    .isMongoId()
    .withMessage('ID de producto inválido')
];

// =============== RUTAS ===============

// Rutas públicas (sin autenticación)
router.get('/', productController.getAll);
router.get('/featured', productController.getFeatured);
router.get('/:id', idValidation, validate, productController.getById);

// Rutas protegidas (requieren autenticación)
router.post('/', auth, createProductValidation, validate, productController.create);
router.put('/:id', auth, idValidation, updateProductValidation, validate, productController.update);
router.delete('/:id', auth, idValidation, validate, productController.delete);

module.exports = router;
