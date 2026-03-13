import { initializeApp } from 'firebase/app';
import {
  getFirestore, connectFirestoreEmulator,
  collection, doc,
  onSnapshot, setDoc, updateDoc, deleteDoc
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCRkf9VQGD9lqnFutEqVeU8SA3PsmZyoDY",
  authDomain: "qlts-cntt.firebaseapp.com",
  projectId: "qlts-cntt",
  storageBucket: "qlts-cntt.firebasestorage.app",
  messagingSenderId: "198601250875",
  appId: "1:198601250875:web:d46e558379358158afe41e"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Chỉ kết nối Emulator khi chạy ở máy local
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
}

export { collection, doc, onSnapshot, setDoc, updateDoc, deleteDoc };
