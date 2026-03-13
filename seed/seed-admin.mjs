import { initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dir = dirname(fileURLToPath(import.meta.url));
const load  = (name) => JSON.parse(readFileSync(join(__dir, name), 'utf8'));

// Kết nối Emulator local
process.env.FIRESTORE_EMULATOR_HOST = 'localhost:8080';

const app = initializeApp({ projectId: 'qlts-cntt' });
const db  = getFirestore(app);

console.log('🔌 Kết nối Firestore Emulator localhost:8080');

async function seedCollection(colName, records, idField = 'id') {
  let batch = db.batch();
  let count = 0;
  for (const record of records) {
    const id     = String(record[idField]);
    const ref    = db.collection(colName).doc(id);
    const clean  = Object.fromEntries(
      Object.entries(record).map(([k, v]) => [k, v === null ? '' : v])
    );
    batch.set(ref, clean);
    count++;
    if (count % 499 === 0) {
      await batch.commit();
      batch = db.batch();
    }
  }
  await batch.commit();
  return count;
}

async function main() {
  console.log('\n🌱 Bắt đầu seed dữ liệu...\n');
  let n;
  n = await seedCollection('devices', load('devices.json'), 'id');
  console.log(`✅ devices  : ${n} thiết bị`);
  n = await seedCollection('depts',   load('depts.json'),   'id');
  console.log(`✅ depts    : ${n} phòng ban`);
  n = await seedCollection('tickets', load('tickets.json'), 'id');
  console.log(`✅ tickets  : ${n} phiếu`);
  n = await seedCollection('catalog', load('catalog.json'), 'id');
  console.log(`✅ catalog  : ${n} loại thiết bị`);
  n = await seedCollection('users',   load('users.json'),   'id');
  console.log(`✅ users    : ${n} tài khoản`);
  console.log('\n🎉 Seed hoàn tất!\n');
  process.exit(0);
}

main().catch(err => {
  console.error('❌ Lỗi:', err.message);
  process.exit(1);
});
