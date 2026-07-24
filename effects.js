export function initEffects() {
  const layer = document.getElementById('effectsLayer');
  if (!layer) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const counts = reducedMotion ? { sparkles: 10, petals: 8, hearts: 6, orbs: 2 } : { sparkles: 18, petals: 12, hearts: 8, orbs: 2 };

  const spawn = (cls, count, opts = {}) => {
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = cls;
      el.style.left = `${Math.random() * 100}%`;
      el.style.top = `${Math.random() * 100}%`;
      el.style.animationDelay = `${Math.random() * (opts.delayMax ?? 10)}s`;
      el.style.animationDuration = `${(opts.durationMin ?? 4) + Math.random() * (opts.durationRange ?? 6)}s`;
      if (opts.sizeMin != null) {
        const size = opts.sizeMin + Math.random() * (opts.sizeRange ?? 4);
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
      }
      if (opts.opacityMin != null) {
        const opacity = opts.opacityMin + Math.random() * (opts.opacityRange ?? 0.5);
        el.style.opacity = String(opacity);
      }
      layer.appendChild(el);
    }
  };

  spawn('sparkle', counts.sparkles, { sizeMin: 2, sizeRange: 3, durationMin: 4, durationRange: 5, delayMax: 8, opacityMin: 0.42, opacityRange: 0.42 });
  spawn('petal', counts.petals, { sizeMin: 11, sizeRange: 10, durationMin: 14, durationRange: 10, delayMax: 12, opacityMin: 0.26, opacityRange: 0.36 });
  spawn('heart', counts.hearts, { sizeMin: 10, sizeRange: 7, durationMin: 14, durationRange: 9, delayMax: 12, opacityMin: 0.20, opacityRange: 0.28 });
  spawn('orb', counts.orbs, { sizeMin: 38, sizeRange: 18, durationMin: 18, durationRange: 12, delayMax: 12, opacityMin: 0.10, opacityRange: 0.10 });
}
