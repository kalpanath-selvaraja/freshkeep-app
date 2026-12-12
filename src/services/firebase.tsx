
import { getApp, getApps, initializeApp } from "firebase/app";
// @ts-ignore
import { initializeAuth, getReactNativePersistence, Auth, getAuth } from "firebase/auth"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { getFirestore } from "firebase/firestore"
import { Platform } from "react-native";

const firebaseConfig = {
  apiKey: "AIzaSyBfTS0f33f3QK9ILeCt_J8LK2XyDeHpR5o",
  authDomain: "keepfresh-app.firebaseapp.com",
  projectId: "keepfresh-app",
  storageBucket: "keepfresh-app.firebasestorage.app",
  messagingSenderId: "492007847263",
  appId: "1:492007847263:web:fa3b5242172ee9541332ea",
  measurementId: "G-Y200MKGV9D"
};

// Prevent duplicate initialization during Fast Refresh
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const auth: Auth =
  Platform.OS !== "web" && typeof getReactNativePersistence === "function"
    ? initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage),
      })
    : getAuth(app);

export const db = getFirestore(app);