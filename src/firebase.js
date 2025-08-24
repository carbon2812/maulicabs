import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDbAi7O_HMKLYamtyDPJzNfcf-Z9MaytTw",
  authDomain: "maulicabs-d73a4.firebaseapp.com",
  projectId: "maulicabs-d73a4",
  storageBucket: "maulicabs-d73a4.firebasestorage.app",
  messagingSenderId: "576222906258",
  appId: "1:576222906258:web:708ecfd7c0f00b65f5a34b",
  measurementId: "G-B3ZC72BFRG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

// Initialize Firebase Authentication
const auth = getAuth(app);

export { app, db, auth };
