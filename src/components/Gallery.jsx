import React from 'react';
import { useCollection } from '../hooks/useFirestore';

const Gallery = () => {
  const { data, loading } = useCollection('gallery', 'createdAt');

  // Fallback data
  const fallbackImages = [
    { imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAulWLN5yfa6Y0tTWgZC9fW0N7jb95-GDxfLbFERyQTSWF4h5k2u32nbk-Xd57lZfHHTDb6lxcGwB-787yr38-dnf3Mi5lrn6k_-caP__rgt6VIae5hRbxz4nVgqV2Y6e5Lm06fPF8LcB1TRzBZxZNPz3BRuT2KLMZvE5rcpi3gQnhMUX8gsDYkI6WavoJjaIMVIXATIkuknLGOqctc0-LqTs-lvjdf1VcbU8WHS4CoV-QZ8Fw1dVWsNfhiqu5YU7-cRR3_AR0wVAY', title: 'Modern B&W Prints', size: 'large' },
    { imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChf814BkgqJ5CNozFDTFwhwkqhmoTs1iOF0tWUcAd3GI_JdV_eH2smMzxsCsIgdQgx5SFRqCMnWZmu70-WgVBk6av4ZkRabRYBuIBoC88NUZxbRLGDrxbZe_XFFdmtNt-XmrWvmar29WScm1lpI-bc9HecJOrAIW9i-KWQcxHDk1MPP6leT0xr27BFx7c6i4zxMszv-Xu6Mo85UPY5BtI7CM-1J91fafVhCpWUoJV72umh78dw0eVIfRdEZ8cqZmNa9dE23AdRxIA', title: 'Custom Templates', size: 'small' },
    { imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqTOuoFKsbs18saAG21TE0_WI4ueEpIU-YCEjBgDxpzGpIBEFRzPIDLNiC0Gey_tgl_-PT098mZUrVpzD3016GN_Xw3luKbvMlFuv7XuZxnkmzy6maXAi-hEjMhB0f0NgIz4FZyYCpNCrfdY47Uo2BySwj_HA_C_XidEMX1_abZWqxF47tbukxJ9FBrguQKsqvAirfdf8QjC4GU-x9vekDui0ZwQQl73UxnEanUHrpOwNBE7IjHCIjZOmffFl9Q1ziRIFgtolhj9w', title: 'Luxury Backdrops', size: 'small' },
    { imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZLceD4t-GH_NmobnIv9BEew23OMdO6Pc5DYhjQ1u51ZnoE8ixMxE1SU1TXSOAh7FF8F8vGOL1ISRCtzJG7nyZDUami_Q3EfBJo1-gsxB_QrLwThLqJGHiaEJXotVhbjec4uP0Zr3qZj3nrw4a9CF7gKeY9Nk0s9tw0VPe14hSM2k9RgU6PSuoWNhRHCtEAl6WUE6e9HsoD87KBoIS8loVT37QRS4SCy6Hd94cIjGIr7y1jacr6aL4jmXSjDNh8tDK0q78cS5y01c', title: 'Corporate Events', size: 'large' },
  ];

  const images = data.length > 0 ? [...data].reverse() : fallbackImages;

  if (loading && data.length === 0) return null;

  return (
    <section id="gallery" style={{ backgroundColor: 'var(--bg)' }}>
      <div className="container">
        <h2 className="section-title">Galeri</h2>

        <div className="bento-grid">
          {images.map((img, i) => (
            <div 
              key={i} 
              className={`bento-item ${img.size}`}
              style={{
                position: 'relative',
                overflow: 'hidden',
                border: '4px solid var(--primary)',
                cursor: 'pointer'
              }}
            >
              <img 
                src={img.imageUrl} 
                alt={img.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.5s ease',
                  display: 'block'
                }}
                onMouseOver={(e) => e.target.style.transform = 'scale(1.1) rotate(1deg)'}
                onMouseOut={(e) => e.target.style.transform = 'scale(1) rotate(0deg)'}
              />
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                padding: '20px',
                background: 'linear-gradient(to top, rgba(139, 26, 43, 0.9), transparent)',
                transform: 'translateY(100%)',
                transition: 'transform 0.3s ease',
                pointerEvents: 'none'
              }} className="item-caption">
                <p className="pixel-text" style={{ fontSize: '10px', color: 'white' }}>{img.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .bento-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          grid-auto-rows: 250px;
          gap: 20px;
        }
        .bento-item.large { grid-column: span 2; }
        .bento-item.small { grid-column: span 1; }
        
        .bento-item:hover .item-caption { transform: translateY(0) !important; }

        @media (max-width: 768px) {
          .bento-grid { grid-template-columns: 1fr; grid-auto-rows: 200px; }
          .bento-item.large { grid-column: span 1; }
        }
      `}</style>
    </section>
  );
};

export default Gallery;
