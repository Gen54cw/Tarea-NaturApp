import { useCallback, useEffect, useState } from 'react';
import { auth, db, firebaseConfig } from '../services/firebaseConfig';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

let localUser = null;
const localListeners = new Set();

function emitLocalUser(nextUser) {
  localUser = nextUser;
  localListeners.forEach((listener) => listener(localUser));
}


function isFirebaseConfigured() {
  return Boolean(
    firebaseConfig?.apiKey &&
    !firebaseConfig.apiKey.includes('TU_API_KEY') &&
    firebaseConfig?.projectId &&
    !firebaseConfig.projectId.includes('tu-proyecto')
  );
}

function toAppUser(firebaseUser, extra = {}) {
  return {
    id: firebaseUser.uid,
    email: firebaseUser.email,
    name: firebaseUser.displayName || extra.name || 'Usuario',
    phone: extra.phone || '',
    role: extra.role || 'customer',
    photoURL: firebaseUser.photoURL || extra.photoURL || null,
  };
}

export function useAuth() {
  const [user, setUser] = useState(localUser);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    localListeners.add(setUser);

    if (!isFirebaseConfigured()) {
      setLoading(false);
      return () => localListeners.delete(setUser);
    }

    let unsubscribe;
    try {
      unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
        if (firebaseUser) {
          try {
            const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
            const userData = userDoc.exists() ? userDoc.data() : {};
            const mappedUser = toAppUser(firebaseUser, userData);
            setUser(mappedUser);
          } catch (err) {
            setUser(toAppUser(firebaseUser));
          }
        } else if (!localUser) {
          setUser(null);
        }
        setLoading(false);
      });
    } catch (err) {
      console.log('Firebase Auth no disponible:', err.message);
      setLoading(false);
    }

    return () => {
      localListeners.delete(setUser);
      if (unsubscribe) unsubscribe();
    };
  }, []);

  const login = useCallback(async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      if (!isFirebaseConfigured()) {
        const demoUser = {
          id: 'local-1',
          email,
          name: email === 'demo@naturapp.com' ? 'Usuario Demo' : 'Usuario Local',
          role: 'customer',
          phone: '',
          photoURL: null,
        };
        emitLocalUser(demoUser);
        setLoading(false);
        return { uid: demoUser.id, email };
      }
      const result = await signInWithEmailAndPassword(auth, email, password);
      return result.user;
    } catch (err) {
      let message = 'Error de inicio de sesión';
      switch (err.code) {
        case 'auth/user-not-found':
          message = 'No existe una cuenta con este email';
          break;
        case 'auth/wrong-password':
        case 'auth/invalid-credential':
          message = 'Credenciales inválidas';
          break;
        case 'auth/invalid-email':
          message = 'Email inválido';
          break;
        case 'auth/too-many-requests':
          message = 'Demasiados intentos. Intenta más tarde';
          break;
        default:
          if (
            err.message?.includes('configuration-not-found') ||
            err.message?.includes('api-key-not-valid') ||
            err.code === 'auth/api-key-not-valid'
          ) {
            const demoUser = {
              id: 'local-1',
              email,
              name: 'Usuario Demo',
              role: 'customer',
              phone: '',
              photoURL: null,
            };
            emitLocalUser(demoUser);
            setLoading(false);
            return { uid: demoUser.id, email };
          }
          message = err.message;
      }
      setError(message);
      setLoading(false);
      throw new Error(message);
    }
  }, []);

  const register = useCallback(async (userData) => {
    setLoading(true);
    setError(null);
    try {
      if (!isFirebaseConfigured()) {
        const demoUser = {
          id: 'local-1',
          email: userData.email,
          name: userData.name,
          phone: userData.phone || '',
          role: 'customer',
          photoURL: null,
        };
        emitLocalUser(demoUser);
        setLoading(false);
        return { uid: demoUser.id, email: userData.email };
      }
      const result = await createUserWithEmailAndPassword(auth, userData.email, userData.password);
      await updateProfile(result.user, { displayName: userData.name });
      await setDoc(doc(db, 'users', result.user.uid), {
        name: userData.name,
        email: userData.email,
        phone: userData.phone || '',
        role: 'customer',
        createdAt: new Date().toISOString(),
      });
      return result.user;
    } catch (err) {
      let message = 'Error de registro';
      switch (err.code) {
        case 'auth/email-already-in-use':
          message = 'Este email ya está registrado';
          break;
        case 'auth/weak-password':
          message = 'La contraseña es muy débil (mínimo 6 caracteres)';
          break;
        case 'auth/invalid-email':
          message = 'Email inválido';
          break;
        default:
          if (
            err.message?.includes('configuration-not-found') ||
            err.message?.includes('api-key-not-valid') ||
            err.code === 'auth/api-key-not-valid'
          ) {
            const demoUser = {
              id: 'local-1',
              email: userData.email,
              name: userData.name,
              phone: userData.phone || '',
              role: 'customer',
              photoURL: null,
            };
            emitLocalUser(demoUser);
            setLoading(false);
            return { uid: demoUser.id, email: userData.email };
          }
          message = err.message;
      }
      setError(message);
      setLoading(false);
      throw new Error(message);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await signOut(auth);
    } catch (err) {
      // Modo local/offline
    } finally {
      emitLocalUser(null);
      setUser(null);
    }
  }, []);

  return { user, loading, error, login, register, logout };
}
