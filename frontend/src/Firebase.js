import { initializeApp } from "firebase/app";
import { getStorage} from 'firebase/storage';
import {getFirestore} from "firebase/firestore"

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBTTFHCR5GPm70WtdD76Om1QlriVTL-mYE",
  authDomain: "yourtube3222.firebaseapp.com",
  projectId: "yourtube3222",
  storageBucket: "yourtube3222.firebasestorage.app",
  messagingSenderId: "794837220889",
  appId: "1:794837220889:web:b69a087bbde48db21df488",
  measurementId: "G-9V92WT1YFL"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const storage = getStorage(app)
export const db = getFirestore(app)


