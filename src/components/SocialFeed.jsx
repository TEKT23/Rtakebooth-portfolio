import React from 'react';
import { useCollection } from '../hooks/useFirestore';

const SocialFeed = () => {
  const { data, loading } = useCollection('socialFeed', 'order');

  // Fallback data
  const fallbackImages = [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAHvPeaMRVU6Zkawe9obboha2WzOjTaZcBFHeZ17b8KAXfkbeM1QcQVPBSeFxVSyrnJA15P7anKKwcWoJ06a5VQbjoCN_qsqhOSluhiCmpe2O5k_wi3NquO4JSnl7O0wg5rV1Ppnf4ZCfQmwCxFoi7VUIon4m_FmgDFMVX874MQrFiPnFQIheEH_fa_uMQA-9nNnTKsnBbw_7u5E0i_Evt8oytl1--JwrzxnIZZ8-0J_0Gv3hD25gh7c6rUW2FZLiu9huM7tKVo_-E',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBfiGtK-j14nt5hfWHPRLckenRi-4FAiO6ropiCEQ8QTXRa0Edi7MJGi8x0dWRPbqy-IWmb6zd5rMsDJQWGOpJgL5oE2YSJHxnDt3j4uSJwxZjjTPGR93il8eGSdg6ymKKjSHlT0zYBTZZG_GYmTpoFHvmE4RtNJHW2PxXBL-C1aJ9S1BFDO1OiKGamRxl2uD08IEuJV9Q1Wb9v0x7Xe1SGvsCwkv8tX7ImQtejMxbs0jWu3wBeOpN8fN0eK9j6ZqUL0l5Y9MNe57g',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCABCvkno3LmvepTjdjyaUscIJ4d7IkqeOeMMGgeGFqYkcKuk6W7ZwVM0nRyGeDkEdPFKuXG9Ou5pDxV60td3OlaFa-vKeGFVy1_yArpUZcAKpkM59ezCAGrUu35lpIrZbEbbrXzA9Xbnpm6meENRWDyTotiEOakXuTxfdU_WpmRF27nx5pmKIMdf6TmUq7lZ_gydiNZTDgX7njSLS32VayU8j2UfxV-_oxofPYGE1sGSrHg5o9WixW2oK8XeoevSyquT_fNt-iNjA',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDO5qtrY5qZHHZPzcwNaAMu0VXh1j6n4un9lp70Gye4cBCyGOw6Gp50Nl4hBfnJAau5yVpwzU1OzxnaQKWLhWuuJVUz_sVbDkZHe5v2EpEa6i3hrNeOJWyLJtxrA93HbJuUKiNsMuZmdL15nepxgxPrqSWYpL6mZYB2GyZz-wWU6bIb04uD3Qe9QHJO5nh_eQ9EqA275rMakfQNKZxr4AKi0P45KqcQnwgBQtkPUChdljQ3n9mK0uSZ-MsQeur1Il3sFUqkgcX1M1s',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC_iCaI3qEaeXqtBSLs-j4mUTU41fhiESmLxYsSebTEnlqp0WU_MqcNVEy0kbXikoBPOc5fuWTfjYDJDwFddBuf1JS9mpH5n6nsasID60Qh1KzrkXWlSLoEBHcSBv2YaSZCxDUdSE7zmqWip9ZpTj7Y2n54PzF3k-MXJMndIraSPJmXTF-wpSP6_6y-E4_t65CR9MmyOAkNAw24rtfq7dj3UYLYE_m71NgtJAbAqFkeAUGBaIHUOHG1ikElAx9J8LLpXANAqWLbFic'
  ];

  const images = data.length > 0 ? data.map(item => item.imageUrl) : fallbackImages;

  if (loading && data.length === 0) return null;

  return (
    <section id="social" style={{ backgroundColor: 'var(--bg-alt)' }}>
      <div className="container">
        <h2 className="section-title">Ikuti Keseruannya</h2>
        <p style={{ textAlign: 'center', marginBottom: '40px', fontFamily: 'Space Mono', color: 'var(--text-muted)' }}>
          Lihat aktivitas terbaru kami di Instagram <span style={{ color: 'var(--accent)' }}>@RTAKEBOOTH</span>
        </p>

        <div className="insta-grid">
          {images.map((src, i) => (
            <div key={i} className="insta-item">
              <img src={src} alt={`Instagram feed ${i}`} />
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <a href="https://www.instagram.com/rtakebooth?igsh=bWs3emFuYnc3bmpl" target="_blank" rel="noreferrer" className="pixel-button accent">
            Kunjungi Profil Kami
          </a>
        </div>
      </div>

      <style>{`
        .insta-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 15px;
        }
        .insta-item {
          aspect-ratio: 1;
          overflow: hidden;
          border: 2px solid var(--primary);
          transition: transform 0.3s ease;
        }
        .insta-item:hover { transform: scale(1.05); border-color: var(--accent); }
        .insta-item img { width: 100%; height: 100%; object-fit: cover; display: block; }
        
        @media (max-width: 992px) { .insta-grid { grid-template-columns: repeat(3, 1fr); } }
        @media (max-width: 576px) { .insta-grid { grid-template-columns: repeat(2, 1fr); } }
      `}</style>
    </section>
  );
};

export default SocialFeed;
