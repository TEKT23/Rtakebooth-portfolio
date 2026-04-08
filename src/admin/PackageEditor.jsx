import React, { useState, useEffect } from 'react';
import { fetchCollection, addDocument, updateDocument, removeDocument } from '../hooks/useFirestore';

const PackageEditor = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    prints: '',
    duration: '',
    popular: false,
    order: 1
  });

  useEffect(() => {
    loadPackages();
  }, []);

  const loadPackages = async () => {
    try {
      const data = await fetchCollection('packages', 'order');
      setPackages(data);
    } catch (err) {
      console.error('Error loading packages:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      if (editingId) {
        await updateDocument('packages', editingId, formData);
        setMessage('Paket berhasil diperbarui!');
      } else {
        await addDocument('packages', formData);
        setMessage('Paket baru berhasil ditambahkan!');
      }

      setFormData({ name: '', price: '', prints: '', duration: '', popular: false, order: packages.length + 1 });
      setEditingId(null);
      loadPackages();
      
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error('Error saving package:', err);
      setMessage('Gagal menyimpan paket.');
    }
  };

  const handleEdit = (pkg) => {
    setEditingId(pkg.id);
    setFormData({
      name: pkg.name,
      price: pkg.price,
      prints: pkg.prints,
      duration: pkg.duration,
      popular: pkg.popular || false,
      order: pkg.order || 1
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Hapus paket ini?')) return;
    try {
      await removeDocument('packages', id);
      loadPackages();
      setMessage('Paket dihapus.');
    } catch (err) {
      console.error('Error deleting package:', err);
    }
  };

  return (
    <div>
      <div className="admin-header">
        <h1>Kelola Paket Layanan</h1>
        <p>Atur daftar harga dan fasilitas photobooth Anda.</p>
      </div>

      <div className="admin-card">
        <h3>{editingId ? 'Edit Paket' : 'Tambah Paket Baru'}</h3>
        {message && <div className={`admin-toast ${message.includes('Gagal') ? 'error' : ''}`}>{message}</div>}
        
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div className="admin-form-group">
              <label>Nama Paket</label>
              <input 
                type="text" 
                className="admin-input" 
                value={formData.name} 
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="E.g. Paket Gaspol"
                required
              />
            </div>
            <div className="admin-form-group">
              <label>Harga (Teks)</label>
              <input 
                type="text" 
                className="admin-input" 
                value={formData.price} 
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                placeholder="E.g. Rp. 800.000"
                required
              />
            </div>
            <div className="admin-form-group">
              <label>Jumlah Print</label>
              <input 
                type="text" 
                className="admin-input" 
                value={formData.prints} 
                onChange={(e) => setFormData({...formData, prints: e.target.value})}
                placeholder="E.g. 100 Print"
                required
              />
            </div>
            <div className="admin-form-group">
              <label>Durasi</label>
              <input 
                type="text" 
                className="admin-input" 
                value={formData.duration} 
                onChange={(e) => setFormData({...formData, duration: e.target.value})}
                placeholder="E.g. 2 Jam"
                required
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '20px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', cursor: 'pointer' }}>
              <input 
                type="checkbox" 
                checked={formData.popular} 
                onChange={(e) => setFormData({...formData, popular: e.checked})}
              />
              Tandai sebagai Paket Populer
            </label>

            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', fontSize: '12px', color: '#888' }}>Urutan Tampil (Order)</label>
              <input 
                type="number" 
                className="admin-input" 
                value={formData.order} 
                onChange={(e) => setFormData({...formData, order: parseInt(e.target.value)})}
                style={{ width: '80px' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="submit" className="admin-btn admin-btn-primary">
              {editingId ? 'Update Paket' : 'Tambah Paket'}
            </button>
            {editingId && (
              <button 
                type="button" 
                className="admin-btn admin-btn-secondary"
                onClick={() => { setEditingId(null); setFormData({ name: '', price: '', prints: '', duration: '', popular: false, order: packages.length + 1 }); }}
              >
                Batal
              </button>
            )}
          </div>
        </form>
      </div>

      <h3>Daftar Paket</h3>
      {loading ? (
        <div className="admin-loading">Memuat paket...</div>
      ) : (
        <div className="admin-card" style={{ padding: '0' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #2a2a40' }}>
                <th style={{ padding: '15px' }}>Nama</th>
                <th style={{ padding: '15px' }}>Harga</th>
                <th style={{ padding: '15px' }}>Print</th>
                <th style={{ padding: '15px' }}>Status</th>
                <th style={{ padding: '15px' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {packages.map((pkg) => (
                <tr key={pkg.id} style={{ borderBottom: '1px solid #0f0f17' }}>
                  <td style={{ padding: '15px' }}>{pkg.name}</td>
                  <td style={{ padding: '15px' }}>{pkg.price}</td>
                  <td style={{ padding: '15px' }}>{pkg.prints}</td>
                  <td style={{ padding: '15px' }}>
                    {pkg.popular ? <span style={{ color: '#00ff88', fontSize: '10px' }}>⭐ POPULER</span> : '-'}
                  </td>
                  <td style={{ padding: '15px' }}>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button onClick={() => handleEdit(pkg)} className="admin-btn admin-btn-secondary" style={{ padding: '5px 10px', fontSize: '12px' }}>Edit</button>
                      <button onClick={() => handleDelete(pkg.id)} className="admin-btn admin-btn-danger" style={{ padding: '5px 10px', fontSize: '12px' }}>Hapus</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PackageEditor;
