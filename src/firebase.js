import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyABlqwtFaVlMqxIhBUDLuJeCxRTF0xKb9I",
  authDomain: "keep-ec043.firebaseapp.com",
  projectId: "keep-ec043",
  storageBucket: "keep-ec043.firebasestorage.app",
  messagingSenderId: "330007991227",
  appId: "1:330007991227:web:388151d3c58806d3b52a9e",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Authentication
export const auth = getAuth(app);

// Firestore Database
export const db = getFirestore(app);

export default app;
