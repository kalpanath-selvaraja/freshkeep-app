
import { initializeApp } from "firebase/app";
// @ts-ignore
import { initializeAuth, getReactNativePersistence } from "firebase/auth"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyBfTS0f33f3QK9ILeCt_J8LK2XyDeHpR5o",
  authDomain: "keepfresh-app.firebaseapp.com",
  projectId: "keepfresh-app",
  storageBucket: "keepfresh-app.firebasestorage.app",
  messagingSenderId: "492007847263",
  appId: "1:492007847263:web:fa3b5242172ee9541332ea",
  measurementId: "G-Y200MKGV9D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
    persistence:getReactNativePersistence(AsyncStorage)

})

export const db = getFirestore(app)