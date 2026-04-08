import React, { useEffect, useState } from 'react';

const TetrisBackground = () => {
  const [blocks, setBlocks] = useState([]);
  const colors = ['#00e5ff', '#ffd600', '#aa00ff', '#00ff88', '#ff3d00', '#ff9100', '#2979ff'];
  const shapes = [
    [[1, 1], [1, 1]], // O
    [[1, 1, 1, 1]], // I
    [[0, 1, 0], [1, 1, 1]], // T
    [[1, 1, 0], [0, 1, 1]], // Z
    [[0, 1, 1], [1, 1, 0]], // S
    [[1, 0, 0], [1, 1, 1]], // L
    [[0, 0, 1], [1, 1, 1]], // J
  ];

  useEffect(() => {
    const generateBlock = () => {
      const id = Math.random();
      const color = colors[Math.floor(Math.random() * colors.length)];
      const shape = shapes[Math.floor(Math.random() * shapes.length)];
      const left = Math.random() * 95;
      const duration = 10 + Math.random() * 20;
      const delay = Math.random() * 5;
      const size = 15 + Math.random() * 20;

      const newBlock = { id, color, shape, left, duration, delay, size };
      setBlocks((prev) => [...prev.slice(-15), newBlock]);
    };

    const interval = setInterval(generateBlock, 3000);
    for(let i=0; i<8; i++) generateBlock(); // Initial blocks

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: 0,
      overflow: 'hidden',
      opacity: 0.2
    }}>
      {blocks.map((block) => (
        <div
          key={block.id}
          style={{
            position: 'absolute',
            top: -100,
            left: `${block.left}%`,
            animation: `falling ${block.duration}s linear ${block.delay}s infinite`,
            display: 'grid',
            gridTemplateColumns: `repeat(${block.shape[0].length}, 1fr)`,
            gap: '2px',
            width: `${block.size * block.shape[0].length}px`
          }}
        >
          {block.shape.flat().map((cell, i) => (
            <div
              key={i}
              style={{
                width: `${block.size}px`,
                height: `${block.size}px`,
                backgroundColor: cell ? block.color : 'transparent',
                border: cell ? '2px solid rgba(0,0,0,0.3)' : 'none',
                boxSizing: 'border-box'
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default TetrisBackground;
