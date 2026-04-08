import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { title: 'Galeri', href: '#gallery' },
    { title: 'Paket', href: '#packages' },
    { title: 'Cara Kerja', href: '#how-it-works' },
  ];

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 100,
      backgroundColor: 'rgba(10, 10, 15, 0.8)',
      backdropFilter: 'blur(10px)',
      borderBottom: '4px solid var(--primary)',
      padding: '1.2rem 2rem'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <a href="/" className="pixel-text" style={{ 
          fontSize: '1.2rem', 
          color: 'var(--accent)', 
          letterSpacing: '-1px' 
        }}>
          RTAKEBOOTH
        </a>

        {/* Desktop Links */}
        <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }} className="desktop-nav">
          {navLinks.map((link) => (
            <a key={link.title} href={link.href} style={{ 
              fontSize: '12px', 
              fontWeight: '600', 
              fontFamily: 'Space Mono',
              textTransform: 'uppercase'
            }}>
              {link.title}
            </a>
          ))}
          <a href="https://wa.me/6281262771989" target="_blank" rel="noreferrer" className="pixel-button" style={{ 
            fontSize: '10px', 
            padding: '10px 15px' 
          }}>
            Pesan Sekarang
          </a>
        </div>

        {/* Mobile Menu Toggle (Simplified) */}
        <div className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} style={{ display: 'none', cursor: 'pointer' }}>
          <div style={{ width: '20px', height: '4px', backgroundColor: 'var(--text)', marginBottom: '4px' }} />
          <div style={{ width: '20px', height: '4px', backgroundColor: 'var(--text)', marginBottom: '4px' }} />
          <div style={{ width: '20px', height: '4px', backgroundColor: 'var(--text)' }} />
        </div>
      </div>
      
      {/* CSS and Responsive styles inside the component for simplicity */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
