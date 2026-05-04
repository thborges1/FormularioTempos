import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBr2SBzyJZZ9e95EAZiAMLjev88aWHX9sI",
  authDomain: "formulariotempos.firebaseapp.com",
  projectId: "formulariotempos",
  storageBucket: "formulariotempos.firebasestorage.app",
  messagingSenderId: "722239460849",
  appId: "1:722239460849:web:f732c40d47f8a4dbe06050",
  measurementId: "G-3WEWCGSRJ1"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);