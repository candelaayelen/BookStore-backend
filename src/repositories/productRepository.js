const Product = require('../models/Product');

class ProductRepository {
  // Obtener todos los productos con filtros y paginación
  async findAll(filters = {}, page = 1, limit = 12) {
    const query = {};
    
    // Filtro por categoría
    if (filters.category) {
      query.category = filters.category;
    }
    
    // Filtro por rango de precio
    if (filters.minPrice || filters.maxPrice) {
      query.price = {};
      if (filters.minPrice) query.price.$gte = parseFloat(filters.minPrice);
      if (filters.maxPrice) query.price.$lte = parseFloat(filters.maxPrice);
    }
    
    // Filtro por búsqueda de texto (título o autor)
    if (filters.search) {
      query.$or = [
        { title: { $regex: filters.search, $options: 'i' } },
        { author: { $regex: filters.search, $options: 'i' } }
      ];
    }
    
    // Filtro por destacados
    if (filters.featured !== undefined) {
      query.featured = filters.featured === 'true';
    }

    const skip = (page - 1) * limit;
    
    const [products, total] = await Promise.all([
      Product.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Product.countDocuments(query)
    ]);

    return {
      products,
      total,
      page: parseInt(page),
      totalPages: Math.ceil(total / limit)
    };
  }

  // Obtener producto por ID
  async findById(id) {
    return await Product.findById(id);
  }

  // Crear producto
  async create(productData) {
    const product = new Product(productData);
    return await product.save();
  }

  // Actualizar producto
  async update(id, productData) {
    return await Product.findByIdAndUpdate(
      id,
      productData,
      { new: true, runValidators: true }
    );
  }

  // Eliminar producto
  async delete(id) {
    return await Product.findByIdAndDelete(id);
  }

  // Obtener productos destacados
  async findFeatured(limit = 6) {
    return await Product.find({ featured: true })
      .sort({ createdAt: -1 })
      .limit(limit);
  }

  // Contar productos por categoría
  async countByCategory(category) {
    return await Product.countDocuments({ category });
  }
}

module.exports = new ProductRepository();
