import React, { useEffect, useRef } from 'react';

/**
 * AmbientBackground provides a sophisticated luxury atmosphere:
 * - Subtle moving warm light reflections
 * - Soft drifting champagne and bronze gradient mesh
 * - Gentle floating dust-like particles (motes of light)
 * - Lightweight, zero-lag, respects prefers-reduced-motion
 */
export const AmbientBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Check prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      return;
    }

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize, { passive: true });

    // Subtle floating dust/light motes
    const particleCount = Math.min(28, Math.floor(width / 50));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 0.8,
      speedY: -(Math.random() * 0.25 + 0.1),
      speedX: (Math.random() - 0.5) * 0.15,
      opacity: Math.random() * 0.35 + 0.1,
      fadeSpeed: (Math.random() * 0.003 + 0.002) * (Math.random() > 0.5 ? 1 : -1),
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Render drifting motes
      for (const p of particles) {
        p.y += p.speedY;
        p.x += p.speedX;
        p.opacity += p.fadeSpeed;

        if (p.opacity > 0.45 || p.opacity < 0.08) {
          p.fadeSpeed = -p.fadeSpeed;
        }

        // Wrap around borders
        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(184, 169, 154, ${Math.max(0, p.opacity)})`;
        ctx.shadowBlur = 4;
        ctx.shadowColor = 'rgba(217, 205, 190, 0.4)';
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div 
      aria-hidden="true" 
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      {/* 1. Subtle Animated Gradient Mesh with gentle shifting coordinates */}
      <div 
        className="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full blur-[100px] opacity-40 mix-blend-multiply motion-safe:animate-[pulse_12s_ease-in-out_infinite]"
        style={{
          background: 'radial-gradient(circle, rgba(226, 218, 207, 0.7) 0%, rgba(247, 244, 239, 0) 70%)',
        }}
      />
      <div 
        className="absolute top-[40%] -right-[15%] w-[55vw] h-[55vw] max-w-[750px] max-h-[750px] rounded-full blur-[120px] opacity-35 mix-blend-multiply motion-safe:animate-[pulse_16s_ease-in-out_infinite_2s]"
        style={{
          background: 'radial-gradient(circle, rgba(210, 195, 178, 0.6) 0%, rgba(247, 244, 239, 0) 70%)',
        }}
      />
      <div 
        className="absolute -bottom-[15%] left-[20%] w-[50vw] h-[50vw] max-w-[650px] max-h-[650px] rounded-full blur-[90px] opacity-30 mix-blend-multiply motion-safe:animate-[pulse_14s_ease-in-out_infinite_4s]"
        style={{
          background: 'radial-gradient(circle, rgba(220, 208, 194, 0.6) 0%, rgba(247, 244, 239, 0) 70%)',
        }}
      />

      {/* 2. Soft Moving Light Reflection Sweep */}
      <div 
        className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(#1C1A18_1px,transparent_1px)] [background-size:24px_24px]"
      />

      {/* 3. Floating Light Motes Canvas */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full opacity-60"
      />
    </div>
  );
};
