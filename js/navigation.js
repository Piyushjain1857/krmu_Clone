// ------------------------------------------------------------
// 1. HEADER & DESKTOP MEGA MENUS
// ------------------------------------------------------------
export function initHeaderNavigation() {
  const header = document.querySelector('header');
  const navItems = document.querySelectorAll('.krm-sub-menu-has-children');

  // Sticky header appearance on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header?.classList.add('shadow-xl', 'bg-[#04101A]/95');
    } else {
      header?.classList.remove('shadow-xl');
    }
  }, { passive: true });

  // Hover & Focus management for mega menus
  navItems.forEach(item => {
    let timeoutId = null;
    const triggerBtn = item.querySelector('button, .krm-nav-item, div:first-child');

    const showMenu = () => {
      clearTimeout(timeoutId);
      // Close other menus first
      navItems.forEach(other => {
        if (other !== item) {
          other.classList.remove('is-active');
        }
      });
      item.classList.add('is-active');
    };

    const hideMenu = () => {
      timeoutId = setTimeout(() => {
        item.classList.remove('is-active');
      }, 150);
    };

    item.addEventListener('mouseenter', showMenu);
    item.addEventListener('mouseleave', hideMenu);

    if (triggerBtn) {
      triggerBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const isOpen = item.classList.contains('is-active');
        if (isOpen) {
          hideMenu();
        } else {
          showMenu();
        }
      });
    }
  });

  // Close menus on click outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.krm-sub-menu-has-children')) {
      navItems.forEach(item => item.classList.remove('is-active'));
    }
  });

  // Close menus on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      navItems.forEach(item => item.classList.remove('is-active'));
    }
  });
}
