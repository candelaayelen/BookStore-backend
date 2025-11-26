const productService = require('../services/productService');

class ProductController {
  // GET /products
  async getAll(req, res, next) {
    try {
      const { category, minPrice, maxPrice, search, featured, page = 1, limit = 12 } = req.query;
      
      const filters = { category, minPrice, maxPrice, search, featured };
      const result = await productService.getAllProducts(filters, page, limit);
      
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  // GET /products/featured
  async getFeatured(req, res, next) {
    try {
      const { limit = 6 } = req.query;
      const products = await productService.getFeaturedProducts(parseInt(limit));
      res.json(products);
    } catch (error) {
      next(error);
    }
  }

  // GET /products/:id
  async getById(req, res, next) {
    try {
      const { id } = req.params;
      const product = await productService.getProductById(id);
      res.json(product);
    } catch (error) {
      next(error);
    }
  }

  // POST /products (protegida)
  async create(req, res, next) {
    try {
      const productData = req.body;
      const product = await productService.createProduct(productData);
      res.status(201).json(product);
    } catch (error) {
      next(error);
    }
  }

  // PUT /products/:id (protegida)
  async update(req, res, next) {
    try {
      const { id } = req.params;
      const productData = req.body;
      const product = await productService.updateProduct(id, productData);
      res.json(product);
    } catch (error) {
      next(error);
    }
  }

  // DELETE /products/:id (protegida)
  async delete(req, res, next) {
    try {
      const { id } = req.params;
      const result = await productService.deleteProduct(id);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ProductController();
