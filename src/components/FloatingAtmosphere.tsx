import React, { useEffect, useRef } from 'react';

interface FloatingAtmosphereProps {
  mode?: 'gold' | 'petals' | 'both';
  intensity?: 'subtle' | 'rich';
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  alpha: number;
  kind: 'gold' | 'petal-rose' | 'petal-marigold';
  phase: number;
}

export const FloatingAtmosphere: React.FC<FloatingAtmosphereProps> = ({
  mode = 'both',
  intensity = 'subtle',
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.offsetHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const isMobile = width < 640;
    const baseCount = intensity === 'rich' ? (isMobile ? 28 : 48) : isMobile ? 18 : 30;

    const createParticle = (randomY: boolean): Particle => {
      const rand = Math.random();
      let kind: Particle['kind'] = 'gold';
      if (mode === 'petals') {
        kind = rand > 0.35 ? 'petal-rose' : 'petal-marigold';
      } else if (mode === 'both') {
        if (rand < 0.58) kind = 'gold';
        else if (rand < 0.82) kind = 'petal-rose';
        else kind = 'petal-marigold';
      }

      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -20 - Math.random() * 40,
        vx: (Math.random() - 0.5) * 0.35,
        vy: kind === 'gold' ? 0.22 + Math.random() * 0.35 : 0.45 + Math.random() * 0.55,
        size: kind === 'gold' ? 1.5 + Math.random() * 2.5 : 5 + Math.random() * 6,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.018,
        alpha: kind === 'gold' ? 0.3 + Math.random() * 0.45 : 0.35 + Math.random() * 0.35,
        kind,
        phase: Math.random() * Math.PI * 2,
      };
    };

    const particles: Particle[] = Array.from({ length: baseCount }, () => createParticle(true));

    let tick = 0;
    const render = () => {
      tick += 0.012;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx + Math.sin(tick + p.phase) * (p.kind === 'gold' ? 0.22 : 0.48);
        p.y += p.vy;
        p.rotation += p.vRot;

        if (p.y > height + 24 || p.x < -30 || p.x > width + 30) {
          particles[i] = createParticle(false);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.kind === 'gold') {
          const twinkle = 0.65 + 0.35 * Math.sin(tick * 2.4 + p.phase);
          ctx.globalAlpha = p.alpha * twinkle;
          const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 2.2);
          grad.addColorStop(0, '#F7E7BD');
          grad.addColorStop(0.45, '#C5A15A');
          grad.addColorStop(1, 'rgba(197, 161, 90, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 2.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.kind === 'petal-rose' ? '#B9344B' : '#E39A27';
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.6, p.size * 0.95, p.size * 0.7, 0, p.size);
          ctx.bezierCurveTo(-p.size * 0.95, p.size * 0.7, -p.size * 0.9, -p.size * 0.6, 0, -p.size);
          ctx.fill();
        }

        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId);
      } else {
        rafId = window.requestAnimationFrame(render);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [mode, intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
};
