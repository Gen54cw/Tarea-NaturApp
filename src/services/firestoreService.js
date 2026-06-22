import { db, firebaseConfig } from './firebaseConfig';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';

export const LOCAL_CATEGORIES = [
  { id: 'superfoods', name: 'Superfoods', icon: '🌱', description: 'Superalimentos andinos y amazónicos' },
  { id: 'aceites', name: 'Aceites', icon: '🫒', description: 'Aceites naturales prensados en frío' },
  { id: 'capsulas', name: 'Cápsulas', icon: '💊', description: 'Suplementos en cápsulas naturales' },
  { id: 'infusiones', name: 'Infusiones', icon: '🍵', description: 'Infusiones y tés naturales' },
  { id: 'miel', name: 'Miel', icon: '🍯', description: 'Mieles y derivados de abeja' },
];

export const LOCAL_PRODUCTS = [
  {
    id: '1',
    name: 'Maca Negra en Polvo',
    description: 'Maca negra orgánica de Junín. Superalimento andino rico en aminoácidos, vitaminas y minerales.',
    price: 45.9,
    category: 'superfoods',
    categoryName: 'Superfoods',
    image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=300&h=300&fit=crop',
    stock: 25,
    isActive: true,
    rating: 4.8,
    tags: ['energía', 'andino'],
    benefits: ['Aumenta la energía', 'Mejora la resistencia', 'Rico en hierro', 'Fortalece el sistema inmune'],
  },
  {
    id: '2',
    name: 'Aceite de Sacha Inchi',
    description: 'Aceite extra virgen de Sacha Inchi prensado en frío. Rico en Omega 3, 6 y 9.',
    price: 38.5,
    category: 'aceites',
    categoryName: 'Aceites',
    image: 'https://images.unsplash.com/photo-1474979266404-7eaabdf50494?w=300&h=300&fit=crop',
    stock: 18,
    isActive: true,
    rating: 4.6,
    tags: ['omega', 'amazónico'],
    benefits: ['Rico en Omega 3', 'Antiinflamatorio natural', 'Mejora la piel', 'Salud cardiovascular'],
  },
  {
    id: '3',
    name: 'Cápsulas de Cúrcuma',
    description: 'Cápsulas de cúrcuma orgánica con pimienta negra para mejor absorción.',
    price: 32,
    category: 'capsulas',
    categoryName: 'Cápsulas',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=300&h=300&fit=crop',
    stock: 40,
    isActive: true,
    rating: 4.5,
    tags: ['antiinflamatorio'],
    benefits: ['Antiinflamatorio', 'Antioxidante', 'Mejora la digestión', 'Salud articular'],
  },
  {
    id: '4',
    name: 'Infusión de Muña',
    description: 'Infusión de muña andina en bolsitas filtrantes. Planta medicinal tradicional de los Andes peruanos.',
    price: 12.9,
    category: 'infusiones',
    categoryName: 'Infusiones',
    image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=300&h=300&fit=crop',
    stock: 60,
    isActive: true,
    rating: 4.3,
    tags: ['digestivo', 'andino'],
    benefits: ['Digestivo natural', 'Alivia gases', 'Refrescante', 'Sin cafeína'],
  },
  {
    id: '5',
    name: 'Miel de Abeja Orgánica',
    description: 'Miel pura de abeja de los bosques de Oxapampa. Sin aditivos ni procesamiento industrial.',
    price: 28,
    category: 'miel',
    categoryName: 'Miel',
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=300&h=300&fit=crop',
    stock: 30,
    isActive: true,
    rating: 4.7,
    tags: ['natural', 'endulzante'],
    benefits: ['Energía natural', 'Antibacteriano', 'Alivia la garganta', 'Endulzante natural'],
  },
  {
    id: '6',
    name: 'Quinua Tricolor',
    description: 'Quinua tricolor orgánica: blanca, roja y negra. Grano andino con proteína completa.',
    price: 18.5,
    category: 'superfoods',
    categoryName: 'Superfoods',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop',
    stock: 35,
    isActive: true,
    rating: 4.4,
    tags: ['proteína', 'andino'],
    benefits: ['Proteína completa', 'Libre de gluten', 'Rico en fibra', 'Alto en hierro'],
  },
  {
    id: '7',
    name: 'Aceite de Coco Virgen',
    description: 'Aceite de coco extra virgen prensado en frío. Versátil para cocina, cuidado personal y salud.',
    price: 29.9,
    category: 'aceites',
    categoryName: 'Aceites',
    image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=300&h=300&fit=crop',
    stock: 22,
    isActive: true,
    rating: 4.5,
    tags: ['versátil', 'hidratante'],
    benefits: ['Energía rápida', 'Hidratante natural', 'Antimicrobiano', 'Versátil'],
  },
  {
    id: '8',
    name: 'Cápsulas de Uña de Gato',
    description: 'Cápsulas de uña de gato de la Amazonía. Propiedades inmunoestimulantes reconocidas.',
    price: 25,
    category: 'capsulas',
    categoryName: 'Cápsulas',
    image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=300&h=300&fit=crop',
    stock: 0,
    isActive: true,
    rating: 4.2,
    tags: ['defensas', 'amazónico'],
    benefits: ['Fortalece defensas', 'Antiinflamatorio', 'Antioxidante', 'Tradición amazónica'],
  },
  {
    id: '9',
    name: 'Infusión de Manzanilla y Anís',
    description: 'Mezcla relajante de manzanilla y anís en bolsitas filtrantes. Ideal para tomar antes de dormir.',
    price: 10.5,
    category: 'infusiones',
    categoryName: 'Infusiones',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=300&h=300&fit=crop',
    stock: 45,
    isActive: true,
    rating: 4.6,
    tags: ['relajante', 'digestivo'],
    benefits: ['Relajante', 'Ayuda a dormir', 'Digestivo', 'Sin cafeína'],
  },
  {
    id: '10',
    name: 'Miel con Polen',
    description: 'Miel de abeja enriquecida con polen de flores silvestres. Doble beneficio nutricional en un solo producto.',
    price: 35,
    category: 'miel',
    categoryName: 'Miel',
    image: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=300&h=300&fit=crop',
    stock: 15,
    isActive: true,
    rating: 4.8,
    tags: ['nutritivo', 'energía'],
    benefits: ['Nutritivo', 'Energía sostenida', 'Vitaminas B', 'Antioxidante'],
  },
];

const localOrders = [];
let localCartByUser = {};


function isFirebaseConfigured() {
  return Boolean(
    firebaseConfig?.apiKey &&
    !firebaseConfig.apiKey.includes('TU_API_KEY') &&
    firebaseConfig?.projectId &&
    !firebaseConfig.projectId.includes('tu-proyecto')
  );
}

function getLocalCart(userId) {
  if (!localCartByUser[userId]) localCartByUser[userId] = { items: [] };
  return localCartByUser[userId];
}

export const ProductService = {
  getAll: async (categoryFilter = null) => {
    if (!isFirebaseConfigured()) {
      let data = LOCAL_PRODUCTS;
      if (categoryFilter) data = data.filter((p) => p.category === categoryFilter);
      return data;
    }
    try {
      let q;
      if (categoryFilter) {
        q = query(
          collection(db, 'products'),
          where('isActive', '==', true),
          where('category', '==', categoryFilter),
          orderBy('name')
        );
      } else {
        q = query(collection(db, 'products'), where('isActive', '==', true), orderBy('name'));
      }

      const snapshot = await getDocs(q);
      return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch (err) {
      console.log('ProductService.getAll fallback:', err.message);
      let data = LOCAL_PRODUCTS;
      if (categoryFilter) data = data.filter((p) => p.category === categoryFilter);
      return data;
    }
  },

  getById: async (id) => {
    if (!isFirebaseConfigured()) {
      const product = LOCAL_PRODUCTS.find((p) => String(p.id) === String(id));
      if (product) return product;
      throw new Error('Producto no encontrado');
    }
    try {
      const docRef = doc(db, 'products', id);
      const docSnap = await getDoc(docRef);
      if (!docSnap.exists()) throw new Error('Producto no encontrado');
      return { id: docSnap.id, ...docSnap.data() };
    } catch (err) {
      const product = LOCAL_PRODUCTS.find((p) => String(p.id) === String(id));
      if (product) return product;
      throw new Error('Producto no encontrado');
    }
  },

  search: async (term) => {
    const qText = String(term || '').trim().toLowerCase();
    if (!qText) return ProductService.getAll();

    const all = await ProductService.getAll();
    return all.filter((p) =>
      String(p.name || '').toLowerCase().includes(qText) ||
      String(p.description || '').toLowerCase().includes(qText) ||
      (p.tags || []).some((t) => String(t).toLowerCase().includes(qText))
    );
  },

  create: async (productData) => {
    const docRef = await addDoc(collection(db, 'products'), {
      ...productData,
      isActive: true,
      createdAt: serverTimestamp(),
    });
    return { id: docRef.id, ...productData, isActive: true };
  },

  update: async (id, data) => {
    const docRef = doc(db, 'products', id);
    await updateDoc(docRef, { ...data, updatedAt: serverTimestamp() });
    return { id, ...data };
  },

  delete: async (id) => {
    const docRef = doc(db, 'products', id);
    await updateDoc(docRef, { isActive: false, updatedAt: serverTimestamp() });
  },
};

export const CategoryService = {
  getAll: async () => {
    if (!isFirebaseConfigured()) return LOCAL_CATEGORIES;
    try {
      const q = query(collection(db, 'categories'), orderBy('name'));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      return data.length ? data : LOCAL_CATEGORIES;
    } catch (err) {
      console.log('CategoryService.getAll fallback:', err.message);
      return LOCAL_CATEGORIES;
    }
  },
};

export const OrderService = {
  create: async (userId, orderData) => {
    if (!isFirebaseConfigured()) {
      const order = {
        id: String(Date.now()),
        userId,
        items: orderData.items || [],
        total: orderData.total || 0,
        shippingAddress: orderData.shippingAddress || orderData.address || '',
        notes: orderData.notes || '',
        paymentMethod: orderData.paymentMethod || 'cash',
        status: 'pending',
        createdAt: new Date().toISOString(),
      };
      localOrders.unshift(order);
      return order;
    }
    try {
      const payload = {
        userId,
        items: orderData.items || [],
        total: orderData.total || 0,
        shippingAddress: orderData.shippingAddress || orderData.address || '',
        notes: orderData.notes || '',
        paymentMethod: orderData.paymentMethod || 'cash',
        status: 'pending',
        createdAt: serverTimestamp(),
      };

      const docRef = await addDoc(collection(db, 'orders'), payload);
      return { ...payload, id: docRef.id, createdAt: new Date().toISOString() };
    } catch (err) {
      const order = {
        id: String(Date.now()),
        userId,
        items: orderData.items || [],
        total: orderData.total || 0,
        shippingAddress: orderData.shippingAddress || orderData.address || '',
        notes: orderData.notes || '',
        paymentMethod: orderData.paymentMethod || 'cash',
        status: 'pending',
        createdAt: new Date().toISOString(),
      };
      localOrders.unshift(order);
      return order;
    }
  },

  getByUser: async (userId) => {
    if (!isFirebaseConfigured()) return localOrders.filter((o) => o.userId === userId);
    try {
      const q = query(collection(db, 'orders'), where('userId', '==', userId), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          ...data,
          createdAt: data.createdAt?.toDate?.()?.toISOString?.() || data.createdAt,
        };
      });
    } catch (err) {
      return localOrders.filter((o) => o.userId === userId);
    }
  },

  cancel: async (orderId) => {
    if (!isFirebaseConfigured()) {
      const order = localOrders.find((o) => o.id === orderId);
      if (order) order.status = 'cancelled';
      return order || { id: orderId, status: 'cancelled' };
    }
    try {
      const docRef = doc(db, 'orders', orderId);
      await updateDoc(docRef, { status: 'cancelled', updatedAt: serverTimestamp() });
      return { id: orderId, status: 'cancelled' };
    } catch (err) {
      const order = localOrders.find((o) => o.id === orderId);
      if (order) order.status = 'cancelled';
      return order || { id: orderId, status: 'cancelled' };
    }
  },
};

export const CartService = {
  get: async (userId) => {
    if (!isFirebaseConfigured()) {
      const cart = getLocalCart(userId);
      const total = cart.items.reduce((s, i) => s + (i.price || 0) * (i.quantity || 0), 0);
      return { items: cart.items, total, count: cart.items.length };
    }
    try {
      const q = query(collection(db, 'users', userId, 'cart'));
      const snapshot = await getDocs(q);
      const items = snapshot.docs.map((d) => {
        const data = d.data();
        return {
          id: data.productId,
          productId: data.productId,
          docId: d.id,
          ...data,
        };
      });
      const total = items.reduce((sum, i) => sum + (i.price || 0) * (i.quantity || 0), 0);
      return { items, total, count: items.length };
    } catch (err) {
      const cart = getLocalCart(userId);
      const total = cart.items.reduce((s, i) => s + (i.price || 0) * (i.quantity || 0), 0);
      return { items: cart.items, total, count: cart.items.length };
    }
  },

  addItem: async (userId, item) => {
    const productId = String(item.productId || item.id);
    if (!isFirebaseConfigured()) {
      const cart = getLocalCart(userId);
      const existing = cart.items.find((i) => String(i.productId) === productId);
      if (existing) {
        existing.quantity += item.quantity || 1;
      } else {
        cart.items.push({
          id: productId,
          productId,
          name: item.name,
          price: item.price || 0,
          image: item.image || '',
          quantity: item.quantity || 1,
        });
      }
      return;
    }
    try {
      const q = query(collection(db, 'users', userId, 'cart'), where('productId', '==', productId));
      const snapshot = await getDocs(q);

      if (!snapshot.empty) {
        const existingDoc = snapshot.docs[0];
        const existingData = existingDoc.data();
        await updateDoc(doc(db, 'users', userId, 'cart', existingDoc.id), {
          quantity: (existingData.quantity || 0) + (item.quantity || 1),
        });
      } else {
        await addDoc(collection(db, 'users', userId, 'cart'), {
          productId,
          name: item.name,
          price: item.price || 0,
          image: item.image || '',
          quantity: item.quantity || 1,
        });
      }
    } catch (err) {
      const cart = getLocalCart(userId);
      const existing = cart.items.find((i) => String(i.productId) === productId);
      if (existing) {
        existing.quantity += item.quantity || 1;
      } else {
        cart.items.push({
          id: productId,
          productId,
          name: item.name,
          price: item.price || 0,
          image: item.image || '',
          quantity: item.quantity || 1,
        });
      }
    }
  },

  updateQuantity: async (userId, productId, quantity) => {
    const normalizedProductId = String(productId);
    if (!isFirebaseConfigured()) {
      const cart = getLocalCart(userId);
      const item = cart.items.find((i) => String(i.productId) === normalizedProductId);
      if (item) {
        item.quantity = quantity;
        if (quantity <= 0) cart.items = cart.items.filter((i) => String(i.productId) !== normalizedProductId);
        localCartByUser[userId] = cart;
      }
      return;
    }
    try {
      const q = query(collection(db, 'users', userId, 'cart'), where('productId', '==', normalizedProductId));
      const snapshot = await getDocs(q);
      if (!snapshot.empty) {
        const cartDoc = snapshot.docs[0];
        if (quantity <= 0) {
          await deleteDoc(doc(db, 'users', userId, 'cart', cartDoc.id));
        } else {
          await updateDoc(doc(db, 'users', userId, 'cart', cartDoc.id), { quantity });
        }
      }
    } catch (err) {
      const cart = getLocalCart(userId);
      const item = cart.items.find((i) => String(i.productId) === normalizedProductId);
      if (item) {
        item.quantity = quantity;
        if (quantity <= 0) cart.items = cart.items.filter((i) => String(i.productId) !== normalizedProductId);
        localCartByUser[userId] = cart;
      }
    }
  },

  removeItem: async (userId, productId) => {
    const normalizedProductId = String(productId);
    if (!isFirebaseConfigured()) {
      const cart = getLocalCart(userId);
      cart.items = cart.items.filter((i) => String(i.productId) !== normalizedProductId);
      localCartByUser[userId] = cart;
      return;
    }
    try {
      const q = query(collection(db, 'users', userId, 'cart'), where('productId', '==', normalizedProductId));
      const snapshot = await getDocs(q);
      if (!snapshot.empty) {
        await deleteDoc(doc(db, 'users', userId, 'cart', snapshot.docs[0].id));
      }
    } catch (err) {
      const cart = getLocalCart(userId);
      cart.items = cart.items.filter((i) => String(i.productId) !== normalizedProductId);
      localCartByUser[userId] = cart;
    }
  },

  clear: async (userId) => {
    if (!isFirebaseConfigured()) {
      localCartByUser[userId] = { items: [] };
      return;
    }
    try {
      const q = query(collection(db, 'users', userId, 'cart'));
      const snapshot = await getDocs(q);
      const deletePromises = snapshot.docs.map((d) => deleteDoc(doc(db, 'users', userId, 'cart', d.id)));
      await Promise.all(deletePromises);
    } catch (err) {
      localCartByUser[userId] = { items: [] };
    }
  },
};
