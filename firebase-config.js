import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "你的真实值",
  authDomain: "你的真实值",
  projectId: "你的真实值",
  storageBucket: "你的真实值",
  messagingSenderId: "你的真实值",
  appId: "你的真实值"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
