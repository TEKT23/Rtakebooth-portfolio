import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: 'var(--bg)',
      color: 'white',
      padding: '80px 0 40px',
      borderTop: '4px solid var(--primary)',
      marginTop: '50px'
    }}>
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h2 className="pixel-text" style={{ color: 'var(--accent)', fontSize: '1.5rem', marginBottom: '1.5rem' }}>RTAKEBOOTH</h2>
            <p style={{ maxWidth: '400px', fontSize: '14px', color: 'var(--text-muted)' }}>
              Menghadirkan kenangan digital dan fisik terbaik untuk momen paling berharga Anda sejak 2025.
            </p>
          </div>
          
          <div className="footer-nav">
            <h4 className="pixel-text" style={{ fontSize: '12px', marginBottom: '1.5rem' }}>Navigasi</h4>
            <ul style={{ listStyle: 'none' }}>
              <li><a href="#gallery">Galeri</a></li>
              <li><a href="#packages">Paket</a></li>
              <li><a href="#how-it-works">Cara Kerja</a></li>
              <li><a href="https://wa.me/6281262771989">Kontak</a></li>
            </ul>
          </div>
          
          <div className="footer-social">
            <h4 className="pixel-text" style={{ fontSize: '12px', marginBottom: '1.5rem' }}>Ikuti Kami</h4>
            <div style={{ display: 'flex', gap: '15px' }}>
              <a href="https://wa.me/6281262771989" target="_blank" rel="noreferrer" className="pixel-button accent" style={{ padding: '8px' }}>
                WA
              </a>
              <a href="https://www.instagram.com/rtakebooth?igsh=bWs3emFuYnc3bmpl" target="_blank" rel="noreferrer" className="pixel-button accent" style={{ padding: '8px' }}>
                IG
              </a>
            </div>
          </div>
        </div>
        
        <div style={{
          marginTop: '60px',
          paddingTop: '30px',
          borderTop: '1px solid rgba(255,255,255,0.1)',
          textAlign: 'center',
          fontSize: '12px',
          color: 'var(--text-muted)'
        }}>
          <p>© 2025 RTAKEBOOTH. Seluruh hak cipta dilindungi.</p>
        </div>
      </div>
      
      <style>{`
        .footer-content {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 40px;
        }
        .footer-nav ul li { margin-bottom: 10px; font-family: 'Space Mono', monospace; font-size: 14px; }
        .footer-nav ul li a:hover { color: var(--accent); }
        
        @media (max-width: 768px) {
          .footer-content { flex-direction: column; text-align: center; }
          .footer-brand { margin: 0 auto; }
          .footer-social div { justify-content: center; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
