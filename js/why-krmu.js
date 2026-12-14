// ------------------------------------------------------------
// 4. "WHY KRMU?" SECTION & CAROUSEL
// ------------------------------------------------------------
export function initWhyKrmuSection() {
  const tabs = document.querySelectorAll('button[data-why-tab]');
  const panels = document.querySelectorAll('[data-why-panel]');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-why-tab');
      tabs.forEach(t => {
        t.classList.remove('text-white', 'border-b-2', 'border-[#CB000D]', 'font-semibold');
        t.classList.add('text-white/60');
      });
      tab.classList.remove('text-white/60');
      tab.classList.add('text-white', 'border-b-2', 'border-[#CB000D]', 'font-semibold');

      panels.forEach(p => {
        if (p.getAttribute('data-why-panel') === target) {
          p.classList.remove('hidden');
        } else {
          p.classList.add('hidden');
        }
      });
    });
  });

  // Carousel Next/Previous horizontal slide buttons
  document.querySelectorAll('button[aria-label="Previous campus slide"], button[aria-label="Previous celebrity slide"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const container = btn.closest('section')?.querySelector('.flex.overflow-x-auto, .overflow-hidden');
      if (container) {
        container.scrollBy({ left: -360, behavior: 'smooth' });
      }
    });
  });

  document.querySelectorAll('button[aria-label="Next campus slide"], button[aria-label="Next celebrity slide"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const container = btn.closest('section')?.querySelector('.flex.overflow-x-auto, .overflow-hidden');
      if (container) {
        container.scrollBy({ left: 360, behavior: 'smooth' });
      }
    });
  });
}
