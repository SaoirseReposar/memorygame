import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';


const firebaseConfig = {
  apiKey: "AIzaSyBKuMyFWNGAthBxq_S2ysJtpPOmCbZZkig",
  authDomain: "memorygameca2.firebaseapp.com",
  projectId: "memorygameca2",
  storageBucket: "memorygameca2.firebasestorage.app",
  messagingSenderId: "235607106654",
  appId: "1:235607106654:web:07ef818f26d29ac0a580cf"
};


const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);