// ------------------------------------------------------------
// 6. RESEARCH & STATS COUNTER ANIMATIONS
// ------------------------------------------------------------
export function initResearchCounters() {
  const counterElements = document.querySelectorAll('.krm-counter, [data-counter-target]');

  const animateCount = (el) => {
    const target = parseFloat(el.getAttribute('data-counter-target') || el.textContent.replace(/[^0-9.]/g, ''));
    if (isNaN(target)) return;

    const duration = 2000;
    const start = 0;
    const startTime = performance.now();
    const suffix = el.getAttribute('data-counter-suffix') || '';
    const prefix = el.getAttribute('data-counter-prefix') || '';

    const update = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOutQuad = 1 - (1 - progress) * (1 - progress);
      const current = (start + (target - start) * easeOutQuad).toFixed(target % 1 === 0 ? 0 : 1);

      el.textContent = `${prefix}${current}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = `${prefix}${target}${suffix}`;
      }
    };

    requestAnimationFrame(update);
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  counterElements.forEach(el => observer.observe(el));
}
