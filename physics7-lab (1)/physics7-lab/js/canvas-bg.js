/**
 * Живая физическая вселенная на <canvas> (60 fps, многослойный параллакс).
 * Формулы, символы, орбиты, волны, броуновское дрожание и реакция на курсор.
 */
class PhysicsCanvasBg {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d', { alpha: true });

    this.settings = this.loadSettings();
    this.mouse = { x: -9999, y: -9999, active: false };
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.time = 0;
    this.lastFrame = 0;
    this.rafId = null;

    this.items = [];
    this.orbits = [];
    this.waves = [];
    this.factParticles = [];

    this.formulaPool = [
      'ρ = m/V', 'F = mg', 'p = ρgh', 'A = F·s', 'N = A/t',
      'η = Aп/Aз', 'Eк = mv²/2', 'Eп = mgh', 'v = s/t',
      'p = F/S', 'Fупр = kΔl', 'Fтр = μN', 'FА = ρжgV',
      'M = F·l', 'F₁l₁ = F₂l₂', 'N = F·v', 'C = (b−a)/n',
      'ρ', 'η', 'μ', 'Δ', 'ν', 'α', 'Ω', 'λ', '∑', '≈'
    ];

    this.init();
  }

  defaultSettings() {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return {
      paused: prefersReduced,
      speed: 1.0,
      jitter: 0.7,
      density: 1.0,
      showFacts: true
    };
  }

  loadSettings() {
    try {
      const saved = localStorage.getItem('physics7_bg_settings');
      if (saved) return { ...this.defaultSettings(), ...JSON.parse(saved) };
    } catch (e) {}
    return this.defaultSettings();
  }

  saveSettings() {
    try {
      localStorage.setItem('physics7_bg_settings', JSON.stringify(this.settings));
    } catch (e) {}
  }

  updateSettings(partial) {
    const prevDensity = this.settings.density;
    this.settings = { ...this.settings, ...partial };
    this.saveSettings();
    if (prevDensity !== this.settings.density) {
      this.populate();
    }
    if (this.settings.paused) {
      this.renderFrame(0);
    } else if (!this.rafId) {
      this.lastFrame = performance.now();
      this.loop(this.lastFrame);
    }
  }

  isDark() {
    return document.documentElement.getAttribute('data-theme') !== 'light';
  }

  init() {
    this.resize();
    this.populate();
    this.bindEvents();
    this.renderFrame(0);
    if (!this.settings.paused) {
      this.lastFrame = performance.now();
      this.loop(this.lastFrame);
    }
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  populate() {
    const areaFactor = Math.min(Math.max((this.width * this.height) / (1440 * 900), 0.55), 1.4);
    const count = Math.round(34 * areaFactor * this.settings.density);
    this.items = [];

    for (let i = 0; i < count; i++) {
      const layer = (i % 3) + 1; // 1 = far, 2 = mid, 3 = near
      const isSymbol = Math.random() < 0.34;
      const text = isSymbol
        ? this.formulaPool[17 + Math.floor(Math.random() * (this.formulaPool.length - 17))]
        : this.formulaPool[Math.floor(Math.random() * 17)];

      this.items.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.22 * layer,
        vy: (Math.random() - 0.5) * 0.16 * layer - 0.04,
        ox: 0,
        oy: 0,
        layer,
        text,
        isSymbol,
        size: isSymbol ? (18 + layer * 9) : (10 + layer * 3.5),
        alpha: 0.07 + layer * 0.055,
        glow: 0,
        phase: Math.random() * Math.PI * 2,
        rot: (Math.random() - 0.5) * 0.18
      });
    }

    // Нежные орбиты
    this.orbits = [
      { cx: this.width * 0.16, cy: this.height * 0.26, rx: 140, ry: 58, angle: -0.35, speed: 0.22, dot: Math.random() * 6 },
      { cx: this.width * 0.84, cy: this.height * 0.72, rx: 190, ry: 72, angle: 0.28, speed: -0.16, dot: Math.random() * 6 }
    ];

    // Тихие синусоидальные волны
    this.waves = [
      { yFrac: 0.82, amp: 18, freq: 0.0042, speed: 0.45, alpha: 0.07 },
      { yFrac: 0.86, amp: 12, freq: 0.0061, speed: -0.32, alpha: 0.05 }
    ];

    // Всплывающие короткие факты
    const facts = (window.PHYSICS_FACTS || []).map((f) => f.short);
    this.factParticles = [];
    if (facts.length > 0) {
      const fCount = Math.min(3, Math.max(1, Math.round(2 * this.settings.density)));
      for (let i = 0; i < fCount; i++) {
        this.factParticles.push({
          text: facts[(i * 4) % facts.length],
          factIdx: (i * 4) % facts.length,
          x: this.width * (0.15 + i * 0.34),
          y: this.height * (0.2 + ((i * 0.31) % 0.6)),
          vy: -0.12 - Math.random() * 0.08,
          life: i * 0.33
        });
      }
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.resize();
      this.populate();
    });
    window.addEventListener('pointermove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
      this.mouse.active = true;
    }, { passive: true });
    window.addEventListener('pointerleave', () => {
      this.mouse.active = false;
    }, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      } else if (!document.hidden && !this.settings.paused && !this.rafId) {
        this.lastFrame = performance.now();
        this.loop(this.lastFrame);
      }
    });
  }

  loop(now) {
    if (this.settings.paused) {
      this.rafId = null;
      return;
    }
    const dt = Math.min((now - this.lastFrame) / 1000, 0.05);
    this.lastFrame = now;
    this.renderFrame(dt);
    this.rafId = requestAnimationFrame((t) => this.loop(t));
  }

  renderFrame(dt) {
    const ctx = this.ctx;
    const dark = this.isDark();
    const speed = this.settings.speed;
    const jitter = this.settings.jitter;
    this.time += dt * speed;

    ctx.clearRect(0, 0, this.width, this.height);

    // Палитра под тему
    const lineColor = dark ? '56, 189, 248' : '37, 99, 235';
    const textColor = dark ? '203, 224, 255' : '30, 58, 95';
    const accentColor = dark ? '45, 212, 191' : '14, 116, 144';
    const amberColor = dark ? '251, 191, 36' : '180, 83, 9';

    // 1. Волны
    this.waves.forEach((w, idx) => {
      ctx.beginPath();
      const baseY = this.height * w.yFrac;
      for (let x = 0; x <= this.width; x += 18) {
        const y = baseY + Math.sin(x * w.freq + this.time * w.speed + idx) * w.amp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(${idx === 0 ? lineColor : accentColor}, ${dark ? w.alpha : w.alpha * 0.9})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();
    });

    // 2. Орбиты
    this.orbits.forEach((orb, idx) => {
      orb.dot += dt * orb.speed * speed;
      ctx.save();
      ctx.translate(orb.cx, orb.cy);
      ctx.rotate(orb.angle);
      ctx.beginPath();
      ctx.ellipse(0, 0, orb.rx, orb.ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${idx === 0 ? lineColor : accentColor}, ${dark ? 0.08 : 0.075})`;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 7]);
      ctx.stroke();
      ctx.setLineDash([]);

      const dx = Math.cos(orb.dot) * orb.rx;
      const dy = Math.sin(orb.dot) * orb.ry;
      ctx.beginPath();
      ctx.arc(dx, dy, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${idx === 0 ? accentColor : amberColor}, ${dark ? 0.55 : 0.45})`;
      ctx.fill();
      ctx.restore();
    });

    // 3. Обновление позиций формул и реакция на курсор
    const repelRadius = 155;
    for (let i = 0; i < this.items.length; i++) {
      const it = this.items[i];
      if (dt > 0) {
        it.x += it.vx * speed * dt * 60;
        it.y += it.vy * speed * dt * 60;

        if (it.x < -80) it.x = this.width + 70;
        if (it.x > this.width + 80) it.x = -70;
        if (it.y < -50) it.y = this.height + 40;
        if (it.y > this.height + 50) it.y = -40;
      }

      // Лёгкое броуновское дрожание
      const jx = Math.sin(this.time * 2.1 + it.phase) * 1.4 * jitter * (it.layer * 0.45);
      const jy = Math.cos(this.time * 1.7 + it.phase * 1.3) * 1.4 * jitter * (it.layer * 0.45);

      let targetOx = 0;
      let targetOy = 0;
      let targetGlow = 0;

      if (this.mouse.active) {
        const dx = it.x - this.mouse.x;
        const dy = it.y - this.mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < repelRadius && dist > 1) {
          const force = (1 - dist / repelRadius);
          targetOx = (dx / dist) * force * 28 * (it.layer * 0.55);
          targetOy = (dy / dist) * force * 28 * (it.layer * 0.55);
          targetGlow = force;
        }
      }

      it.ox += (targetOx - it.ox) * 0.12;
      it.oy += (targetOy - it.oy) * 0.12;
      it.glow += (targetGlow - it.glow) * 0.12;

      it.drawX = it.x + it.ox + jx;
      it.drawY = it.y + it.oy + jy;
    }

    // 4. Тонкие линии-связи рядом с курсором
    if (this.mouse.active) {
      for (let i = 0; i < this.items.length; i++) {
        const a = this.items[i];
        if (a.glow < 0.08) continue;
        for (let j = i + 1; j < this.items.length; j++) {
          const b = this.items[j];
          if (b.glow < 0.06) continue;
          const d = Math.hypot(a.drawX - b.drawX, a.drawY - b.drawY);
          if (d < 170) {
            const alpha = (1 - d / 170) * Math.min(a.glow, b.glow) * (dark ? 0.34 : 0.24);
            ctx.beginPath();
            ctx.moveTo(a.drawX, a.drawY);
            ctx.lineTo(b.drawX, b.drawY);
            ctx.strokeStyle = `rgba(${lineColor}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
    }

    // 5. Отрисовка формул и символов
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < this.items.length; i++) {
      const it = this.items[i];
      const alpha = Math.min(it.alpha + it.glow * (dark ? 0.42 : 0.32), dark ? 0.72 : 0.58);
      ctx.save();
      ctx.translate(it.drawX, it.drawY);
      ctx.rotate(it.rot + Math.sin(this.time * 0.5 + it.phase) * 0.03);
      ctx.font = `${it.isSymbol ? '600' : '500'} ${it.size}px "JetBrains Mono", "Inter", monospace`;

      if (it.glow > 0.15 && dark) {
        ctx.shadowColor = `rgba(${accentColor}, ${it.glow * 0.7})`;
        ctx.shadowBlur = 12 * it.glow;
      }

      ctx.fillStyle = it.glow > 0.25
        ? `rgba(${it.isSymbol ? accentColor : lineColor}, ${alpha})`
        : `rgba(${textColor}, ${alpha})`;
      ctx.fillText(it.text, 0, 0);
      ctx.restore();
    }

    // 6. Фоновые факты
    if (this.settings.showFacts && this.factParticles.length > 0 && window.PHYSICS_FACTS) {
      const facts = window.PHYSICS_FACTS;
      ctx.font = '500 12px "Inter", system-ui, sans-serif';
      this.factParticles.forEach((fp) => {
        if (dt > 0) {
          fp.life += dt * 0.045 * speed;
          fp.y += fp.vy * speed * dt * 20;
          if (fp.life >= 1) {
            fp.life = 0;
            fp.factIdx = (fp.factIdx + 3) % facts.length;
            fp.text = facts[fp.factIdx].short;
            fp.x = 140 + Math.random() * Math.max(200, this.width - 280);
            fp.y = this.height * (0.35 + Math.random() * 0.5);
          }
        }
        const fade = Math.sin(fp.life * Math.PI);
        const a = fade * (dark ? 0.24 : 0.22);
        if (a > 0.01) {
          ctx.fillStyle = `rgba(${amberColor}, ${a})`;
          ctx.fillText('✦ ' + fp.text, fp.x, fp.y);
        }
      });
    }
  }
}

window.PhysicsCanvasBg = PhysicsCanvasBg;
