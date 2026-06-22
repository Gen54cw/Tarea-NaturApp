import { storage } from './firebaseConfig';
import { deleteObject, getDownloadURL, ref, uploadBytes } from 'firebase/storage';

const StorageService = {
  uploadProductImage: async (productId, imageUri) => {
    try {
      const response = await fetch(imageUri);
      const blob = await response.blob();
      const extension = imageUri.split('.').pop()?.split('?')[0] || 'jpg';
      const fileName = `products/${productId}_${Date.now()}.${extension}`;
      const storageRef = ref(storage, fileName);
      const snapshot = await uploadBytes(storageRef, blob);
      return await getDownloadURL(snapshot.ref);
    } catch (error) {
      console.error('Error subiendo imagen:', error);
      throw new Error('No se pudo subir la imagen: ' + error.message);
    }
  },

  uploadUserAvatar: async (userId, imageUri) => {
    try {
      const response = await fetch(imageUri);
      const blob = await response.blob();
      const extension = imageUri.split('.').pop()?.split('?')[0] || 'jpg';
      const fileName = `avatars/${userId}.${extension}`;
      const storageRef = ref(storage, fileName);
      const snapshot = await uploadBytes(storageRef, blob);
      return await getDownloadURL(snapshot.ref);
    } catch (error) {
      console.error('Error subiendo avatar:', error);
      throw new Error('No se pudo subir el avatar: ' + error.message);
    }
  },

  getImageURL: async (path) => {
    try {
      const storageRef = ref(storage, path);
      return await getDownloadURL(storageRef);
    } catch (error) {
      console.error('Error obteniendo URL:', error);
      return null;
    }
  },

  deleteImage: async (path) => {
    try {
      const storageRef = ref(storage, path);
      await deleteObject(storageRef);
    } catch (error) {
      console.error('Error eliminando imagen:', error);
    }
  },
};

export default StorageService;
