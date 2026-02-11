import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyABkG_iMyBEaItKOR7PyHU14h7vq5Vefp4",
  authDomain: "corly-restro.firebaseapp.com",
  projectId: "corly-restro",
  storageBucket: "corly-restro.firebasestorage.app",
  messagingSenderId: "1056603122924",
  appId: "1:1056603122924:web:d9e25829baa157880209c9",
  measurementId: "G-312V6NT062"
};

const app = initializeApp(firebaseConfig);
// Production Firestore instance
export const db = getFirestore(app);