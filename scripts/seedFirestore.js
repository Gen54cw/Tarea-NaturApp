const { initializeApp } = require('firebase/app');
const {
  collection,
  deleteDoc,
  doc,
  getDocs,
  getFirestore,
  setDoc,
} = require('firebase/firestore');

// Reemplaza estos datos con la configuración real de tu proyecto Firebase.
const firebaseConfig = {
  apiKey: "AIzaSyB2pM7s9WW8OtzU7VhQyvcGuDVGNvsNqXI",
  authDomain: "naturapp-e7ae7.firebaseapp.com",
  projectId: "naturapp-e7ae7",
  storageBucket: "naturapp-e7ae7.firebasestorage.app",
  messagingSenderId: "264757586497",
  appId: "1:264757586497:web:d3df869f51e1bb1d2c34c0",
  measurementId: "G-D9HHLHRQHV"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const categories = [
  { id: 'superfoods', name: 'Superfoods', icon: '🌱', description: 'Superalimentos andinos y amazónicos' },
  { id: 'aceites', name: 'Aceites', icon: '🫒', description: 'Aceites naturales prensados en frío' },
  { id: 'capsulas', name: 'Cápsulas', icon: '💊', description: 'Suplementos en cápsulas naturales' },
  { id: 'infusiones', name: 'Infusiones', icon: '🍵', description: 'Infusiones y tés naturales' },
  { id: 'miel', name: 'Miel', icon: '🍯', description: 'Mieles y derivados de abeja' },
];

const products = [
  { id: '1', name: 'Maca Negra en Polvo', description: 'Maca negra orgánica de Junín. Superalimento andino rico en aminoácidos, vitaminas y minerales.', price: 45.9, category: 'superfoods', categoryName: 'Superfoods', image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=300&h=300&fit=crop', stock: 25, isActive: true, rating: 4.8, tags: ['energía', 'andino'], benefits: ['Aumenta la energía', 'Mejora la resistencia', 'Rico en hierro', 'Fortalece el sistema inmune'] },
  { id: '2', name: 'Aceite de Sacha Inchi', description: 'Aceite extra virgen de Sacha Inchi prensado en frío. Rico en Omega 3, 6 y 9.', price: 38.5, category: 'aceites', categoryName: 'Aceites', image: 'https://images.unsplash.com/photo-1474979266404-7eaabdf50494?w=300&h=300&fit=crop', stock: 18, isActive: true, rating: 4.6, tags: ['omega', 'amazónico'], benefits: ['Rico en Omega 3', 'Antiinflamatorio natural', 'Mejora la piel', 'Salud cardiovascular'] },
  { id: '3', name: 'Cápsulas de Cúrcuma', description: 'Cápsulas de cúrcuma orgánica con pimienta negra para mejor absorción.', price: 32, category: 'capsulas', categoryName: 'Cápsulas', image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=300&h=300&fit=crop', stock: 40, isActive: true, rating: 4.5, tags: ['antiinflamatorio'], benefits: ['Antiinflamatorio', 'Antioxidante', 'Mejora la digestión', 'Salud articular'] },
  { id: '4', name: 'Infusión de Muña', description: 'Infusión de muña andina en bolsitas filtrantes. Planta medicinal tradicional de los Andes peruanos.', price: 12.9, category: 'infusiones', categoryName: 'Infusiones', image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=300&h=300&fit=crop', stock: 60, isActive: true, rating: 4.3, tags: ['digestivo', 'andino'], benefits: ['Digestivo natural', 'Alivia gases', 'Refrescante', 'Sin cafeína'] },
  { id: '5', name: 'Miel de Abeja Orgánica', description: 'Miel pura de abeja de los bosques de Oxapampa. Sin aditivos ni procesamiento industrial.', price: 28, category: 'miel', categoryName: 'Miel', image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=300&h=300&fit=crop', stock: 30, isActive: true, rating: 4.7, tags: ['natural', 'endulzante'], benefits: ['Energía natural', 'Antibacteriano', 'Alivia la garganta', 'Endulzante natural'] },
  { id: '6', name: 'Quinua Tricolor', description: 'Quinua tricolor orgánica: blanca, roja y negra. Grano andino con proteína completa.', price: 18.5, category: 'superfoods', categoryName: 'Superfoods', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop', stock: 35, isActive: true, rating: 4.4, tags: ['proteína', 'andino'], benefits: ['Proteína completa', 'Libre de gluten', 'Rico en fibra', 'Alto en hierro'] },
  { id: '7', name: 'Aceite de Coco Virgen', description: 'Aceite de coco extra virgen prensado en frío. Versátil para cocina, cuidado personal y salud.', price: 29.9, category: 'aceites', categoryName: 'Aceites', image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=300&h=300&fit=crop', stock: 22, isActive: true, rating: 4.5, tags: ['versátil', 'hidratante'], benefits: ['Energía rápida', 'Hidratante natural', 'Antimicrobiano', 'Versátil'] },
  { id: '8', name: 'Cápsulas de Uña de Gato', description: 'Cápsulas de uña de gato de la Amazonía. Propiedades inmunoestimulantes reconocidas.', price: 25, category: 'capsulas', categoryName: 'Cápsulas', image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=300&h=300&fit=crop', stock: 0, isActive: true, rating: 4.2, tags: ['defensas', 'amazónico'], benefits: ['Fortalece defensas', 'Antiinflamatorio', 'Antioxidante', 'Tradición amazónica'] },
  { id: '9', name: 'Infusión de Manzanilla y Anís', description: 'Mezcla relajante de manzanilla y anís en bolsitas filtrantes. Ideal para tomar antes de dormir.', price: 10.5, category: 'infusiones', categoryName: 'Infusiones', image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=300&h=300&fit=crop', stock: 45, isActive: true, rating: 4.6, tags: ['relajante', 'digestivo'], benefits: ['Relajante', 'Ayuda a dormir', 'Digestivo', 'Sin cafeína'] },
  { id: '10', name: 'Miel con Polen', description: 'Miel de abeja enriquecida con polen de flores silvestres. Doble beneficio nutricional en un solo producto.', price: 35, category: 'miel', categoryName: 'Miel', image: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=300&h=300&fit=crop', stock: 15, isActive: true, rating: 4.8, tags: ['nutritivo', 'energía'], benefits: ['Nutritivo', 'Energía sostenida', 'Vitaminas B', 'Antioxidante'] },
];

async function clearCollection(collectionName) {
  const snapshot = await getDocs(collection(db, collectionName));
  await Promise.all(snapshot.docs.map((d) => deleteDoc(doc(db, collectionName, d.id))));
  console.log(`Colección '${collectionName}' limpiada (${snapshot.size} documentos)`);
}

async function seedCategories() {
  console.log('\nSembrando categorías...');
  for (const category of categories) {
    await setDoc(doc(db, 'categories', category.id), category);
    console.log(`+ ${category.name}`);
  }
}

async function seedProducts() {
  console.log('\nSembrando productos...');
  for (const product of products) {
    await setDoc(doc(db, 'products', product.id), {
      ...product,
      createdAt: new Date().toISOString(),
    });
    console.log(`+ ${product.name}`);
  }
}

async function main() {
  console.log('=== NaturApp Firestore Seed ===');
  console.log('Proyecto:', firebaseConfig.projectId);

  try {
    await clearCollection('categories');
    await clearCollection('products');
    await seedCategories();
    await seedProducts();
    console.log('\nSeed completado exitosamente');
    console.log(`${categories.length} categorías`);
    console.log(`${products.length} productos`);
  } catch (error) {
    console.error('\nError:', error.message);
    if (error.message.includes('api-key-not-valid') || error.message.includes('configuration')) {
      console.log('\nDebes configurar las credenciales de Firebase en scripts/seedFirestore.js y src/services/firebaseConfig.js');
    }
  }
  process.exit(0);
}

main();
