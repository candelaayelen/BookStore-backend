const categoryRepository = require('../repositories/categoryRepository');

class CategoryService {
  // Genera un slug a partir del nombre
  generateSlug(name) {
    return name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // Remover acentos
      .replace(/[^a-z0-9]+/g, '-')      // Reemplazar espacios y caracteres especiales
      .replace(/(^-|-$)/g, '');          // Remover guiones al inicio y final
  }

  async getAllCategories() {
    return await categoryRepository.findAll();
  }

  async getCategoryById(id) {
    const category = await categoryRepository.findById(id);
    if (!category) {
      const error = new Error('Categoría no encontrada');
      error.statusCode = 404;
      throw error;
    }
    return category;
  }

  async getCategoryBySlug(slug) {
    const category = await categoryRepository.findBySlug(slug);
    if (!category) {
      const error = new Error('Categoría no encontrada');
      error.statusCode = 404;
      throw error;
    }
    return category;
  }

  async createCategory(categoryData) {
    // Generar slug automáticamente si no se proporciona
    const slug = categoryData.slug || this.generateSlug(categoryData.name);

    // Verificar si el slug ya existe
    const existingSlug = await categoryRepository.existsBySlug(slug);
    if (existingSlug) {
      const error = new Error('Ya existe una categoría con ese nombre');
      error.statusCode = 400;
      throw error;
    }

    return await categoryRepository.create({
      ...categoryData,
      slug
    });
  }

  async updateCategory(id, categoryData) {
    // Verificar que la categoría existe
    const existingCategory = await categoryRepository.findById(id);
    if (!existingCategory) {
      const error = new Error('Categoría no encontrada');
      error.statusCode = 404;
      throw error;
    }

    // Si se actualiza el nombre, regenerar el slug
    if (categoryData.name && categoryData.name !== existingCategory.name) {
      categoryData.slug = this.generateSlug(categoryData.name);

      // Verificar que el nuevo slug no exista
      const existingSlug = await categoryRepository.existsBySlug(categoryData.slug, id);
      if (existingSlug) {
        const error = new Error('Ya existe una categoría con ese nombre');
        error.statusCode = 400;
        throw error;
      }
    }

    return await categoryRepository.update(id, categoryData);
  }

  async deleteCategory(id) {
    const category = await categoryRepository.findById(id);
    if (!category) {
      const error = new Error('Categoría no encontrada');
      error.statusCode = 404;
      throw error;
    }

    await categoryRepository.delete(id);
    return { message: 'Categoría eliminada exitosamente' };
  }
}

module.exports = new CategoryService();
