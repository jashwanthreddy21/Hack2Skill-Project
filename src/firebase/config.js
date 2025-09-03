// Firebase configuration
import { initializeApp } from 'firebase/app';
import { getAuth, setPersistence, browserSessionPersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import FirebaseConnectionHandler from './connectionHandler';

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDCD2SzkfSDh0vUlY9QK1_j4nh_lhJEam4",
  authDomain: "investshield-35123.firebaseapp.com",
  projectId: "investshield-35123",
  storageBucket: "investshield-35123.appspot.com",
  messagingSenderId: "965100376372",
  appId: "1:965100376372:web:accfc1158045e3161b1561",
  measurementId: "G-JFS33JQQJG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Set session persistence to browser session (cleared when browser is closed)
// This is the correct way to set persistence in Firebase v9
setPersistence(auth, browserSessionPersistence).catch((error) => {
  console.error("Error setting auth persistence:", error);
});

// Add connection state listener to help debug Firebase connection issues
const connectionStateHandler = () => {
  console.log('Checking Firebase connection state...');
  // This would normally use Firebase Realtime Database for connection state
  // Since we're using Firestore, we'll just log the attempt to connect
};


const db = getFirestore(app);
const storage = getStorage(app);

// Initialize connection handler
const connectionHandler = new FirebaseConnectionHandler(app);

export { auth, db, storage, connectionHandler };