const Category = require('../models/Category');
const Product = require('../models/Product');

class CategoryRepository {
  async findAll() {
    const categories = await Category.find().sort({ name: 1 });
    
    // Agregar conteo de productos por categoría
    const categoriesWithCount = await Promise.all(
      categories.map(async (category) => {
        const productCount = await Product.countDocuments({ category: category.slug });
        return {
          ...category.toObject(),
          productCount
        };
      })
    );
    
    return categoriesWithCount;
  }

  async findById(id) {
    return await Category.findById(id);
  }

  async findBySlug(slug) {
    return await Category.findOne({ slug });
  }

  async create(categoryData) {
    const category = new Category(categoryData);
    return await category.save();
  }

  async update(id, categoryData) {
    return await Category.findByIdAndUpdate(
      id,
      categoryData,
      { new: true, runValidators: true }
    );
  }

  async delete(id) {
    return await Category.findByIdAndDelete(id);
  }

  async existsBySlug(slug, excludeId = null) {
    const query = { slug };
    if (excludeId) {
      query._id = { $ne: excludeId };
    }
    return await Category.exists(query);
  }
}

module.exports = new CategoryRepository();
