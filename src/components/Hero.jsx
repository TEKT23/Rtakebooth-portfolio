import React from 'react';
import { useDocument } from '../hooks/useFirestore';

const Hero = () => {
  const { data, loading } = useDocument('siteContent', 'hero');

  // Fallback data
  const hero = data || {
    badge: 'LIVE PREVIEW TERSEDIA',
    heading: 'Abadikan Momen Terbaikmu Bersama RTAKEBOOTH',
    subheading: 'Pengalaman photobooth premium untuk pernikahan, pesta, dan acara kantor. Lighting profesional bertemu dengan kepuasan instan.',
    backgroundImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDo2iZB3UoCJPxc4fZ1BTMlKv2vXpg9kBgLAhZ-t0j8u-Pz8bcOB5DTzMmi-di5fsUJ5Z7IK2FxJqZ5zNs07LMw9YCQHNMN0ozC5c5s3AE6SwKuzVSfXvq6z2CN9dhXhe3UeOFQ6Q2GD-5oduJxFewfQ0qRHM7m8MXAei3P_q-QCD5v1sXm836lI2XgXczcXbnJ4vDLIfG-aiKnJ7CB08b-smfnI-o8BsjokWoP_BpC9gj9mRG7UxvGRGl3JtBVIipV8hyDryMvkF0'
  };

  if (loading && !data) return <div style={{ height: '100vh', backgroundColor: 'var(--bg)' }} />;

  return (
    <header style={{
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      textAlign: 'center'
    }}>
      {/* Background Image with Overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: `url('${hero.backgroundImage}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'brightness(0.3)',
        zIndex: 1
      }} />
      
      {/* Content Container */}
      <div className="container" style={{ position: 'relative', zIndex: 10, maxWidth: '900px' }}>
        <p className="pixel-text" style={{ 
          fontSize: '12px', 
          color: 'var(--accent)', 
          marginBottom: '20px',
          animation: 'glitch 3s infinite'
        }}>
          {hero.badge}
        </p>

        <h1 className="pixel-text" style={{ 
          fontSize: 'clamp(1.5rem, 5vw, 3rem)', 
          lineHeight: '1.2', 
          color: 'white',
          marginBottom: '30px',
          textShadow: '4px 4px 0px var(--primary)'
        }}>
          {hero.heading.split('RTAKEBOOTH')[0]}
          <span style={{ color: 'var(--accent)' }}>RTAKEBOOTH</span>
          {hero.heading.split('RTAKEBOOTH')[1]}
        </h1>

        <p style={{ 
          fontSize: '18px', 
          color: 'rgba(255,255,255,0.8)', 
          marginBottom: '40px',
          fontFamily: 'Space Mono',
          maxWidth: '600px',
          margin: '0 auto 40px'
        }}>
          {hero.subheading}
        </p>

        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="https://wa.me/6281262771989" className="pixel-button">
            Cek Ketersediaan
          </a>
          <a href="#packages" className="pixel-button secondary">
            Lihat Paket
          </a>
        </div>
      </div>

      {/* Retro Grid Background Effect */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        height: '200px',
        background: 'linear-gradient(to top, var(--bg), transparent)',
        zIndex: 5
      }} />
    </header>
  );
};

export default Hero;
