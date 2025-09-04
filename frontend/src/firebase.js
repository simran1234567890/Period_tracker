import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAJBqaRQCp53RESAK4ZFvSFv7rscZd-ZCc",
  authDomain: "myrhythm-404e9.firebaseapp.com",
  projectId: "myrhythm-404e9",
  storageBucket: "myrhythm-404e9.firebasestorage.app",
  messagingSenderId: "1070134434450",
  appId: "1:1070134434450:web:e259a626e5726d56f9e44b"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app); 