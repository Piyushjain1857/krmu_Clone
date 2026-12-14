// ------------------------------------------------------------
// 2. MOBILE NAVIGATION DRAWER
// ------------------------------------------------------------
export function initMobileDrawer() {
  const mobileToggle = document.querySelector('button[aria-label="Toggle Menu"], button[aria-label="Open Menu"], .lg\\:hidden button');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerClose = document.getElementById('close-mobile-drawer');
  const drawerOverlay = document.getElementById('drawer-overlay');

  const openDrawer = () => {
    mobileDrawer?.classList.remove('translate-x-full');
    drawerOverlay?.classList.remove('opacity-0', 'pointer-events-none');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    mobileDrawer?.classList.add('translate-x-full');
    drawerOverlay?.classList.add('opacity-0', 'pointer-events-none');
    document.body.style.overflow = '';
  };

  mobileToggle?.addEventListener('click', openDrawer);
  drawerClose?.addEventListener('click', closeDrawer);
  drawerOverlay?.addEventListener('click', closeDrawer);

  // Accordion inside mobile drawer
  document.querySelectorAll('.mobile-accordion-toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const targetId = toggle.getAttribute('data-target');
      const targetMenu = document.getElementById(targetId);
      const icon = toggle.querySelector('svg');
      if (!targetMenu) return;

      const isHidden = targetMenu.classList.contains('hidden');
      if (isHidden) {
        targetMenu.classList.remove('hidden');
        icon?.classList.add('rotate-180');
      } else {
        targetMenu.classList.add('hidden');
        icon?.classList.remove('rotate-180');
      }
    });
  });
}
