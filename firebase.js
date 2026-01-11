import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB19lfqVKLjnajbSWZ2NpdaiPoOxYM9gr4",
  authDomain: "college-app-92157.firebaseapp.com",
  projectId: "college-app-92157",
  storageBucket: "college-app-92157.appspot.com",
  messagingSenderId: "162957215784",
  appId: "1:162957215784:web:2e0eb6e2895e1b23c58d1d",
};

const app = initializeApp(firebaseConfig);

// ✅ SIMPLE & STABLE (NO CRASH)
export const auth = getAuth(app);
export const db = getFirestore(app);
