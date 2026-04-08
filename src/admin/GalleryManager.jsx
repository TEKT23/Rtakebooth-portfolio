import React, { useState, useEffect } from 'react';
import { fetchCollection, addDocument, removeDocument, uploadImage, deleteImage } from '../hooks/useFirestore';

const GalleryManager = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  
  // Form state
  const [newPhoto, setNewPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [title, setTitle] = useState('');
  const [size, setSize] = useState('small');

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const data = await fetchCollection('gallery', 'createdAt');
      setItems(data.reverse()); // Show newest first
    } catch (err) {
      console.error('Error loading gallery:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewPhoto(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newPhoto) return;

    setUploading(true);
    setMessage('');

    try {
      const imageUrl = await uploadImage(newPhoto);
      
      const newItem = {
        imageUrl,
        title,
        size,
        order: items.length + 1,
        createdAt: new Date().toISOString()
      };

      await addDocument('gallery', newItem);
      
      // Reset form
      setNewPhoto(null);
      setPreview(null);
      setTitle('');
      setSize('small');
      
      setMessage('Foto berhasil ditambahkan!');
      loadItems();
    } catch (err) {
      console.error('Error adding photo:', err);
      setMessage('Gagal menambahkan foto.');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id, imageUrl) => {
    if (!window.confirm('Hapus foto ini dari galeri?')) return;

    try {
      await removeDocument('gallery', id);
      await deleteImage(imageUrl);
      setItems(items.filter(item => item.id !== id));
      setMessage('Foto berhasil dihapus.');
    } catch (err) {
      console.error('Error deleting photo:', err);
      setMessage('Gagal menghapus foto.');
    }
  };

  return (
    <div>
      <div className="admin-header">
        <h1>Kelola Galeri</h1>
        <p>Tambah atau hapus foto dari galeri portfolio Anda.</p>
      </div>

      <div className="admin-card">
        <h3>Tambah Foto Baru</h3>
        {message && <div className={`admin-toast ${message.includes('Gagal') ? 'error' : ''}`}>{message}</div>}
        
        <form onSubmit={handleAdd} className="admin-form-group">
          <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '30px' }}>
            <div className="admin-upload-area" style={{ height: '200px' }}>
              <input type="file" accept="image/*" onChange={handleImageChange} required />
              <div className="upload-icon">➕</div>
              <div className="upload-text">
                {newPhoto ? newPhoto.name : <span><strong>Pilih Gambar</strong></span>}
              </div>
              {preview && <img src={preview} alt="Preview" className="admin-image-preview" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.3 }} />}
            </div>

            <div>
              <div className="admin-form-group">
                <label>Judul / Caption</label>
                <input 
                  type="text" 
                  className="admin-input" 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="E.g. Wedding Event A"
                  required
                />
              </div>

              <div className="admin-form-group">
                <label>Ukuran Layout</label>
                <select className="admin-select" value={size} onChange={(e) => setSize(e.target.value)}>
                  <option value="small">Small (Kotak Standard)</option>
                  <option value="large">Large (Lebar - Bento Style)</option>
                </select>
              </div>

              <button type="submit" className="admin-btn admin-btn-primary" disabled={uploading}>
                {uploading ? 'Mengupload...' : 'Unggah ke Galeri'}
              </button>
            </div>
          </div>
        </form>
      </div>

      <h3>Daftar Koleksi Galeri</h3>
      {loading ? (
        <div className="admin-loading">Memuat galeri...</div>
      ) : (
        <div className="admin-items-grid">
          {items.map((item) => (
            <div key={item.id} className="admin-item-card">
              <img src={item.imageUrl} alt={item.title} />
              <div className="item-info">
                <h4>{item.title}</h4>
                <p>Layout: {item.size}</p>
              </div>
              <div className="item-actions">
                <button 
                  onClick={() => handleDelete(item.id, item.imageUrl)}
                  className="admin-btn admin-btn-danger"
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
          {items.length === 0 && <p style={{ color: '#888' }}>Belum ada foto di galeri.</p>}
        </div>
      )}
    </div>
  );
};

export default GalleryManager;
