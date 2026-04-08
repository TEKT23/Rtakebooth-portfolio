import { useState, useEffect } from 'react';
import { 
  collection, 
  doc,
  getDocs, 
  getDoc,
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy,
  setDoc
} from 'firebase/firestore';
import { db } from '../firebase';

const IMGBB_API_KEY = import.meta.env.VITE_IMGBB_API_KEY;

/**
 * Hook untuk fetch collection dari Firestore (read-only, untuk public site)
 */
export function useCollection(collectionName, orderField = 'order') {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const q = query(collection(db, collectionName), orderBy(orderField, 'asc'));
        const snapshot = await getDocs(q);
        const items = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setData(items);
      } catch (err) {
        console.error(`Error fetching ${collectionName}:`, err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [collectionName, orderField]);

  return { data, loading, error };
}

/**
 * Hook untuk fetch single document dari Firestore
 */
export function useDocument(collectionName, docId) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDoc = async () => {
      try {
        setLoading(true);
        const docRef = doc(db, collectionName, docId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setData({ id: docSnap.id, ...docSnap.data() });
        } else {
          setData(null);
        }
      } catch (err) {
        console.error(`Error fetching ${collectionName}/${docId}:`, err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDoc();
  }, [collectionName, docId]);

  return { data, loading, error };
}

// ============ ADMIN CRUD FUNCTIONS (Using ImgBB for Images) ============

/**
 * Upload gambar ke ImgBB
 * @param {File} file - file gambar
 * @returns {string} download URL
 */
export async function uploadImage(file) {
  if (!IMGBB_API_KEY) {
    throw new Error('ImgBB API Key is missing in .env');
  }

  const formData = new FormData();
  formData.append('image', file);

  try {
    const response = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
      method: 'POST',
      body: formData
    });

    const result = await response.json();
    
    if (result.success) {
      return result.data.url; // Mengembalikan URL gambar permanen
    } else {
      throw new Error(result.error?.message || 'Upload failed');
    }
  } catch (err) {
    console.error('ImgBB Upload Error:', err);
    throw err;
  }
}

/**
 * Dummy delete function (ImgBB free API tidak mendukung delete via URL)
 * Kita biarkan kosong agar tidak merusak logika komponen
 */
export async function deleteImage(url) {
  console.log('ImgBB does not support deleting via URL in free API. Skipping deletion of:', url);
  return Promise.resolve();
}

/**
 * Simpan/update single document (untuk Hero)
 */
export async function saveDocument(collectionName, docId, data) {
  const docRef = doc(db, collectionName, docId);
  await setDoc(docRef, data, { merge: true });
}

/**
 * Tambah document baru ke collection
 */
export async function addDocument(collectionName, data) {
  const docRef = await addDoc(collection(db, collectionName), data);
  return docRef.id;
}

/**
 * Update document yang sudah ada
 */
export async function updateDocument(collectionName, docId, data) {
  const docRef = doc(db, collectionName, docId);
  await updateDoc(docRef, data);
}

/**
 * Hapus document dari collection
 */
export async function removeDocument(collectionName, docId) {
  const docRef = doc(db, collectionName, docId);
  await deleteDoc(docRef);
}

/**
 * Fetch semua documents dari collection (untuk admin)
 */
export async function fetchCollection(collectionName, orderField = 'order') {
  const q = query(collection(db, collectionName), orderBy(orderField, 'asc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}

/**
 * Fetch single document (untuk admin)
 */
export async function fetchDocument(collectionName, docId) {
  const docRef = doc(db, collectionName, docId);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() };
  }
  return null;
}
