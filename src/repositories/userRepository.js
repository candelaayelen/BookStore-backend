const User = require('../models/User');

class UserRepository {
  async findByEmail(email) {
    return await User.findOne({ email });
  }

  async findById(id) {
    return await User.findById(id).select('-password');
  }

  async create(userData) {
    const user = new User(userData);
    return await user.save();
  }

  async findByVerificationToken(token) {
    return await User.findOne({
      verificationToken: token,
      verificationExpires: { $gt: Date.now() }
    });
  }

  async updateVerificationStatus(userId) {
    return await User.findByIdAndUpdate(
      userId,
      {
        isVerified: true,
        verificationToken: undefined,
        verificationExpires: undefined
      },
      { new: true }
    );
  }
}

module.exports = new UserRepository();