import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBKb1yp6ZwEu9xSrJ6lX_ONF1-p9HuFclM",
    authDomain: "onyx-webapp.firebaseapp.com",
    projectId: "onyx-webapp",
    storageBucket: "onyx-webapp.firebasestorage.app",
    messagingSenderId: "122569684416",
    appId: "1:122569684416:web:4e1956f09f2f3bddf58425",
    measurementId: "G-FNW8Z7R49X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

export default app;
