import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyASVKHOQmfQxi7qg9f4PJOcsa_iujDhro4",
    authDomain: "realtime-clinic-queue-system-1.firebaseapp.com",
    projectId: "realtime-clinic-queue-system-1",
    storageBucket: "realtime-clinic-queue-system-1.firebasestorage.app",
    messagingSenderId: "68083057996",
    appId: "1:68083057996:web:ceb287e4435aa17f337be9"
};

const app = initializeApp(firebaseConfig)

const db = getFirestore(app)
const auth = getAuth(app)

export { app, db, auth }