const express = require('express');
const router = express.Router();
const { body, param } = require('express-validator');
const orderController = require('../controllers/orderController');
const auth = require('../middlewares/auth');
const validate = require('../middlewares/validate');

// Validaciones
const createOrderValidation = [
  body('items')
    .isArray({ min: 1 }).withMessage('El pedido debe contener al menos un producto'),
  body('items.*.productId')
    .notEmpty().withMessage('El ID del producto es requerido')
    .isMongoId().withMessage('ID de producto inválido'),
  body('items.*.quantity')
    .isInt({ min: 1 }).withMessage('La cantidad debe ser al menos 1'),
  validate
];

const updateStatusValidation = [
  param('id').isMongoId().withMessage('ID de pedido inválido'),
  body('status')
    .isIn(['pending', 'completed', 'cancelled']).withMessage('Estado inválido'),
  validate
];

const idValidation = [
  param('id').isMongoId().withMessage('ID de pedido inválido'),
  validate
];

// TODAS las rutas de orders requieren autenticación
router.use(auth);

// Rutas del usuario
router.get('/my-orders', orderController.getMyOrders);
router.get('/my-stats', orderController.getMyStats);
router.post('/', createOrderValidation, orderController.create);
router.patch('/:id/cancel', idValidation, orderController.cancel);

// Rutas para ver pedidos específicos
router.get('/:id', idValidation, orderController.getById);

// Rutas de administración (podrían requerir rol de admin en el futuro)
router.get('/', orderController.getAll);
router.patch('/:id/status', updateStatusValidation, orderController.updateStatus);

module.exports = router;
