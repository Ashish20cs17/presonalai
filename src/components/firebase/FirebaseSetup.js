//components/firebase/FirebaseSetup.js

// Import necessary Firebase modules
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage"; // Added storage module

// Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC1gkRftGXq1LaVXvzzw1lf6homgrEmqE4",
  authDomain: "practicetime-database.firebaseapp.com",
   databaseURL: "https://practicetime-database-default-rtdb.firebaseio.com",
  projectId: "practicetime-database",
 storageBucket: "practicetime-database.appspot.com",

  messagingSenderId: "478863406169",
  appId: "1:478863406169:web:d4f66c9937305d72516d48",
  measurementId: "G-PS6HW1667S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app); // Initialize authentication
const database = getDatabase(app); // Initialize Realtime Database
const analytics = getAnalytics(app); // Initialize analytics
const db = getFirestore(app); // Initialize Firestore
const storage = getStorage(app); // Initialize storage

// Export necessary Firebase instances
export { auth, database, analytics, db, storage };
export default app;