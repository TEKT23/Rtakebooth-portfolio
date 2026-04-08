import React from 'react';

const HowItWorks = () => {
  const steps = [
    {
      id: '01',
      title: 'Pesan',
      desc: 'Pilih tanggal dan paket online dalam hitungan detik.',
      icon: 'icon-calendar'
    },
    {
      id: '02',
      title: 'Setup',
      desc: 'Kami datang lebih awal untuk menyiapkan segalanya untukmu.',
      icon: 'icon-tools'
    },
    {
      id: '03',
      title: 'Foto!',
      desc: 'Ambil properti, bergaya, dan biarkan kesenangan dimulai.',
      icon: 'icon-camera'
    },
    {
      id: '04',
      title: 'Selesai',
      desc: 'Cetak kualitas tinggi instan dan file digital dibagikan.',
      icon: 'icon-bolt'
    }
  ];

  return (
    <section id="how-it-works" style={{ backgroundColor: 'var(--bg)' }}>
      <div className="container">
        <h2 className="section-title">Cara Kerja</h2>
        
        <div className="steps-container">
          {steps.map((step, i) => (
            <div key={i} className="step-card">
              <div className="step-number pixel-text">{step.id}</div>
              <h3 className="step-title pixel-text">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .steps-container {
          display: flex;
          justify-content: space-between;
          gap: 30px;
          position: relative;
        }
        .step-card {
          flex: 1;
          text-align: center;
          padding: 30px;
          border: 4px solid var(--primary);
          background-color: var(--surface);
          position: relative;
        }
        .step-number {
          font-size: 24px;
          color: var(--accent);
          margin-bottom: 20px;
        }
        .step-title {
          font-size: 14px;
          margin-bottom: 15px;
          color: white;
        }
        .step-desc {
          font-family: 'Space Mono', monospace;
          font-size: 13px;
          color: var(--text-muted);
        }
        @media (max-width: 768px) {
          .steps-container { flex-direction: column; }
          .step-card { margin-bottom: 20px; }
        }
      `}</style>
    </section>
  );
};

export default HowItWorks;
