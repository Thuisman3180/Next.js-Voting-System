// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyChw_kLXcK-chctnF48d9wkL8igEGFXokU",
    authDomain: "boss-27c36.firebaseapp.com",
    projectId: "boss-27c36",
    storageBucket: "boss-27c36.firebasestorage.app",
    messagingSenderId: "983863161559",
    appId: "1:983863161559:web:83f03df53875a7844db692"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);