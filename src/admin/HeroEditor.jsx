import React, { useState, useEffect } from 'react';
import { fetchDocument, saveDocument, uploadImage } from '../hooks/useFirestore';

const HeroEditor = () => {
  const [hero, setHero] = useState({
    heading: '',
    subheading: '',
    badge: '',
    backgroundImage: ''
  });
  const [newImage, setNewImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const loadHero = async () => {
      try {
        const data = await fetchDocument('siteContent', 'hero');
        if (data) setHero(data);
      } catch (err) {
        console.error('Error loading hero:', err);
      } finally {
        setLoading(false);
      }
    };
    loadHero();
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    try {
      let imageUrl = hero.backgroundImage;
      
      if (newImage) {
        imageUrl = await uploadImage(newImage);
      }

      const updatedHero = { ...hero, backgroundImage: imageUrl };
      await saveDocument('siteContent', 'hero', updatedHero);
      setHero(updatedHero);
      setNewImage(null);
      setPreview(null);
      setMessage('Hero section berhasil diperbarui!');
      
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error('Error saving hero:', err);
      setMessage('Gagal menyimpan perubahan.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="admin-loading">Memuat...</div>;

  return (
    <div>
      <div className="admin-header">
        <h1>Edit Hero Section</h1>
        <p>Atur tampilan utama website Anda.</p>
      </div>

      <div className="admin-card">
        {message && <div className={`admin-toast ${message.includes('Gagal') ? 'error' : ''}`}>{message}</div>}
        
        <form onSubmit={handleSave}>
          <div className="admin-form-group">
            <label>Badge Text</label>
            <input 
              type="text" 
              className="admin-input" 
              value={hero.badge} 
              onChange={(e) => setHero({...hero, badge: e.target.value})}
              placeholder="E.g. LIVE PREVIEW TERSEDIA"
            />
          </div>

          <div className="admin-form-group">
            <label>Heading Utama</label>
            <input 
              type="text" 
              className="admin-input" 
              value={hero.heading} 
              onChange={(e) => setHero({...hero, heading: e.target.value})}
              required
            />
          </div>

          <div className="admin-form-group">
            <label>Subheading</label>
            <textarea 
              className="admin-textarea" 
              value={hero.subheading} 
              onChange={(e) => setHero({...hero, subheading: e.target.value})}
            />
          </div>

          <div className="admin-form-group">
            <label>Gambar Background</label>
            <div className="admin-upload-area">
              <input type="file" accept="image/*" onChange={handleImageChange} />
              <div className="upload-icon">📷</div>
              <div className="upload-text">Klik atau tarik gambar untuk mengganti background</div>
            </div>
            
            {(preview || hero.backgroundImage) && (
              <div style={{ marginTop: '15px' }}>
                <p style={{ fontSize: '12px', marginBottom: '5px' }}>Preview:</p>
                <img src={preview || hero.backgroundImage} alt="Preview" className="admin-image-preview" />
              </div>
            )}
          </div>

          <button type="submit" className="admin-btn admin-btn-primary" disabled={saving}>
            {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default HeroEditor;
