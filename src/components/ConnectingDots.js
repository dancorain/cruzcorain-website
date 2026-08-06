'use client';
import { useEffect, useRef } from 'react';

const StaticWebDots = ({ dotCount = 40, maxDistance = 180, dotColor = 'rgba(0, 0, 0, 0.6)', lineColor = 'rgba(0, 0, 0, 0.3)', dotSize = 3 }) => {
  const canvasRef = useRef(null);
  const dotsRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width, height;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      width = canvas.width = rect.width * window.devicePixelRatio;
      height = canvas.height = rect.height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      canvas.style.width = rect.width + 'px';
      canvas.style.height = rect.height + 'px';
    };

    // Initialize static dots in a more structured pattern
    const initDots = () => {
      dotsRef.current = [];
      const canvasWidth = canvas.offsetWidth || window.innerWidth;
      const canvasHeight = canvas.offsetHeight || window.innerHeight;
      
      // Create a more distributed pattern
      const cols = Math.ceil(Math.sqrt(dotCount * (canvasWidth / canvasHeight)));
      const rows = Math.ceil(dotCount / cols);
      const spacingX = canvasWidth / (cols + 1);
      const spacingY = canvasHeight / (rows + 1);
      
      for (let i = 0; i < dotCount; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        
        // Add some random offset to make it more organic
        const baseX = (col + 1) * spacingX;
        const baseY = (row + 1) * spacingY;
        const offsetX = (Math.random() - 0.5) * spacingX * 0.4;
        const offsetY = (Math.random() - 0.5) * spacingY * 0.4;
        
        dotsRef.current.push({
          x: baseX + offsetX,
          y: baseY + offsetY,
          size: dotSize + Math.random() * 2,
        });
      }
    };

    // Draw extensive web connections
    const drawWebConnections = () => {
      const dots = dotsRef.current;
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1.2;
      ctx.lineCap = 'round';

      // Connect each dot to nearby dots
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            // Calculate opacity based on distance - closer = more opaque
            const opacity = (1 - distance / maxDistance) * 0.4;
            
            // Create gradient for better visual effect
            const gradient = ctx.createLinearGradient(dots[i].x, dots[i].y, dots[j].x, dots[j].y);
            gradient.addColorStop(0, `rgba(0, 0, 0, ${opacity})`);
            gradient.addColorStop(0.5, `rgba(0, 0, 0, ${opacity * 0.8})`);
            gradient.addColorStop(1, `rgba(0, 0, 0, ${opacity})`);
            
            ctx.strokeStyle = gradient;
            ctx.globalAlpha = 1;
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.stroke();
          }
        }
        
        // Also draw some longer connections for web effect
        for (let j = 0; j < dots.length; j++) {
          if (i !== j) {
            const dx = dots[i].x - dots[j].x;
            const dy = dots[i].y - dots[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            // Add some longer, more sparse connections
            if (distance < maxDistance * 1.5 && Math.random() < 0.15) {
              const opacity = (1 - distance / (maxDistance * 1.5)) * 0.15;
              ctx.strokeStyle = `rgba(0, 0, 0, ${opacity})`;
              ctx.lineWidth = 0.8;
              ctx.globalAlpha = 1;
              ctx.beginPath();
              ctx.moveTo(dots[i].x, dots[i].y);
              ctx.lineTo(dots[j].x, dots[j].y);
              ctx.stroke();
            }
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    // Draw static dots
    const drawDots = () => {
      ctx.fillStyle = dotColor;
      dotsRef.current.forEach(dot => {
        // Add subtle glow effect
        const gradient = ctx.createRadialGradient(dot.x, dot.y, 0, dot.x, dot.y, dot.size * 2);
        gradient.addColorStop(0, dotColor);
        gradient.addColorStop(0.7, dotColor.replace('0.6', '0.4'));
        gradient.addColorStop(1, dotColor.replace('0.6', '0'));
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.size * 1.5, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw solid center
        ctx.fillStyle = dotColor;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    // Draw the static web pattern
    const drawWeb = () => {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.offsetWidth || width, canvas.offsetHeight || height);
      
      drawWebConnections();
      drawDots();
    };

    // Setup
    const handleResize = () => {
      resizeCanvas();
      initDots();
      drawWeb();
    };

    window.addEventListener('resize', handleResize);
    
    resizeCanvas();
    initDots();
    drawWeb();

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [dotCount, maxDistance, dotColor, lineColor, dotSize]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ 
        background: 'transparent',
        zIndex: 1
      }}
    />
  );
};

export default StaticWebDots;
