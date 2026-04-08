import React, { useState, useEffect } from 'react';
import { fetchCollection } from '../hooks/useFirestore';

const DashboardHome = () => {
  const [stats, setStats] = useState({
    gallery: 0,
    packages: 0,
    feed: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const gallery = await fetchCollection('gallery');
        const packages = await fetchCollection('packages');
        const feed = await fetchCollection('socialFeed');
        
        setStats({
          gallery: gallery.length,
          packages: packages.length,
          feed: feed.length
        });
      } catch (err) {
        console.error('Error loading stats:', err);
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  return (
    <div>
      <div className="admin-header">
        <h1>Dashboard</h1>
        <p>Selamat datang di panel kontrol RTAKEBOOTH.</p>
      </div>

      {loading ? (
        <div className="admin-loading">
          <div className="admin-spinner"></div>
          Memuat data...
        </div>
      ) : (
        <div className="admin-stats-grid">
          <div className="admin-stat-card">
            <div className="stat-number">{stats.gallery}</div>
            <div className="stat-label">Foto Galeri</div>
          </div>
          <div className="admin-stat-card">
            <div className="stat-number">{stats.packages}</div>
            <div className="stat-label">Paket Layanan</div>
          </div>
          <div className="admin-stat-card">
            <div className="stat-number">{stats.feed}</div>
            <div className="stat-label">Postingan Feed</div>
          </div>
        </div>
      )}

      <div className="admin-card">
        <h3>Instruksi Cepat</h3>
        <p style={{ fontSize: '14px', color: '#888', lineHeight: '1.6' }}>
          Gunakan menu di sebelah kiri untuk mengelola konten website Anda:<br />
          - <strong>Edit Hero:</strong> Ubah teks utama dan gambar latar di halaman depan.<br />
          - <strong>Galeri:</strong> Tambah atau hapus foto-foto hasil photobooth.<br />
          - <strong>Paket:</strong> Update harga dan detail paket layanan.<br />
          - <strong>Social Feed:</strong> Kelola foto di bagian "Ikuti Keseruannya".
        </p>
      </div>
    </div>
  );
};

export default DashboardHome;
