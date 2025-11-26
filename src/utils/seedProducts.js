require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');

const products = [
  {
    title: 'El Señor de los Anillos',
    author: 'J.R.R. Tolkien',
    category: 'libro',
    price: 24.99,
    description: 'Una épica aventura de fantasía en la Tierra Media. Sigue a Frodo y la Comunidad del Anillo en su peligrosa misión para destruir el Anillo Único.',
    coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
    featured: true,
    badge: 'bestseller',
    downloadUrl: 'https://example.com/downloads/lotr.pdf'
  },
  {
    title: 'One Piece Vol. 1',
    author: 'Eiichiro Oda',
    category: 'manga',
    price: 9.99,
    description: 'El inicio de la aventura de Luffy, un joven pirata que sueña con convertirse en el Rey de los Piratas.',
    coverImage: 'https://images.unsplash.com/photo-1612178537253-bccd437b730e?w=400',
    featured: true,
    badge: 'bestseller',
    downloadUrl: 'https://example.com/downloads/onepiece1.pdf'
  },
  {
    title: 'Batman: The Killing Joke',
    author: 'Alan Moore',
    category: 'comic',
    price: 14.99,
    description: 'Una de las historias más icónicas del Caballero Oscuro, explorando la relación entre Batman y el Joker.',
    coverImage: 'https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=400',
    featured: true,
    badge: 'new',
    downloadUrl: 'https://example.com/downloads/killingjoke.pdf'
  },
  {
    title: '1984',
    author: 'George Orwell',
    category: 'libro',
    price: 19.99,
    description: 'Una distopía clásica sobre el totalitarismo y la vigilancia en un futuro sombrío.',
    coverImage: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400',
    featured: false,
    downloadUrl: 'https://example.com/downloads/1984.pdf'
  },
  {
    title: 'Attack on Titan Vol. 1',
    author: 'Hajime Isayama',
    category: 'manga',
    price: 10.99,
    description: 'La humanidad vive protegida por enormes murallas ante la amenaza de los titanes.',
    coverImage: 'https://images.unsplash.com/photo-1612178537253-bccd437b730e?w=400',
    featured: false,
    badge: 'new',
    downloadUrl: 'https://example.com/downloads/aot1.pdf'
  },
  {
    title: 'Spider-Man: Blue',
    author: 'Jeph Loeb',
    category: 'comic',
    price: 16.99,
    description: 'Una conmovedora historia que explora el romance entre Peter Parker y Gwen Stacy.',
    coverImage: 'https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=400',
    featured: false,
    downloadUrl: 'https://example.com/downloads/spidermanblue.pdf'
  },
  {
    title: 'Cien Años de Soledad',
    author: 'Gabriel García Márquez',
    category: 'libro',
    price: 22.99,
    description: 'Una obra maestra del realismo mágico que narra la historia de la familia Buendía.',
    coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
    featured: false,
    downloadUrl: 'https://example.com/downloads/100soledad.pdf'
  },
  {
    title: 'Death Note Vol. 1',
    author: 'Tsugumi Ohba',
    category: 'manga',
    price: 9.99,
    description: 'Un estudiante encuentra un cuaderno sobrenatural que puede matar a cualquier persona cuyo nombre sea escrito en él.',
    coverImage: 'https://images.unsplash.com/photo-1612178537253-bccd437b730e?w=400',
    featured: false,
    badge: 'bestseller',
    downloadUrl: 'https://example.com/downloads/deathnote1.pdf'
  },
  {
    title: 'Watchmen',
    author: 'Alan Moore',
    category: 'comic',
    price: 24.99,
    description: 'Una deconstrucción revolucionaria del género de superhéroes ambientada en una realidad alternativa.',
    coverImage: 'https://images.unsplash.com/photo-1531259683007-016a7b628fc3?w=400',
    featured: true,
    downloadUrl: 'https://example.com/downloads/watchmen.pdf'
  },
  {
    title: 'Don Quijote de la Mancha',
    author: 'Miguel de Cervantes',
    category: 'libro',
    price: 18.99,
    description: 'Las aventuras del ingenioso hidalgo Don Quijote y su fiel escudero Sancho Panza.',
    coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
    featured: false,
    downloadUrl: 'https://example.com/downloads/quijote.pdf'
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Conectado a MongoDB');

    // Eliminar productos existentes
    await Product.deleteMany({});
    console.log('🗑️  Productos anteriores eliminados');

    // Insertar nuevos productos
    await Product.insertMany(products);
    console.log('✅ Productos insertados exitosamente');

    console.log(`📦 Total: ${products.length} productos creados`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

seedDatabase();
