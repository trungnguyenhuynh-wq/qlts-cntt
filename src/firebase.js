import { initializeApp } from 'firebase/app';
import {
  getFirestore, connectFirestoreEmulator,
  collection, doc,
  onSnapshot, setDoc, updateDoc, deleteDoc
} from 'firebase/firestore';

const app = initializeApp({ projectId: 'qlts-cntt' });
export const db = getFirestore(app);
connectFirestoreEmulator(db, '127.0.0.1', 8080);

export { collection, doc, onSnapshot, setDoc, updateDoc, deleteDoc };