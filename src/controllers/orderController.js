const orderService = require('../services/orderService');

class OrderController {
  async getAll(req, res, next) {
    try {
      const orders = await orderService.getAllOrders();
      res.json(orders);
    } catch (error) {
      next(error);
    }
  }

  async getMyOrders(req, res, next) {
    try {
      const orders = await orderService.getMyOrders(req.userId);
      res.json(orders);
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const { id } = req.params;
      const order = await orderService.getOrderById(id, req.userId);
      res.json(order);
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const order = await orderService.createOrder(req.userId, req.body);
      res.status(201).json(order);
    } catch (error) {
      next(error);
    }
  }

  async updateStatus(req, res, next) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const order = await orderService.updateOrderStatus(id, status);
      res.json(order);
    } catch (error) {
      next(error);
    }
  }

  async cancel(req, res, next) {
    try {
      const { id } = req.params;
      const order = await orderService.cancelOrder(id, req.userId);
      res.json(order);
    } catch (error) {
      next(error);
    }
  }

  async getMyStats(req, res, next) {
    try {
      const stats = await orderService.getUserStats(req.userId);
      res.json(stats);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new OrderController();
