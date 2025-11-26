const orderRepository = require('../repositories/orderRepository');
const productRepository = require('../repositories/productRepository');
const mongoose = require('mongoose');

class OrderService {
  async getAllOrders() {
    return await orderRepository.findAll();
  }

  async getOrderById(id, userId = null) {
    const order = await orderRepository.findById(id);
    
    if (!order) {
      const error = new Error('Pedido no encontrado');
      error.statusCode = 404;
      throw error;
    }

    // Si se proporciona userId, verificar que el pedido pertenece al usuario
    if (userId && order.userId._id.toString() !== userId) {
      const error = new Error('No tienes permiso para ver este pedido');
      error.statusCode = 403;
      throw error;
    }

    return order;
  }

  async getMyOrders(userId) {
    return await orderRepository.findByUserId(new mongoose.Types.ObjectId(userId));
  }

  async createOrder(userId, orderData) {
    const { items } = orderData;

    if (!items || items.length === 0) {
      const error = new Error('El pedido debe contener al menos un producto');
      error.statusCode = 400;
      throw error;
    }

    // Validar que todos los productos existen y calcular precio total
    let calculatedTotal = 0;
    const validatedItems = [];

    for (const item of items) {
      const product = await productRepository.findById(item.productId);
      
      if (!product) {
        const error = new Error(`Producto con ID ${item.productId} no encontrado`);
        error.statusCode = 404;
        throw error;
      }

      if (item.quantity < 1) {
        const error = new Error('La cantidad debe ser al menos 1');
        error.statusCode = 400;
        throw error;
      }

      calculatedTotal += product.price * item.quantity;
      validatedItems.push({
        product: product._id,
        quantity: item.quantity
      });
    }

    // Crear el pedido
    const order = await orderRepository.create({
      userId: new mongoose.Types.ObjectId(userId),
      items: validatedItems,
      totalPrice: Math.round(calculatedTotal * 100) / 100, // Redondear a 2 decimales
      status: 'completed'
    });

    return order;
  }

  async updateOrderStatus(id, status, userId = null) {
    const order = await orderRepository.findById(id);
    
    if (!order) {
      const error = new Error('Pedido no encontrado');
      error.statusCode = 404;
      throw error;
    }

    const validStatuses = ['pending', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      const error = new Error('Estado de pedido inválido');
      error.statusCode = 400;
      throw error;
    }

    return await orderRepository.updateStatus(id, status);
  }

  async cancelOrder(id, userId) {
    const order = await orderRepository.findById(id);
    
    if (!order) {
      const error = new Error('Pedido no encontrado');
      error.statusCode = 404;
      throw error;
    }

    // Verificar que el pedido pertenece al usuario
    if (order.userId._id.toString() !== userId) {
      const error = new Error('No tienes permiso para cancelar este pedido');
      error.statusCode = 403;
      throw error;
    }

    if (order.status === 'cancelled') {
      const error = new Error('El pedido ya está cancelado');
      error.statusCode = 400;
      throw error;
    }

    return await orderRepository.updateStatus(id, 'cancelled');
  }

  async getUserStats(userId) {
    const orderCount = await orderRepository.countByUser(new mongoose.Types.ObjectId(userId));
    const totalSpent = await orderRepository.getTotalSpentByUser(new mongoose.Types.ObjectId(userId));
    
    return {
      orderCount,
      totalSpent: Math.round(totalSpent * 100) / 100
    };
  }
}

module.exports = new OrderService();
