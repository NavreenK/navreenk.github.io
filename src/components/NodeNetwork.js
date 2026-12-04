import { useEffect, useRef } from 'react';

// A quiet "system graph": nodes joined by thin ink lines, drifting slowly on the
// open right side of the hero. Plain 2D canvas - no WebGL, no dependencies, fully
// responsive (ResizeObserver), reduced-motion aware, and paused when offscreen.
// Monochrome ink only, so it never changes the page palette.

const INK = '26, 26, 26'; // --text as rgb, used with per-line alpha

export default function NodeNetwork({ className }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let W = 0;
    let H = 0;
    let nodes = [];
    let region = { x0: 0, x1: 0, y0: 0, y1: 0 };
    let raf = 0;
    let active = true;
    const pointer = { x: 0, y: 0, on: false };

    const mobile = () => window.innerWidth < 768;
    const linkDist = () => (mobile() ? 115 : 150);

    function build() {
      const rect = wrap.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      canvas.width = Math.max(1, Math.round(W * dpr));
      canvas.height = Math.max(1, Math.round(H * dpr));
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isM = mobile();
      const count = isM ? 24 : 46;
      // keep the graph on the open right side so the name stays clean (full-ish on mobile)
      region = {
        x0: isM ? W * 0.08 : W * 0.46,
        x1: W * 0.97,
        y0: H * 0.06,
        y1: H * 0.9,
      };
      nodes = Array.from({ length: count }, () => ({
        x: region.x0 + Math.random() * (region.x1 - region.x0),
        y: region.y0 + Math.random() * (region.y1 - region.y0),
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      const D = linkDist();

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < D) {
            ctx.strokeStyle = `rgba(${INK}, ${(1 - dist / D) * 0.16})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        if (pointer.on) {
          const dist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          const PD = D * 1.4;
          if (dist < PD) {
            ctx.strokeStyle = `rgba(${INK}, ${(1 - dist / PD) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      ctx.fillStyle = `rgba(${INK}, 0.55)`;
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function step() {
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x <= region.x0 || n.x >= region.x1) n.vx *= -1;
        if (n.y <= region.y0 || n.y >= region.y1) n.vy *= -1;
        n.x = Math.min(region.x1, Math.max(region.x0, n.x));
        n.y = Math.min(region.y1, Math.max(region.y0, n.y));
      }
      draw();
      if (active && !reduced) raf = requestAnimationFrame(step);
    }

    function start() {
      cancelAnimationFrame(raf);
      if (reduced) draw();
      else raf = requestAnimationFrame(step);
    }

    build();
    start();

    const ro = new ResizeObserver(() => {
      build();
      if (reduced) draw();
    });
    ro.observe(wrap);

    const io = new IntersectionObserver(
      ([e]) => {
        active = e.isIntersecting;
        if (active) start();
        else cancelAnimationFrame(raf);
      },
      { threshold: 0.01 }
    );
    io.observe(wrap);

    const onMove = (e) => {
      const rect = wrap.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.on = pointer.x >= 0 && pointer.x <= W && pointer.y >= 0 && pointer.y <= H;
    };
    const onLeave = () => {
      pointer.on = false;
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerout', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerout', onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className={className} aria-hidden="true">
      <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} />
    </div>
  );
}
