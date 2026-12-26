/**
 * WDJ Labs — 60fps Futuristic Spatial Motion Graphics Engine
 * Renders an interactive neural particle constellation, holographic orbital streaks,
 * and subtle perspective cyber-grid on a GPU-friendly canvas, plus 3D card tilt.
 */

export function initMotionGraphics() {
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  initNeuralCanvas();
  initSpatialCardTilt();
}

function initNeuralCanvas() {
  const canvas = document.getElementById('motionCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let particles = [];
  let streaks = [];
  let rafId = 0;
  let tick = 0;

  const pointer = { x: -9999, y: -9999, active: false };

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(62, Math.max(24, Math.floor((width * height) / 28000)));
    particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: 1.3 + Math.random() * 1.9,
      hue: i % 3 === 0 ? '6, 182, 212' : i % 3 === 1 ? '99, 102, 241' : '16, 185, 129',
      phase: Math.random() * Math.PI * 2,
    }));

    streaks = Array.from({ length: 5 }, (_, i) => ({
      x: Math.random() * width,
      y: (height / 5) * i + Math.random() * 80,
      len: 120 + Math.random() * 180,
      speed: 1.4 + Math.random() * 1.6,
      hue: i % 2 === 0 ? '6, 182, 212' : '16, 185, 129',
    }));
  }

  function isLight() {
    return document.documentElement.getAttribute('data-theme') === 'light';
  }

  function draw() {
    tick += 0.012;
    ctx.clearRect(0, 0, width, height);

    const lightMode = isLight();
    const linkMaxDist = width < 768 ? 115 : 155;
    const nodeAlpha = lightMode ? 0.42 : 0.72;
    const lineAlphaMax = lightMode ? 0.12 : 0.22;

    // 1. Subtle holographic light streaks
    for (const s of streaks) {
      s.x += s.speed;
      if (s.x - s.len > width) {
        s.x = -s.len;
        s.y = Math.random() * height;
      }
      const grad = ctx.createLinearGradient(s.x - s.len, s.y, s.x, s.y);
      grad.addColorStop(0, `rgba(${s.hue}, 0)`);
      grad.addColorStop(0.7, `rgba(${s.hue}, ${lightMode ? 0.05 : 0.1})`);
      grad.addColorStop(1, `rgba(${s.hue}, ${lightMode ? 0.12 : 0.24})`);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(s.x - s.len, s.y);
      ctx.lineTo(s.x, s.y);
      ctx.stroke();
    }

    // 2. Update & draw neural constellation nodes
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      if (p.y > height + 10) p.y = -10;

      // Subtle pointer attraction glow
      if (pointer.active) {
        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 24 && dist < 190) {
          p.x += (dx / dist) * 0.22;
          p.y += (dy / dist) * 0.22;
        }
      }

      const pulse = 0.7 + 0.3 * Math.sin(tick * 2.2 + p.phase);
      ctx.fillStyle = `rgba(${p.hue}, ${nodeAlpha * pulse})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();

      // Filaments between nearby nodes
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < linkMaxDist) {
          const ratio = 1 - dist / linkMaxDist;
          ctx.strokeStyle = `rgba(${p.hue}, ${(ratio * lineAlphaMax).toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }

      // Connect nearby nodes to active pointer
      if (pointer.active) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 175) {
          const ratio = 1 - dist / 175;
          ctx.strokeStyle = `rgba(6, 182, 212, ${(ratio * (lightMode ? 0.2 : 0.34)).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }
    }

    rafId = window.requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener(
    'pointermove',
    (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    },
    { passive: true }
  );
  window.addEventListener(
    'pointerleave',
    () => {
      pointer.active = false;
    },
    { passive: true }
  );

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
    } else {
      rafId = requestAnimationFrame(draw);
    }
  });

  resize();
  rafId = requestAnimationFrame(draw);
}

function initSpatialCardTilt() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  let activeCard = null;

  document.addEventListener(
    'pointermove',
    (e) => {
      const card = e.target.closest?.('.tilt-card');
      if (activeCard && activeCard !== card) {
        activeCard.style.transform = '';
        activeCard = null;
      }
      if (!card) return;
      activeCard = card;

      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateY = (x * 6).toFixed(2);
      const rotateX = (-y * 6).toFixed(2);

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    },
    { passive: true }
  );

  document.addEventListener(
    'pointerout',
    (e) => {
      const card = e.target.closest?.('.tilt-card');
      if (!card) return;
      if (!e.relatedTarget || !card.contains(e.relatedTarget)) {
        card.style.transform = '';
        if (activeCard === card) activeCard = null;
      }
    },
    { passive: true }
  );
}
