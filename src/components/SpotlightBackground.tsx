import React, { useEffect, useRef } from 'react';

export const SpotlightBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  // Refs for the organic fluid blobs
  const mesh1Ref = useRef<HTMLDivElement | null>(null);
  const mesh2Ref = useRef<HTMLDivElement | null>(null);
  const mesh3Ref = useRef<HTMLDivElement | null>(null);
  const mesh4Ref = useRef<HTMLDivElement | null>(null);

  const mouseRef = useRef({ 
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 500, 
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 300, 
    targetX: typeof window !== 'undefined' ? window.innerWidth / 2 : 500, 
    targetY: typeof window !== 'undefined' ? window.innerHeight / 2 : 300,
    normalizedX: 0,
    normalizedY: 0
  });

  const scrollRef = useRef({
    current: typeof window !== 'undefined' ? window.scrollY : 0,
    target: typeof window !== 'undefined' ? window.scrollY : 0
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
      mouseRef.current.normalizedX = (e.clientX / window.innerWidth) * 2 - 1; // -1 to 1
      mouseRef.current.normalizedY = (e.clientY / window.innerHeight) * 2 - 1; // -1 to 1
    };

    const handleScroll = () => {
      scrollRef.current.target = window.scrollY;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Initial read
    handleScroll();

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const render = (time: number) => {
      // 1. Interpolation for fluid inertia (Magnetic feel)
      const t = time * 0.0002; // Slow time scale for liquid feel
      
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.04;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.04;
      scrollRef.current.current += (scrollRef.current.target - scrollRef.current.current) * 0.05;

      const sy = scrollRef.current.current;
      const mx = mouseRef.current.normalizedX;
      const my = mouseRef.current.normalizedY;
      
      // Calculate "Room" factor to shift atmosphere based on scroll depth
      const room = sy / (typeof window !== 'undefined' ? window.innerHeight : 1000);

      // 2. Animate organic blobs (Liquid Silk / Colored Smoke / Aurora)
      if (mesh1Ref.current) {
        // Magenta dominant aura
        const x = Math.sin(t * 0.8) * 15 + mx * 20; // vw
        const y = Math.cos(t * 1.1) * 15 + my * 20 - (sy * 0.1); // vh (Parallax)
        const rot = t * 10;
        const scale = 1 + Math.sin(t * 1.5) * 0.1;
        mesh1Ref.current.style.transform = `translate(-50%, -50%) translate3d(${x}vw, ${y}vh, 0) rotate(${rot}deg) scale(${scale})`;
        mesh1Ref.current.style.filter = `blur(120px) hue-rotate(${room * 15}deg)`;
      }

      if (mesh2Ref.current) {
        // Emerald depth aura
        const x = Math.cos(t * 0.6) * 20 + mx * -15;
        const y = Math.sin(t * 0.9) * 20 + my * -15 - (sy * 0.25); // Stronger parallax
        const rot = t * -8;
        const scale = 1 + Math.cos(t * 1.2) * 0.15;
        mesh2Ref.current.style.transform = `translate(-50%, -50%) translate3d(${x}vw, ${y}vh, 0) rotate(${rot}deg) scale(${scale})`;
        mesh2Ref.current.style.filter = `blur(140px) hue-rotate(${room * -10}deg)`;
      }

      if (mesh3Ref.current) {
        // Gold highlight
        const x = Math.sin(t * 1.2) * 10 + mx * 10;
        const y = Math.cos(t * 1.3) * 10 + my * 10 - (sy * 0.05);
        const rot = t * 20;
        const scale = 1 + Math.sin(t * 2) * 0.2;
        mesh3Ref.current.style.transform = `translate(-50%, -50%) translate3d(${x}vw, ${y}vh, 0) rotate(${rot}deg) scale(${scale})`;
        mesh3Ref.current.style.filter = `blur(100px) hue-rotate(${room * 20}deg)`;
      }

      if (mesh4Ref.current) {
        // Deep Violet base wash
        const x = Math.cos(t * 0.4) * 25 + mx * 5;
        const y = Math.sin(t * 0.5) * 25 + my * 5 - (sy * 0.15);
        const rot = t * 5;
        mesh4Ref.current.style.transform = `translate(-50%, -50%) translate3d(${x}vw, ${y}vh, 0) rotate(${rot}deg)`;
      }

      // 3. Canvas Render (Glass reflections, abstract light leaks, silk threads)
      ctx.clearRect(0, 0, width, height);
      
      // Magnetic Light Leak tracking cursor
      const glowRadius = Math.max(width, height) * 0.5;
      const glow = ctx.createRadialGradient(
        mouseRef.current.x, mouseRef.current.y, 0,
        mouseRef.current.x, mouseRef.current.y, glowRadius
      );
      glow.addColorStop(0, 'rgba(255, 255, 255, 0.035)');
      glow.addColorStop(0.3, 'rgba(255, 255, 255, 0.01)');
      glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Flowing abstract silk/glass bezier curves
      for (let i = 0; i < 3; i++) {
        const phase = t + i * 2.5;
        
        // Scroll affects vertical position with parallax
        const yOffset = -sy * (0.15 + i * 0.05); 
        
        const startY = height * 0.4 + Math.sin(phase) * (height * 0.3) + yOffset;
        const endY = height * 0.6 + Math.cos(phase * 0.8) * (height * 0.3) + yOffset;
        
        // Control points shift magnetically with mouse
        const cp1x = width * 0.25 + mx * (150 + i * 50) + Math.cos(phase * 1.2) * 200;
        const cp1y = startY + Math.sin(phase * 1.5) * 300;
        
        const cp2x = width * 0.75 + mx * (150 + i * 50) + Math.sin(phase * 1.1) * 200;
        const cp2y = endY + Math.cos(phase * 1.4) * 300;

        ctx.beginPath();
        ctx.moveTo(0, startY);
        ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, width, endY);
        
        const strokeGlow = ctx.createLinearGradient(0, 0, width, 0);
        strokeGlow.addColorStop(0, 'rgba(255, 255, 255, 0)');
        strokeGlow.addColorStop(0.5, `rgba(212, 175, 55, ${0.03 + Math.sin(phase) * 0.02})`); // Shimmering gold thread
        strokeGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        ctx.strokeStyle = strokeGlow;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#030407]">
      
      {/* 
        Fluid Gradient Blobs 
        mix-blend-screen ensures colors add up luminously like light/oil
      */}
      <div className="absolute top-1/2 left-1/2 w-[100vw] h-[100vw] sm:w-[80vw] sm:h-[80vw] mix-blend-screen pointer-events-none">
        
        {/* Blob 1: Magenta */}
        <div 
          ref={mesh1Ref}
          className="absolute top-1/2 left-1/2 will-change-transform opacity-30"
          style={{
            width: '65%', height: '65%',
            background: 'linear-gradient(135deg, #e0218a 0%, #7c1154 100%)',
            borderRadius: '43% 57% 65% 35% / 45% 52% 48% 55%',
            filter: 'blur(120px)'
          }}
        />

        {/* Blob 2: Emerald */}
        <div 
          ref={mesh2Ref}
          className="absolute top-1/2 left-1/2 will-change-transform opacity-25"
          style={{
            width: '75%', height: '75%',
            background: 'linear-gradient(135deg, #10b981 0%, #044e3b 100%)',
            borderRadius: '53% 47% 45% 55% / 55% 42% 58% 45%',
            filter: 'blur(140px)'
          }}
        />

        {/* Blob 3: Gold */}
        <div 
          ref={mesh3Ref}
          className="absolute top-1/2 left-1/2 will-change-transform opacity-30"
          style={{
            width: '55%', height: '55%',
            background: 'linear-gradient(135deg, #d4af37 0%, #8a7223 100%)',
            borderRadius: '35% 65% 55% 45% / 40% 60% 40% 60%',
            filter: 'blur(100px)'
          }}
        />

        {/* Blob 4: Deep Violet Wash */}
        <div 
          ref={mesh4Ref}
          className="absolute top-1/2 left-1/2 will-change-transform opacity-40"
          style={{
            width: '90%', height: '90%',
            background: 'linear-gradient(135deg, #3b0764 0%, #172554 100%)',
            borderRadius: '60% 40% 30% 70% / 50% 50% 50% 50%',
            filter: 'blur(160px)'
          }}
        />

      </div>

      {/* Canvas Layer for Glass Silk Threads & Cursor Light Leaks */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 pointer-events-none mix-blend-screen"
      />

      {/* 
        Tactile Glass / Film Grain Noise Overlay 
        This is crucial for the "expensive, sophisticated" physical material feel. 
        It breaks up the digital gradients and makes them look like frosted glass or film.
      */}
      <div 
        className="absolute inset-0 opacity-[0.05] mix-blend-screen pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />
      
    </div>
  );
};
