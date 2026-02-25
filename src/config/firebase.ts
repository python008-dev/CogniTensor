import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
import { getDatabase, connectDatabaseEmulator } from "firebase/database";
import { getStorage, connectStorageEmulator } from "firebase/storage";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBxKRweaMGxPcmomaGbmdMitd6kSXxer9g",
  authDomain: "cogni-tensor.firebaseapp.com",
  projectId: "cogni-tensor",
  databaseURL: "https://cogni-tensor-default-rtdb.firebaseio.com",
  storageBucket: "cogni-tensor.firebasestorage.app",
  messagingSenderId: "917152688791",
  appId: "1:917152688791:web:a6802b65fad629951017d2",
  measurementId: "G-H13TD2WP1Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const realtimeDb = getDatabase(app);
export const storage = getStorage(app);

export default app;
