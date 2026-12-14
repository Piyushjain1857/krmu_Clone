// ============================================================
// K.R. MANGALAM UNIVERSITY - MASTER CLIENT INITIALIZER
// ============================================================

import { initHeaderNavigation } from './navigation.js';
import { initMobileDrawer } from './mobile-drawer.js';
import { initHeroControls } from './hero.js';
import { initWhyKrmuSection } from './why-krmu.js';
import { initTestimonials } from './testimonials.js';
import { initResearchCounters } from './counters.js';
import { initModals } from './modals.js';
import { initFloatingWidgets } from './floating.js';
import { initLinkRouting } from './router.js';

document.addEventListener('DOMContentLoaded', () => {
  initHeaderNavigation();
  initMobileDrawer();
  initHeroControls();
  initWhyKrmuSection();
  initTestimonials();
  initResearchCounters();
  initModals();
  initFloatingWidgets();
  initLinkRouting();
  console.log("K.R. Mangalam University clone modules initialized.");
});
