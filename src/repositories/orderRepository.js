const Order = require('../models/Order');

class OrderRepository {
  async findAll() {
    return await Order.find()
      .populate('userId', 'name email')
      .populate('items.product', 'title author price coverImage downloadUrl')
      .sort({ createdAt: -1 });
  }

  async findById(id) {
    return await Order.findById(id)
      .populate('userId', 'name email')
      .populate('items.product', 'title author price coverImage downloadUrl');
  }

  async findByUserId(userId) {
    return await Order.find({ userId })
      .populate('items.product', 'title author price coverImage downloadUrl')
      .sort({ createdAt: -1 });
  }

  async create(orderData) {
    const order = new Order(orderData);
    const savedOrder = await order.save();
    
    // Devolver con productos poblados
    return await Order.findById(savedOrder._id)
      .populate('items.product', 'title author price coverImage downloadUrl');
  }

  async updateStatus(id, status) {
    return await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).populate('items.product', 'title author price coverImage downloadUrl');
  }

  async delete(id) {
    return await Order.findByIdAndDelete(id);
  }

  async countByUser(userId) {
    return await Order.countDocuments({ userId });
  }

  async getTotalSpentByUser(userId) {
    const result = await Order.aggregate([
      { $match: { userId: userId, status: 'completed' } },
      { $group: { _id: null, total: { $sum: '$totalPrice' } } }
    ]);
    return result.length > 0 ? result[0].total : 0;
  }
}

module.exports = new OrderRepository();
