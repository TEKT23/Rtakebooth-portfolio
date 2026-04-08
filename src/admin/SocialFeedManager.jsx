import React, { useState, useEffect } from 'react';
import { fetchCollection, addDocument, removeDocument, uploadImage, deleteImage } from '../hooks/useFirestore';

const SocialFeedManager = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  
  const [newPhoto, setNewPhoto] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const data = await fetchCollection('socialFeed', 'order');
      setItems(data);
    } catch (err) {
      console.error('Error loading feed:', err);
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
        alt: 'RTakeBooth Event',
        order: items.length + 1
      };

      await addDocument('socialFeed', newItem);
      
      setNewPhoto(null);
      setPreview(null);
      setMessage('Foto feed berhasil ditambahkan!');
      loadItems();
    } catch (err) {
      console.error('Error adding feed photo:', err);
      setMessage('Gagal menambahkan foto.');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id, imageUrl) => {
    if (!window.confirm('Hapus foto ini dari feed?')) return;

    try {
      await removeDocument('socialFeed', id);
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
        <h1>Kelola Social Feed</h1>
        <p>Atur foto-foto "Ikuti Keseruannya" di bagian bawah website.</p>
      </div>

      <div className="admin-card">
        <h3>Tambah Foto Feed</h3>
        {message && <div className={`admin-toast ${message.includes('Gagal') ? 'error' : ''}`}>{message}</div>}
        
        <form onSubmit={handleAdd}>
          <div className="admin-upload-area" style={{ height: '150px', marginBottom: '20px' }}>
            <input type="file" accept="image/*" onChange={handleImageChange} required />
            <div className="upload-icon">📱</div>
            <div className="upload-text">
              {newPhoto ? newPhoto.name : <span><strong>Pilih Foto Instagram/Event</strong></span>}
            </div>
          </div>

          {preview && (
            <div style={{ marginBottom: '20px' }}>
              <img src={preview} alt="Preview" style={{ width: '100px', height: '100px', objectFit: 'cover', border: '1px solid #00ff88' }} />
            </div>
          )}

          <button type="submit" className="admin-btn admin-btn-primary" disabled={uploading}>
            {uploading ? 'Mengupload...' : 'Unggah ke Feed'}
          </button>
        </form>
      </div>

      <h3>Grid Preview Feed</h3>
      {loading ? (
        <div className="admin-loading">Memuat feed...</div>
      ) : (
        <div className="admin-items-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))' }}>
          {items.map((item) => (
            <div key={item.id} className="admin-item-card" style={{ position: 'relative' }}>
              <img src={item.imageUrl} alt="Feed item" style={{ height: '150px' }} />
              <button 
                onClick={() => handleDelete(item.id, item.imageUrl)}
                style={{ 
                  position: 'absolute', 
                  top: '5px', 
                  right: '5px', 
                  backgroundColor: 'rgba(255, 68, 102, 0.8)', 
                  border: 'none', 
                  color: 'white', 
                  width: '24px', 
                  height: '24px', 
                  cursor: 'pointer',
                  fontSize: '12px'
                }}
              >
                ✕
              </button>
            </div>
          ))}
          {items.length === 0 && <p style={{ color: '#888' }}>Belum ada foto di feed.</p>}
        </div>
      )}
    </div>
  );
};

export default SocialFeedManager;
