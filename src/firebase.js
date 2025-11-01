// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBQ33M-VMfv6s8mpTkzyaHw2qL7JkRjIaM",
  authDomain: "mental-maths6.firebaseapp.com",
  projectId: "mental-maths6",
  storageBucket: "mental-maths6.firebasestorage.app",
  messagingSenderId: "453240625995",
  appId: "1:453240625995:web:82a24b8a63a1049f0d26ce",
  measurementId: "G-4730G7YSCB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firestore
const db = getFirestore(app);

// Export Firestore database
export { db };
