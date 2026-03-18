// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA5J-aAhj-9r76RntQCnI-ryL2FL_vcr-s",
  authDomain: "order-register-f003c.firebaseapp.com",
  projectId: "order-register-f003c",
  storageBucket: "order-register-f003c.firebasestorage.app",
  messagingSenderId: "244481382917",
  appId: "1:244481382917:web:252b74ed2f04c792c29a6c",
  measurementId: "G-9F6PXDYVP7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
