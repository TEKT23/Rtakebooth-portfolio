import React from 'react';

const WhatsAppFAB = () => {
  return (
    <div style={{
      position: 'fixed',
      bottom: '30px',
      right: '30px',
      zIndex: 1000,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: '10px'
    }}>
      <a 
        href="https://wa.me/6281262771989" 
        target="_blank" 
        rel="noreferrer"
        className="pixel-button"
        style={{
          borderRadius: '0', 
          backgroundColor: '#25D366', // WhatsApp Green
          padding: '12px',
          boxShadow: '4px 4px 0 0 #075E54',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          animation: 'glow 2s infinite'
        }}
        title="Chat dengan RTAKE Support"
      >
        <svg 
          viewBox="0 0 24 24" 
          width="24" 
          height="24" 
          stroke="currentColor" 
          strokeWidth="2" 
          fill="none" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-14.7 8.38 8.38 0 0 1 3.8.9L21 3z"></path>
        </svg>
      </a>
      {/* Tooltip visible on hover would be a simple title */}
    </div>
  );
};

export default WhatsAppFAB;
