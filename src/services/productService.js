const productRepository = require('../repositories/productRepository');

class ProductService {
  // Obtener todos los productos con filtros
  async getAllProducts(filters, page, limit) {
    return await productRepository.findAll(filters, page, limit);
  }

  // Obtener un producto por ID
  async getProductById(id) {
    const product = await productRepository.findById(id);
    
    if (!product) {
      const error = new Error('Producto no encontrado');
      error.statusCode = 404;
      throw error;
    }
    
    return product;
  }

  // Crear un nuevo producto
  async createProduct(productData) {
    // Validación de negocio: precio debe ser mayor a 0
    if (productData.price <= 0) {
      const error = new Error('El precio debe ser mayor a 0');
      error.statusCode = 400;
      throw error;
    }

    return await productRepository.create(productData);
  }

  // Actualizar un producto existente
  async updateProduct(id, productData) {
    // Verificar que el producto existe
    const existingProduct = await productRepository.findById(id);
    
    if (!existingProduct) {
      const error = new Error('Producto no encontrado');
      error.statusCode = 404;
      throw error;
    }

    // Validación de negocio: si se actualiza el precio
    if (productData.price !== undefined && productData.price <= 0) {
      const error = new Error('El precio debe ser mayor a 0');
      error.statusCode = 400;
      throw error;
    }

    return await productRepository.update(id, productData);
  }

  // Eliminar un producto
  async deleteProduct(id) {
    const product = await productRepository.findById(id);
    
    if (!product) {
      const error = new Error('Producto no encontrado');
      error.statusCode = 404;
      throw error;
    }

    await productRepository.delete(id);
    return { message: 'Producto eliminado exitosamente' };
  }

  // Obtener productos destacados
  async getFeaturedProducts(limit) {
    return await productRepository.findFeatured(limit);
  }
}

module.exports = new ProductService();
