import { useCallback, useEffect, useState } from 'react';
import { CartService } from '../services/firestoreService';

export function useCart(userId) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const total = items.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 0), 0);
  const itemCount = items.reduce((sum, item) => sum + (item.quantity || 0), 0);

  const loadCart = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const data = await CartService.get(userId);
      setItems(data.items || []);
    } catch (err) {
      console.error('Error cargando carrito:', err);
      setError('No se pudo cargar el carrito');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  const addItem = useCallback(async (product) => {
    if (!userId || !product) return;
    try {
      const productId = String(product.productId || product.id);
      const item = {
        id: productId,
        productId,
        name: product.name,
        price: product.price || 0,
        image: product.image || '',
        quantity: product.quantity || 1,
      };
      await CartService.addItem(userId, item);
      await loadCart();
    } catch (err) {
      console.error('Error agregando al carrito:', err);
      setError('No se pudo agregar el producto');
    }
  }, [userId, loadCart]);

  const updateQuantity = useCallback(async (itemId, quantity) => {
    if (!userId) return;
    try {
      if (quantity <= 0) {
        await CartService.removeItem(userId, itemId);
      } else {
        await CartService.updateQuantity(userId, itemId, quantity);
      }
      await loadCart();
    } catch (err) {
      console.error('Error actualizando cantidad:', err);
      setError('No se pudo actualizar la cantidad');
    }
  }, [userId, loadCart]);

  const removeItem = useCallback(async (itemId) => {
    if (!userId) return;
    try {
      await CartService.removeItem(userId, itemId);
      await loadCart();
    } catch (err) {
      console.error('Error eliminando item:', err);
      setError('No se pudo eliminar el producto');
    }
  }, [userId, loadCart]);

  const clearCart = useCallback(async () => {
    if (!userId) return;
    try {
      await CartService.clear(userId);
      setItems([]);
    } catch (err) {
      console.error('Error vaciando carrito:', err);
      setError('No se pudo vaciar el carrito');
    }
  }, [userId]);

  useEffect(() => {
    if (userId) {
      loadCart();
    } else {
      setItems([]);
    }
  }, [userId, loadCart]);

  return {
    items,
    total,
    itemCount,
    loading,
    error,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    loadCart,
  };
}
