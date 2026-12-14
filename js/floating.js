// ------------------------------------------------------------
// 8. FLOATING STICKY ACTION WIDGETS & BACK TO TOP
// ------------------------------------------------------------
export function initFloatingWidgets() {
  const backToTopBtn = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn?.classList.remove('opacity-0', 'pointer-events-none');
      backToTopBtn?.classList.add('opacity-100', 'pointer-events-auto');
    } else {
      backToTopBtn?.classList.remove('opacity-100', 'pointer-events-auto');
      backToTopBtn?.classList.add('opacity-0', 'pointer-events-none');
    }
  }, { passive: true });

  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
