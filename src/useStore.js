/**
 * src/useStore.js
 * ─────────────────────────────────────────────────────────────
 * Hook trung tâm: thay thế toàn bộ useState cứng trong App.jsx
 * Đọc dữ liệu realtime từ Firestore, cung cấp hàm CRUD.
 *
 * Dùng trong App.jsx:
 *   const store = useStore();
 *   store.devices       // danh sách thiết bị realtime
 *   store.addDevice(d)  // thêm thiết bị
 *   store.loading       // true khi đang tải lần đầu
 */

import { useState, useEffect, useCallback } from 'react';
import {
  listenCollection,
  addDocument, setDocument, updateDocument, deleteDocument
} from './firebase.js';

export function useStore() {
  const [devices,  setDevices ] = useState([]);
  const [depts,    setDepts   ] = useState([]);
  const [tickets,  setTickets ] = useState([]);
  const [catalog,  setCatalog ] = useState([]);
  const [users,    setUsers   ] = useState([]);
  const [loading,  setLoading ] = useState(true);
  const [error,    setError   ] = useState(null);

  // ── Lắng nghe realtime tất cả collections ──
  useEffect(() => {
    let loadedCount = 0;
    const total = 5;
    const markLoaded = () => { if (++loadedCount >= total) setLoading(false); };

    const unsubs = [
      listenCollection('devices', data => { setDevices(sortById(data)); markLoaded(); }),
      listenCollection('depts',   data => { setDepts(sortById(data));   markLoaded(); }),
      listenCollection('tickets', data => { setTickets(data);           markLoaded(); }),
      listenCollection('catalog', data => { setCatalog(sortById(data)); markLoaded(); }),
      listenCollection('users',   data => { setUsers(data);             markLoaded(); }),
    ];

    return () => unsubs.forEach(u => u()); // cleanup listeners
  }, []);

  // ─────────────────────────────────────────────────────────
  // DEVICES
  // ─────────────────────────────────────────────────────────
  const nextDeviceId = useCallback(() =>
    devices.length > 0 ? Math.max(...devices.map(d => Number(d.id) || 0)) + 1 : 1
  , [devices]);

  const addDevice = useCallback(async (device) => {
    const id = nextDeviceId();
    await setDocument('devices', id, { ...device, id });
    return id;
  }, [nextDeviceId]);

  const updateDevice = useCallback(async (id, partial) => {
    await updateDocument('devices', id, partial);
  }, []);

  const deleteDevice = useCallback(async (id) => {
    await deleteDocument('devices', id);
  }, []);

  // ─────────────────────────────────────────────────────────
  // DEPTS
  // ─────────────────────────────────────────────────────────
  const nextDeptId = useCallback(() =>
    depts.length > 0 ? Math.max(...depts.map(d => Number(d.id) || 0)) + 1 : 1
  , [depts]);

  const addDept = useCallback(async (dept) => {
    const id = nextDeptId();
    await setDocument('depts', id, { ...dept, id });
    return id;
  }, [nextDeptId]);

  const updateDept = useCallback(async (id, partial) => {
    await updateDocument('depts', id, partial);
  }, []);

  const deleteDept = useCallback(async (id) => {
    await deleteDocument('depts', id);
  }, []);

  // ─────────────────────────────────────────────────────────
  // TICKETS
  // ─────────────────────────────────────────────────────────
  const nextTicketNum = useCallback(() => {
    const nums = tickets
      .map(t => t.id?.replace('SC-', ''))
      .map(Number)
      .filter(n => !isNaN(n));
    const next = nums.length > 0 ? Math.max(...nums) + 1 : 1;
    return `SC-${String(next).padStart(3, '0')}`;
  }, [tickets]);

  const addTicket = useCallback(async (ticket) => {
    const id = nextTicketNum();
    await setDocument('tickets', id, { ...ticket, id });
    return id;
  }, [nextTicketNum]);

  const updateTicket = useCallback(async (id, partial) => {
    await updateDocument('tickets', id, partial);
  }, []);

  const acceptTicket = useCallback(async (id) => {
    await updateDocument('tickets', id, {
      trangThai: 'Đang xử lý',
      ngayXuLy: new Date().toISOString().split('T')[0],
    });
  }, []);

  const deleteTicket = useCallback(async (id) => {
    await deleteDocument('tickets', id);
  }, []);

  // ─────────────────────────────────────────────────────────
  // CATALOG
  // ─────────────────────────────────────────────────────────
  const nextCatalogId = useCallback(() =>
    catalog.length > 0 ? Math.max(...catalog.map(c => Number(c.id) || 0)) + 1 : 1
  , [catalog]);

  const addCatalogItem = useCallback(async (item) => {
    const id = nextCatalogId();
    await setDocument('catalog', id, { ...item, id });
    return id;
  }, [nextCatalogId]);

  const updateCatalogItem = useCallback(async (id, partial) => {
    await updateDocument('catalog', id, partial);
  }, []);

  const deleteCatalogItem = useCallback(async (id) => {
    await deleteDocument('catalog', id);
  }, []);

  return {
    // State
    devices, depts, tickets, catalog, users,
    loading, error,

    // Computed
    deptNames: depts.map(d => d.ten),
    pendingTickets: tickets.filter(t => t.trangThai === 'Chờ xử lý'),

    // Device actions
    addDevice, updateDevice, deleteDevice,

    // Dept actions
    addDept, updateDept, deleteDept,

    // Ticket actions
    addTicket, updateTicket, acceptTicket, deleteTicket,
    nextTicketNum,

    // Catalog actions
    addCatalogItem, updateCatalogItem, deleteCatalogItem,
  };
}

function sortById(arr) {
  return [...arr].sort((a, b) => (Number(a.id) || 0) - (Number(b.id) || 0));
}
