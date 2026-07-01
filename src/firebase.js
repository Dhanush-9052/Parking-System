import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCSHHWEkTtX50EHNPx5J1nxJvVdtCIp3Gs",
  authDomain: "parking-system-3a7f4.firebaseapp.com",
  projectId: "parking-system-3a7f4",
  storageBucket: "parking-system-3a7f4.firebasestorage.app",
  messagingSenderId: "793023985208",
  appId: "1:793023985208:web:f6b515ee9232f6b0c818cd"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);