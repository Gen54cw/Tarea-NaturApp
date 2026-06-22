import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from 'firebase/app';
import { getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { initializeAuth, getReactNativePersistence, getAuth } from 'firebase/auth';

// Reemplaza estos datos con la configuración real de tu proyecto Firebase.
// La app tiene fallback local, así que puede abrir incluso con estos placeholders.
const firebaseConfig = {
  apiKey: "AIzaSyB2pM7s9WW8OtzU7VhQyvcGuDVGNvsNqXI",
  authDomain: "naturapp-e7ae7.firebaseapp.com",
  projectId: "naturapp-e7ae7",
  storageBucket: "naturapp-e7ae7.firebasestorage.app",
  messagingSenderId: "264757586497",
  appId: "1:264757586497:web:d3df869f51e1bb1d2c34c0",
  measurementId: "G-D9HHLHRQHV"
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);

let auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (error) {
  // initializeAuth solo puede ejecutarse una vez por app.
  auth = getAuth(app);
}

const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage, firebaseConfig };
export default app;
