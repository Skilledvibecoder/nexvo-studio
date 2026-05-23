import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDWplwKLfMZKNF_9LW6DfFty34y8jaMa08",
  authDomain: "freelanceflow-studio.firebaseapp.com",
  projectId: "freelanceflow-studio",
  storageBucket: "freelanceflow-studio.firebasestorage.app",
  messagingSenderId: "746471472904",
  appId: "1:746471472904:web:e22b716a2990c727a3b6bd",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);

export default app;