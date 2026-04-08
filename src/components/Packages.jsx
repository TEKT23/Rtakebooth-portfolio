import React from 'react';
import { useCollection } from '../hooks/useFirestore';

const Packages = () => {
  const { data, loading } = useCollection('packages', 'order');

  // Fallback data
  const fallbackPackages = [
    {
      name: 'Gaspol',
      price: 'Rp. 800.000',
      prints: '100 Print',
      duration: '2 Jam',
      popular: false
    },
    {
      name: 'Gokil',
      price: 'Rp. 1.200.000',
      prints: '150 Print',
      duration: '2 Jam',
      popular: false
    },
    {
      name: 'Gajian',
      price: 'Rp. 1.500.000',
      prints: 'UNLIMITED Print',
      duration: '2 Jam',
      popular: true
    },
    {
      name: 'Gembira',
      price: 'Rp. 2.000.000',
      prints: 'UNLIMITED Print',
      duration: '3 Jam',
      popular: false
    }
  ];

  const packages = data.length > 0 ? data : fallbackPackages;

  if (loading && data.length === 0) return null;

  return (
    <section id="packages" style={{ backgroundColor: 'var(--bg-alt)' }}>
      <div className="container">
        <h2 className="section-title">Paket</h2>
        
        <div className="package-grid">
          {packages.map((pkg, i) => (
            <div 
              key={i} 
              className={`package-card ${pkg.popular ? 'featured' : ''}`}
            >
              {pkg.popular && <div className="badge">POPULER</div>}
              <h3 className="pixel-text">{pkg.name}</h3>
              <p className="price">{pkg.price}</p>
              
              <ul className="features">
                <li><span className="dot"></span> {pkg.prints}</li>
                <li><span className="dot"></span> Durasi {pkg.duration}</li>
                <li><span className="dot"></span> Design by req</li>
                <li><span className="dot"></span> Free fun property</li>
                <li><span className="dot"></span> Free paper frame</li>
                <li><span className="dot"></span> Soft file + GIF</li>
                <li><span className="dot"></span> Free backdrop</li>
                <li><span className="dot"></span> Crew stand by</li>
                <li><span className="dot"></span> Size 2r/PostCard</li>
              </ul>
              
              <a href="https://wa.me/6281262771989" className={`pixel-button ${pkg.popular ? '' : 'secondary'}`}>
                Pesan Paket
              </a>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .package-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
        }
        .package-card {
          background-color: var(--surface);
          border: 4px solid var(--text);
          padding: 40px 30px;
          text-align: center;
          position: relative;
          transition: transform 0.3s ease;
        }
        .package-card:hover { transform: translateY(-10px); }
        .package-card.featured {
          border-color: var(--accent);
          box-shadow: 8px 8px 0 0 var(--accent);
        }
        .package-card h3 { font-size: 18px; margin-bottom: 15px; color: var(--accent); }
        .package-card.featured h3 { color: white; }
        .price { 
          font-family: 'Press Start 2P', cursive;
          font-size: 14px; 
          margin-bottom: 30px; 
          color: white; 
          background-color: var(--primary);
          padding: 10px;
          display: inline-block;
        }
        .features { 
          list-style: none; 
          margin-bottom: 30px; 
          text-align: left;
          font-family: 'Space Mono', monospace;
          font-size: 13px;
        }
        .features li { margin-bottom: 10px; display: flex; align-items: flex-start; gap: 10px; }
        .dot { width: 8px; height: 8px; background-color: var(--accent); margin-top: 6px; flex-shrink: 0; }
        .badge {
          position: absolute;
          top: -15px;
          left: 50%;
          transform: translateX(-50%);
          background-color: var(--accent);
          color: black;
          padding: 5px 15px;
          font-family: 'Press Start 2P', cursive;
          font-size: 10px;
          font-weight: bold;
        }
        @media (max-width: 768px) {
          .package-card { padding: 30px 20px; }
        }
      `}</style>
    </section>
  );
};

export default Packages;
