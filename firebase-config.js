import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyA5J-aAhj-9r76RntQCnI-ryL2FL_vcr-s",
  authDomain: "order-register-f003c.firebaseapp.com",
  projectId: "order-register-f003c",
  storageBucket: "order-register-f003c.firebasestorage.app",
  messagingSenderId: "244481382917",
  appId: "1:244481382917:web:252b74ed2f04c792c29a6c"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
