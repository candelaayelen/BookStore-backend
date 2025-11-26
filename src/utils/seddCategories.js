require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('../models/Category');

const categories = [
  {
    name: 'Libros',
    slug: 'libro',
    description: 'Novelas, ensayos, biografías y mucho más'
  },
  {
    name: 'Mangas',
    slug: 'manga',
    description: 'Las mejores historias japonesas'
  },
  {
    name: 'Comics',
    slug: 'comic',
    description: 'Superhéroes, aventuras y fantasía'
  }
];

const seedCategories = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Conectado a MongoDB');

    await Category.deleteMany({});
    console.log('🗑️  Categorías anteriores eliminadas');

    const insertedCategories = await Category.insertMany(categories);
    console.log(`✅ ${insertedCategories.length} categorías insertadas:`);
    insertedCategories.forEach(cat => {
      console.log(`   - ${cat.name} (${cat.slug})`);
    });

    await mongoose.connection.close();
    console.log('👋 Conexión cerrada');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

seedCategories();
