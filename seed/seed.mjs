/**
 * SEED SCRIPT — Đổ toàn bộ dữ liệu lên Firestore
 * ─────────────────────────────────────────────────
 * Dùng cho:
 *   • LOCAL  → firebase emulators:start  (FIRESTORE_EMULATOR_HOST tự set)
 *   • CLOUD  → bỏ dòng process.env bên dưới, chạy với service account
 *
 * Chạy: node seed/seed.mjs
 */

import { initializeApp } from 'firebase/app';
import {
  getFirestore, connectFirestoreEmulator,
  collection, doc, setDoc, writeBatch
} from 'firebase/firestore';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dir = dirname(fileURLToPath(import.meta.url));
const load  = (name) => JSON.parse(readFileSync(join(__dir, name), 'utf8'));

// ── Firebase config (lấy từ Firebase Console → Project Settings) ──
// Khi chạy với emulator, config này không quan trọng (emulator bỏ qua auth)
const firebaseConfig = {
  apiKey:            "REPLACE_WITH_YOUR_API_KEY",
  authDomain:        "REPLACE.firebaseapp.com",
  projectId:         "REPLACE_WITH_PROJECT_ID",
  storageBucket:     "REPLACE.appspot.com",
  messagingSenderId: "000000000000",
  appId:             "REPLACE_WITH_APP_ID",
};

const app = initializeApp(firebaseConfig);
const db  = getFirestore(app);

// ── Kết nối emulator khi chạy local ──
if (process.env.NODE_ENV !== 'production') {
  connectFirestoreEmulator(db, 'localhost', 8080);
  console.log('🔌 Connected to Firestore EMULATOR at localhost:8080');
}

// ── Helper: batch upload ──
async function seedCollection(collName, records, idField = 'id') {
  const colRef = collection(db, collName);
  let batch = writeBatch(db);
  let count = 0;

  for (const record of records) {
    const id   = String(record[idField]);
    const docRef = doc(colRef, id);
    // Loại bỏ null, convert undefined → ''
    const clean = Object.fromEntries(
      Object.entries(record).map(([k, v]) => [k, v ?? ''])
    );
    batch.set(docRef, clean);
    count++;

    // Firestore batch giới hạn 500 operations
    if (count % 499 === 0) {
      await batch.commit();
      batch = writeBatch(db);
      console.log(`  → Committed ${count} docs...`);
    }
  }

  await batch.commit();
  return count;
}

// ── MAIN ──
async function main() {
  console.log('\n🌱 Bắt đầu seed dữ liệu...\n');

  const devices = load('devices.json');
  const depts   = load('depts.json');
  const tickets = load('tickets.json');
  const catalog = load('catalog.json');
  const users   = load('users.json');

  let n;
  n = await seedCollection('devices', devices, 'id');
  console.log(`✅ devices     : ${n} thiết bị`);

  n = await seedCollection('depts', depts, 'id');
  console.log(`✅ depts       : ${n} phòng ban`);

  n = await seedCollection('tickets', tickets, 'id');
  console.log(`✅ tickets     : ${n} phiếu`);

  n = await seedCollection('catalog', catalog, 'id');
  console.log(`✅ catalog     : ${n} loại thiết bị`);

  n = await seedCollection('users', users, 'id');
  console.log(`✅ users       : ${n} tài khoản`);

  console.log('\n🎉 Seed hoàn tất! Mở http://localhost:4000 để xem Emulator UI.\n');
  process.exit(0);
}

main().catch(err => {
  console.error('❌ Seed thất bại:', err);
  process.exit(1);
});
