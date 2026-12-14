// ============================================================
// K.R. MANGALAM UNIVERSITY - INTERACTIVE CLONE CONTROLLER
// ============================================================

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
});

// ------------------------------------------------------------
// 1. HEADER & DESKTOP MEGA MENUS
// ------------------------------------------------------------
function initHeaderNavigation() {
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
    const menuContainer = item.querySelector('.krmsubmenu-container');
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

// ------------------------------------------------------------
// 2. MOBILE NAVIGATION DRAWER
// ------------------------------------------------------------
function initMobileDrawer() {
  const openBtn = document.querySelector('button[aria-label="Open navigation menu"]');
  const closeBtn = document.querySelector('button[aria-label="Close navigation menu"]');
  
  // Locate mobile drawer overlay
  let drawerOverlay = null;
  let drawerContent = null;
  
  if (closeBtn) {
    drawerContent = closeBtn.closest('div.fixed.top-0.left-0');
    drawerOverlay = closeBtn.closest('div.fixed.inset-0');
  }

  if (!drawerOverlay && openBtn) {
    drawerOverlay = document.querySelector('div.fixed.inset-0.bg-black\\/40');
    drawerContent = drawerOverlay?.querySelector('div.fixed.top-0.left-0');
  }

  const openDrawer = () => {
    if (drawerOverlay && drawerContent) {
      drawerOverlay.classList.remove('opacity-0', 'pointer-events-none', '-translate-x-full');
      drawerOverlay.classList.add('opacity-100', 'pointer-events-auto');
      drawerContent.classList.remove('-translate-x-full');
      drawerContent.classList.add('translate-x-0');
      document.body.style.overflow = 'hidden';
    }
  };

  const closeDrawer = () => {
    if (drawerOverlay && drawerContent) {
      drawerOverlay.classList.remove('opacity-100', 'pointer-events-auto');
      drawerOverlay.classList.add('opacity-0', 'pointer-events-none');
      drawerContent.classList.remove('translate-x-0');
      drawerContent.classList.add('-translate-x-full');
      document.body.style.overflow = '';
      
      // Reset any active sub-panel
      drawerContent.querySelectorAll('.mobile-subpanel').forEach(p => p.classList.add('hidden'));
      const mainList = drawerContent.querySelector('.mobile-main-list');
      if (mainList) mainList.classList.remove('hidden');
    }
  };

  if (openBtn) openBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

  // Close when clicking directly on backdrop
  if (drawerOverlay) {
    drawerOverlay.addEventListener('click', (e) => {
      if (e.target === drawerOverlay) closeDrawer();
    });
  }

  // Handle drilldowns inside mobile drawer
  if (drawerContent) {
    const drilldownButtons = drawerContent.querySelectorAll('button:not([aria-label="Close navigation menu"])');
    drilldownButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const text = btn.textContent.trim().toLowerCase();
        if (text === 'back to menu') {
          // Hide all subpanels, show root
          drawerContent.querySelectorAll('[class*="sub-panel"], [class*="submenu"]').forEach(p => {
            p.style.display = 'none';
          });
        }
      });
    });
  }
}

// ------------------------------------------------------------
// 3. HERO SECTION VIDEO CONTROLS & QUICK TABS
// ------------------------------------------------------------
function initHeroControls() {
  const heroVideo = document.querySelector('video[title="K.R. Mangalam university video"]');
  const heroSection = document.querySelector('section.relative.w-full.aspect-video') || document.querySelector('main > div:first-child');
  
  // Hero quick selector pills
  const quickTabs = document.querySelectorAll('main > div:first-child a');
  quickTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      const tabName = tab.textContent.trim();
      quickTabs.forEach(t => t.classList.remove('bg-white', 'text-black', 'font-semibold'));
      tab.classList.add('bg-white', 'text-black', 'font-semibold');

      // Smooth scroll to relevant section
      if (tabName.includes('Explore')) {
        document.querySelector('main > div:nth-child(2)')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        openModal('prospectus-modal', { stream: tabName });
      }
    });
  });

  // Floating video sound & play toggle
  if (heroVideo && heroSection) {
    const controlsDiv = document.createElement('div');
    controlsDiv.className = 'absolute bottom-6 left-6 z-30 flex items-center gap-3 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 text-xs text-white';
    controlsDiv.innerHTML = `
      <button id="toggle-video-mute" class="flex items-center gap-1.5 hover:text-brand-gold transition cursor-pointer" title="Toggle Audio">
        <svg id="mute-icon" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"/></svg>
        <span id="mute-text">Unmute</span>
      </button>
      <span class="w-[1px] h-3 bg-white/30"></span>
      <button id="toggle-video-play" class="flex items-center gap-1.5 hover:text-brand-gold transition cursor-pointer" title="Pause / Play Video">
        <svg id="play-icon" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        <span id="play-text">Pause</span>
      </button>
    `;
    heroSection.appendChild(controlsDiv);

    const muteBtn = controlsDiv.querySelector('#toggle-video-mute');
    const playBtn = controlsDiv.querySelector('#toggle-video-play');
    const muteText = controlsDiv.querySelector('#mute-text');
    const playText = controlsDiv.querySelector('#play-text');

    muteBtn?.addEventListener('click', () => {
      heroVideo.muted = !heroVideo.muted;
      muteText.textContent = heroVideo.muted ? 'Unmute' : 'Mute';
    });

    playBtn?.addEventListener('click', () => {
      if (heroVideo.paused) {
        heroVideo.play();
        playText.textContent = 'Pause';
      } else {
        heroVideo.pause();
        playText.textContent = 'Play';
      }
    });
  }
}

// ------------------------------------------------------------
// 4. "WHY KRMU?" TABS & CAROUSELS
// ------------------------------------------------------------
function initWhyKrmuSection() {
  const whySection = Array.from(document.querySelectorAll('section')).find(s => s.textContent.includes('Why KRMU?'));
  if (!whySection) return;

  // Tabs: Events, Facilities, Clubs & Societies
  const tabs = whySection.querySelectorAll('a.inline-flex.items-center');
  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      tabs.forEach(t => {
        t.classList.remove('bg-[#CB000D]', 'border-[#CB000D]', 'text-white');
        t.classList.add('border-white/50', 'bg-white/2');
      });
      tab.classList.remove('border-white/50', 'bg-white/2');
      tab.classList.add('bg-[#CB000D]', 'border-[#CB000D]', 'text-white');

      // Scroll slider track gently
      const topSlider = whySection.querySelector('.group\\/top-slider .flex.overflow-x-auto');
      if (topSlider) {
        topSlider.scrollTo({ left: 0, behavior: 'smooth' });
      }
    });
  });

  // Slider buttons
  const btnPrevCampus = whySection.querySelector('button[aria-label="Previous campus slide"]');
  const btnNextCampus = whySection.querySelector('button[aria-label="Next campus slide"]');
  const btnPrevCelebrity = whySection.querySelector('button[aria-label="Previous celebrity slide"]');
  const btnNextCelebrity = whySection.querySelector('button[aria-label="Next celebrity slide"]');

  const topSliderTrack = whySection.querySelector('.group\\/top-slider .flex.overflow-x-auto');
  const bottomSliderTrack = whySection.querySelector('.group\\/bottom-slider .flex.overflow-x-auto');

  if (btnPrevCampus && topSliderTrack) {
    btnPrevCampus.addEventListener('click', () => {
      topSliderTrack.scrollBy({ left: -450, behavior: 'smooth' });
    });
  }
  if (btnNextCampus && topSliderTrack) {
    btnNextCampus.addEventListener('click', () => {
      topSliderTrack.scrollBy({ left: 450, behavior: 'smooth' });
    });
  }

  if (btnPrevCelebrity && bottomSliderTrack) {
    btnPrevCelebrity.addEventListener('click', () => {
      bottomSliderTrack.scrollBy({ left: -450, behavior: 'smooth' });
    });
  }
  if (btnNextCelebrity && bottomSliderTrack) {
    btnNextCelebrity.addEventListener('click', () => {
      bottomSliderTrack.scrollBy({ left: 450, behavior: 'smooth' });
    });
  }
}

// ------------------------------------------------------------
// 5. TESTIMONIALS INTERACTIVE CAROUSEL
// ------------------------------------------------------------
const TESTIMONIALS = [
  {
    id: 1,
    name: "Anushka Nath Roy",
    role: "B.Sc.(Hons) Forensic Science",
    quote: "“I am a student of Forensic Science. My academic journey here has been truly enriching and inspiring. The department's commitment to academic excellence, hands-on learning and professional development has broadened my perspective and strengthened my capabilities. The guidance of our faculty and the exposure we gained through practical learning have made my learning journey engaging and rewarding.”",
    image: "https://www.krmangalam.edu.in/_next/image?url=%2Fimg%2Fimages%2Fhome%2Ftestimonials%2Fstudent-images%2Fanushka.webp&w=1920&q=75"
  },
  {
    id: 2,
    name: "Gunjan Rajput",
    role: "B.Sc.(Hons) Forensic Science",
    quote: "“Studying Forensic Science at K.R. Mangalam University has been a truly rewarding experience. The School of Basic and Applied Sciences offers excellent academic and practical exposure through well-equipped laboratories, workshops, seminars and conferences, including NextGen Forensics and other international events. These opportunities have helped me connect classroom learning with current developments in the field, deepen my knowledge and build the confidence to present and explore new ideas.”",
    image: "https://www.krmangalam.edu.in/_next/image?url=%2Fimg%2Fimages%2Fhome%2Ftestimonials%2Fstudent-images%2Fgunjan-rajput.webp&w=1920&q=75"
  },
  {
    id: 3,
    name: "Aman Dey",
    role: "BA (Hons./Hons. With Research) in JMC 2023-27 Batch",
    quote: "“I am pursuing a BA in Journalism and Mass Communication at K.R. Mangalam University, and my journey here has been transformative. The hands-on training, industry-relevant curriculum, and practical assignments have helped me build strong media skills. The faculty members are very supportive and encourage us to explore new ideas, report on real stories, and produce quality content.”",
    image: "https://www.krmangalam.edu.in/_next/image?url=%2Fimg%2Fimages%2Fhome%2Ftestimonials%2Fstudent-images%2Faman-dey.webp&w=1920&q=75"
  },
  {
    id: 4,
    name: "Arsalan Sahib",
    role: "BA (Hons./Hons. With Research) in JMC 2023-27 Batch",
    quote: "“As an international student from Afghanistan studying at K.R. Mangalam University, my experience has been exceptional. The university provides an inclusive environment where cultural diversity is celebrated. The modern media labs, experienced professors, and practical broadcast sessions have given me deep insights into the global media landscape.”",
    image: "https://www.krmangalam.edu.in/_next/image?url=%2Fimg%2Fimages%2Fhome%2Ftestimonials%2Fstudent-images%2Farsalan-sahib.webp&w=1920&q=75"
  },
  {
    id: 5,
    name: "Ms. Anamika Singh",
    role: "B.Pharm",
    quote: "“My experience at the School of Medical and Allied Sciences at K.R. Mangalam University has been fantastic. The cutting-edge pharmaceutical chemistry and pharmacology laboratories, combined with rigorous industry training and expert mentorship, prepared me thoroughly for research and high-growth clinical roles.”",
    image: "https://www.krmangalam.edu.in/_next/image?url=%2Fimg%2Fimages%2Fhome%2Ftestimonials%2Fstudent-images%2Fanamika-singh.webp&w=1920&q=75"
  },
  {
    id: 6,
    name: "Mehak Dhanuka",
    role: "B. Pharmacy",
    quote: "“KRMU gave me the perfect platform to blend theoretical pharmaceutical science with hospital rotations and drug discovery research. The faculty is always ready to guide students towards patents, research publications, and prestigious corporate placements.”",
    image: "https://www.krmangalam.edu.in/_next/image?url=%2Fimg%2Fimages%2Fhome%2Ftestimonials%2Fstudent-images%2Fmehak-dhanuka.webp&w=1920&q=75"
  },
  {
    id: 7,
    name: "Ansar Khan",
    role: "B.Sc. (Hons.) Agriculture",
    quote: "“The agricultural farms, greenhouses, and agronomy research labs at K.R. Mangalam University are top-notch. We learn organic farming, precision agriculture, and soil health diagnostics with direct fieldwork. It's a completely practical and empowering curriculum.”",
    image: "https://www.krmangalam.edu.in/_next/image?url=%2Fimg%2Fimages%2Fhome%2Ftestimonials%2Fstudent-images%2Fansar-khan.webp&w=1920&q=75"
  },
  {
    id: 8,
    name: "Neetu Sharma",
    role: "B.Sc. (Hons.) Agriculture",
    quote: "“From crop genetics to post-harvest management, KRMU's agricultural program delivers comprehensive knowledge. Field visits to agribusiness corporations and Krishi Vigyan Kendras have set a strong foundation for my career in agri-tech.”",
    image: "https://www.krmangalam.edu.in/_next/image?url=%2Fimg%2Fimages%2Fhome%2Ftestimonials%2Fstudent-images%2Fneetu-sharma.webp&w=1920&q=75"
  },
  {
    id: 9,
    name: "Shalika Kapoor",
    role: "B.El.Ed. Alumni",
    quote: "“The School of Education at KRMU shaped my pedagogical perspective through simulated classrooms, child psychology workshops, and continuous teaching practice in top schools across Delhi-NCR. I am now a confident educator leading innovative learning.”",
    image: "https://www.krmangalam.edu.in/_next/image?url=%2Fimg%2Fimages%2Fhome%2Ftestimonials%2Fstudent-images%2Fshalika-kapoor.webp&w=1920&q=75"
  },
  {
    id: 10,
    name: "Sulakhani",
    role: "B.El.Ed. Alumni",
    quote: "“Education at K.R. Mangalam University is built on values, empathy, and creative teaching methodologies. The collaborative environment and interactive mentorship gave me the skills and confidence to excel in competitive educational examinations.”",
    image: "https://www.krmangalam.edu.in/_next/image?url=%2Fimg%2Fimages%2Fhome%2Ftestimonials%2Fstudent-images%2Fsulakhani.webp&w=1920&q=75"
  },
  {
    id: 11,
    name: "Aman Kumar",
    role: "MCA (AI & ML)",
    quote: "“Pursuing MCA in AI & Machine Learning at KRMU has unlocked limitless opportunities. Access to high-performance GPU clusters, hackathons, and corporate mentorship from leading tech giants allowed me to develop state-of-the-art computer vision models.”",
    image: "https://www.krmangalam.edu.in/_next/image?url=%2Fimg%2Fimages%2Fhome%2Ftestimonials%2Fstudent-images%2Faman-kumar.webp&w=1920&q=75"
  },
  {
    id: 12,
    name: "Namrata Muralidharan",
    role: "BCA (AI & DS) 2024-26 batch",
    quote: "“The emphasis on real-world projects, modern cloud stacks, and data science bootcamps makes KRMU stand out. The career development cell continuously conducts mock interviews, aptitude training, and corporate placement drives.”",
    image: "https://www.krmangalam.edu.in/_next/image?url=%2Fimg%2Fimages%2Fhome%2Ftestimonials%2Fstudent-images%2Fnamrata-muralidharan.webp&w=1920&q=75"
  },
  {
    id: 13,
    name: "Veiresh",
    role: "LL.B.",
    quote: "“The Moot Court hall, legal aid clinics, and interactions with High Court and Supreme Court judges have made studying law at K.R. Mangalam University an unparalleled experience. We learn advocacy, trial preparation, and statutory interpretation firsthand.”",
    image: "https://www.krmangalam.edu.in/_next/image?url=%2Fimg%2Fimages%2Fhome%2Ftestimonials%2Fstudent-images%2Fveiresh.webp&w=1920&q=75"
  },
  {
    id: 14,
    name: "Muskan",
    role: "LL.B.",
    quote: "“The moot court competitions, constitutional law debates, and internship placements with reputed law firms given by the School of Legal Studies provided me the exact courtroom confidence every aspiring advocate needs.”",
    image: "https://www.krmangalam.edu.in/_next/image?url=%2Fimg%2Fimages%2Fhome%2Ftestimonials%2Fstudent-images%2Fmuskan.webp&w=1920&q=75"
  },
  {
    id: 15,
    name: "Aaditya Raj",
    role: "BBA MBA Integrated",
    quote: "“The integrated management curriculum, live consulting projects, and corporate guest lectures by industry leaders prepared me for high-stakes business environments. KRMU's incubation centre also provided immense support for student startups.”",
    image: "https://www.krmangalam.edu.in/_next/image?url=%2Fimg%2Fimages%2Fhome%2Ftestimonials%2Fstudent-images%2Faaditya-raj.webp&w=1920&q=75"
  }
];

function initTestimonials() {
  const sec = Array.from(document.querySelectorAll('section')).find(s => s.textContent.includes('Testimonials'));
  if (!sec) return;

  const nameEl = sec.querySelector('h3.text-brand-gold');
  const roleEl = nameEl ? nameEl.nextElementSibling : null;
  const quoteEl = sec.querySelector('p.italic') || sec.querySelector('p.leading-relaxed');
  const mainImg = sec.querySelector('img.rounded-\\[16px\\]') || sec.querySelector('.group img');
  const avatarButtons = sec.querySelectorAll('button[aria-label*="testimonial"]');

  let currentIndex = 0;
  let autoRotateTimer = null;

  function updateTestimonial(idx) {
    currentIndex = idx;
    const item = TESTIMONIALS[idx % TESTIMONIALS.length];
    if (!item) return;

    // Smooth transition effect
    if (quoteEl) {
      quoteEl.style.opacity = '0';
      quoteEl.style.transform = 'translateY(6px)';
      quoteEl.style.transition = 'all 0.3s ease';
      setTimeout(() => {
        quoteEl.textContent = item.quote;
        quoteEl.style.opacity = '1';
        quoteEl.style.transform = 'translateY(0)';
      }, 150);
    }

    if (nameEl) nameEl.textContent = item.name;
    if (roleEl) roleEl.textContent = item.role;

    if (mainImg) {
      mainImg.style.opacity = '0.5';
      mainImg.src = item.image;
      setTimeout(() => { mainImg.style.opacity = '1'; }, 200);
    }

    // Update avatar styles
    avatarButtons.forEach((btn, bIdx) => {
      if (bIdx === idx) {
        btn.classList.add('scale-110', 'ring-[3px]', 'ring-brand-gold', 'opacity-100', 'z-10', 'shadow-2xl');
        btn.classList.remove('scale-90', 'opacity-40');
      } else {
        btn.classList.remove('scale-110', 'ring-[3px]', 'opacity-100', 'shadow-2xl');
        btn.classList.add('scale-90', 'opacity-40');
      }
    });
  }

  avatarButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      updateTestimonial(index);
      resetAutoRotate();
    });
  });

  function startAutoRotate() {
    autoRotateTimer = setInterval(() => {
      const nextIndex = (currentIndex + 1) % TESTIMONIALS.length;
      updateTestimonial(nextIndex);
    }, 6000);
  }

  function resetAutoRotate() {
    clearInterval(autoRotateTimer);
    startAutoRotate();
  }

  sec.addEventListener('mouseenter', () => clearInterval(autoRotateTimer));
  sec.addEventListener('mouseleave', () => startAutoRotate());

  startAutoRotate();
}

// ------------------------------------------------------------
// 6. RESEARCH SECTION COUNTER ANIMATION
// ------------------------------------------------------------
function initResearchCounters() {
  const researchSection = Array.from(document.querySelectorAll('div, section')).find(el => 
    el.textContent.includes('Engage in Leading-Edge Research') || el.textContent.includes('High-End Teaching and Research Labs')
  );
  if (!researchSection) return;

  const counters = [
    { target: 100, suffix: '+', label: 'High-End Labs' },
    { target: 4000, suffix: '+', label: 'Publications' },
    { target: 10, suffix: '+ Cr', label: 'Grants' },
    { target: 150, suffix: '+', label: 'Patents' }
  ];

  let animated = false;
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !animated) {
      animated = true;
      runCounterAnimation();
    }
  }, { threshold: 0.3 });

  observer.observe(researchSection);

  function runCounterAnimation() {
    const numberNodes = researchSection.querySelectorAll('h3, h4, span, div');
    const candidates = Array.from(numberNodes).filter(n => /^\s*(\d+[\d,]*\+?)/.test(n.textContent.trim()));

    candidates.forEach((node, i) => {
      const text = node.textContent.trim();
      const numMatch = text.match(/\d[\d,]*/);
      if (!numMatch) return;
      const finalVal = parseInt(numMatch[0].replace(/,/g, ''), 10);
      const suffix = text.replace(numMatch[0], '').trim();

      let current = 0;
      const step = Math.ceil(finalVal / 50);
      const timer = setInterval(() => {
        current += step;
        if (current >= finalVal) {
          current = finalVal;
          clearInterval(timer);
        }
        node.textContent = current.toLocaleString() + suffix;
      }, 30);
    });
  }
}

// ------------------------------------------------------------
// 7. MODALS & POPUPS
// ------------------------------------------------------------
const SEARCH_INDEX = [
  // Schools
  { title: "Zenith School of AI", category: "Academic School", url: "/schools/zenith-school-of-ai", desc: "India's pioneering artificial intelligence and frontier computing school." },
  { title: "School of Engineering & Technology", category: "Academic School", url: "/schools/engineering", desc: "B.Tech CSE, Data Science, Cyber Security, Mechanical & Civil." },
  { title: "School of Management & Commerce", category: "Academic School", url: "/schools/management", desc: "BBA, MBA, B.Com (Hons), Finance, Marketing & HR specializations." },
  { title: "School of Legal Studies", category: "Academic School", url: "/schools/law", desc: "BA LL.B, BBA LL.B, LL.B, LL.M approved by Bar Council of India (BCI)." },
  { title: "School of Medical & Allied Sciences", category: "Academic School", url: "/schools/pharmacy", desc: "B.Pharm, D.Pharm, M.Pharm approved by Pharmacy Council of India (PCI)." },
  { title: "School of Physiotherapy & Rehabilitation Sciences", category: "Academic School", url: "/schools/physiotherapy", desc: "Bachelor of Physiotherapy (BPT), Master of Physiotherapy (MPT)." },
  { title: "School of Architecture & Design", category: "Academic School", url: "/schools/architecture", desc: "B.Arch approved by Council of Architecture (COA), B.Des Interior Design." },
  { title: "School of Basic and Applied Sciences", category: "Academic School", url: "/schools/sciences", desc: "Forensic Science, Physics, Chemistry, Mathematics, Biotechnology." },
  { title: "School of Agricultural Sciences", category: "Academic School", url: "/schools/agriculture", desc: "B.Sc. (Hons) Agriculture with hands-on agronomy farms." },
  
  // Courses
  { title: "B.Tech Computer Science & Engineering (AI & ML)", category: "UG Course", url: "/programmes/b-tech-cse-ai-ml", desc: "4-Year Bachelor of Technology with industry tie-ups." },
  { title: "MBA - Dual Specialization", category: "PG Course", url: "/programmes/mba", desc: "2-Year Master of Business Administration with paid internships." },
  { title: "B.Sc. (Hons) Forensic Science", category: "UG Course", url: "/programmes/bsc-forensic-science", desc: "3-Year forensic crime investigation, ballistics, and cyber forensics." },
  { title: "B.Pharm (Bachelor of Pharmacy)", category: "UG Course", url: "/programmes/b-pharm", desc: "4-Year professional pharmacy curriculum with hospital training." },
  { title: "BA LL.B (Hons) - 5 Years Integrated", category: "UG Law Course", url: "/programmes/ba-llb", desc: "Integrated law degree with moot court and judicial internship." },
  { title: "MCA (Master of Computer Applications)", category: "PG Course", url: "/programmes/mca", desc: "2-Year postgraduate program in cloud computing, AI, and DevOps." },
  { title: "Ph.D. Programmes (Full-Time & Part-Time)", category: "Doctoral", url: "/programmes/phd", desc: "Doctoral research fellowships across Engineering, Law, Management & Science." },

  // Admissions & Life
  { title: "KREE 2026 Entrance Examination", category: "Admissions", url: "/admissions/kree", desc: "K.R. Mangalam Entrance Exam syllabus, dates, and scholarship cutoffs." },
  { title: "Scholarships 2026 (Up to 100% Fee Waiver)", category: "Financial Aid", url: "/admissions/scholarships", desc: "Merit scholarships, sports scholarships, and defence personnel grants." },
  { title: "Campus Hostels & Residential Facilities", category: "Campus Life", url: "/life-at-krmu/hostels", desc: "Separate AC hostels for boys and girls with gym, mess, and high-speed Wi-Fi." },
  { title: "Placements 2026 (Highest ₹56.6 LPA)", category: "Placements", url: "/placements", desc: "800+ Top Recruiters: Google, Amazon, Microsoft, Adobe, Deloitte." },
  { title: "Schedule a Campus Visit", category: "Visit KRMU", url: "#schedule-visit", desc: "Book an guided campus tour in Gurugram NCR." }
];

function initModals() {
  createModalsDOM();

  // Search Button Trigger
  const searchBtn = document.querySelector('button[aria-label="Search"]');
  if (searchBtn) {
    searchBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal('search-modal');
    });
  }

  // Download Prospectus Button Triggers
  document.querySelectorAll('button, a').forEach(el => {
    const text = el.textContent.trim().toUpperCase();
    if (text === 'DOWNLOAD PROSPECTUS') {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openModal('prospectus-modal');
      });
    } else if (text === 'SCHEDULE YOUR VISIT TO KRMU CAMPUS') {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openModal('visit-modal');
      });
    }
  });

  // Apply Now modal trigger for buttons that don't have direct external href
  document.querySelectorAll('button').forEach(btn => {
    if (btn.textContent.trim().toUpperCase() === 'APPLY NOW') {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal('apply-modal');
      });
    }
  });

  // Global Escape Key to close any active modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
    }
  });
}

function openModal(modalId, params = {}) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  if (modalId === 'search-modal') {
    const input = modal.querySelector('input');
    if (input) {
      input.value = '';
      input.focus();
      renderSearchResults('', modal.querySelector('#search-results'));
    }
  }

  if (modalId === 'prospectus-modal' && params.stream) {
    const select = modal.querySelector('select[name="stream"]');
    if (select) select.value = params.stream;
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

function closeAllModals() {
  document.querySelectorAll('.krmu-modal-backdrop').forEach(m => m.classList.remove('active'));
  document.body.style.overflow = '';
}

function renderSearchResults(query, container) {
  if (!container) return;
  const q = query.toLowerCase().trim();

  let matches = SEARCH_INDEX;
  if (q.length > 0) {
    matches = SEARCH_INDEX.filter(item => 
      item.title.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  }

  if (matches.length === 0) {
    container.innerHTML = `
      <div class="py-12 text-center text-white/50 font-poppins">
        <svg class="w-12 h-12 mx-auto mb-3 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <p class="text-base font-medium">No results found for "${query}"</p>
        <p class="text-xs mt-1 text-white/40">Try searching for "B.Tech", "AI", "MBA", "Hostels", or "Law"</p>
      </div>
    `;
    return;
  }

  container.innerHTML = matches.map(item => `
    <a href="${item.url}" class="flex flex-col p-3.5 rounded-lg bg-white/5 hover:bg-white/10 transition border border-white/5 hover:border-brand-gold/30 group">
      <div class="flex items-center justify-between">
        <span class="text-sm font-semibold text-white group-hover:text-brand-gold transition">${item.title}</span>
        <span class="text-[11px] font-medium px-2 py-0.5 rounded bg-brand-gold/20 text-brand-gold">${item.category}</span>
      </div>
      <p class="text-xs text-white/60 mt-1 line-clamp-1">${item.desc}</p>
    </a>
  `).join('');
}

function createModalsDOM() {
  const container = document.createElement('div');
  container.id = 'krmu-modals-root';
  container.innerHTML = `
    <!-- 1. SEARCH MODAL -->
    <div id="search-modal" class="krmu-modal-backdrop fixed inset-0 z-[99999] bg-black/80 backdrop-blur-md flex items-start justify-center pt-16 px-4">
      <div class="krmu-modal-content bg-[#061623] border border-white/15 w-full max-w-2xl rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        <!-- Search Header -->
        <div class="p-4 border-b border-white/10 flex items-center gap-3">
          <svg class="w-5 h-5 text-brand-gold shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input id="search-input" type="text" placeholder="Search courses, schools, admissions, fees..." class="w-full bg-transparent text-white placeholder-white/40 focus:outline-none text-base font-poppins" />
          <button class="modal-close-btn p-1 text-white/60 hover:text-white transition cursor-pointer text-xl" onclick="closeModal('search-modal')">&times;</button>
        </div>
        <!-- Quick search tags -->
        <div class="px-4 py-2.5 bg-black/30 border-b border-white/5 flex flex-wrap gap-2 text-xs">
          <span class="text-white/40 font-medium self-center">Popular:</span>
          <button class="search-tag px-2.5 py-1 rounded-full bg-white/5 hover:bg-brand-gold hover:text-black text-white/80 transition" onclick="setQuickSearch('Zenith AI')">Zenith AI</button>
          <button class="search-tag px-2.5 py-1 rounded-full bg-white/5 hover:bg-brand-gold hover:text-black text-white/80 transition" onclick="setQuickSearch('B.Tech CSE')">B.Tech CSE</button>
          <button class="search-tag px-2.5 py-1 rounded-full bg-white/5 hover:bg-brand-gold hover:text-black text-white/80 transition" onclick="setQuickSearch('MBA')">MBA</button>
          <button class="search-tag px-2.5 py-1 rounded-full bg-white/5 hover:bg-brand-gold hover:text-black text-white/80 transition" onclick="setQuickSearch('Law')">Law</button>
          <button class="search-tag px-2.5 py-1 rounded-full bg-white/5 hover:bg-brand-gold hover:text-black text-white/80 transition" onclick="setQuickSearch('Scholarships')">Scholarships</button>
        </div>
        <!-- Results Container -->
        <div id="search-results" class="p-4 overflow-y-auto space-y-2 flex-1"></div>
      </div>
    </div>

    <!-- 2. DOWNLOAD PROSPECTUS MODAL -->
    <div id="prospectus-modal" class="krmu-modal-backdrop fixed inset-0 z-[99999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div class="krmu-modal-content bg-[#061623] border border-brand-gold/30 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden relative">
        <div class="bg-gradient-to-r from-[#CB000D] to-[#800008] p-6 text-white relative">
          <button class="absolute top-4 right-4 text-white/80 hover:text-white text-2xl" onclick="closeModal('prospectus-modal')">&times;</button>
          <span class="text-brand-gold text-xs font-semibold tracking-wider uppercase">Academic Session 2026-27</span>
          <h3 class="text-xl font-bold font-poppins mt-1">Download Official Prospectus</h3>
          <p class="text-white/80 text-xs mt-1">Get comprehensive syllabus, fee structure, hostel details & placement statistics.</p>
        </div>
        <form id="prospectus-form" class="p-6 space-y-4" onsubmit="handleProspectusSubmit(event)">
          <div>
            <label class="block text-xs font-medium text-white/80 mb-1">Full Name *</label>
            <input type="text" required placeholder="Enter student name" class="w-full bg-white/5 border border-white/15 rounded-lg px-3.5 py-2.5 text-white text-sm focus:border-brand-gold focus:outline-none" />
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-medium text-white/80 mb-1">Email Address *</label>
              <input type="email" required placeholder="student@example.com" class="w-full bg-white/5 border border-white/15 rounded-lg px-3.5 py-2.5 text-white text-sm focus:border-brand-gold focus:outline-none" />
            </div>
            <div>
              <label class="block text-xs font-medium text-white/80 mb-1">Mobile Number *</label>
              <input type="tel" required pattern="[0-9]{10}" placeholder="10-digit number" class="w-full bg-white/5 border border-white/15 rounded-lg px-3.5 py-2.5 text-white text-sm focus:border-brand-gold focus:outline-none" />
            </div>
          </div>
          <div>
            <label class="block text-xs font-medium text-white/80 mb-1">School / Programme of Interest *</label>
            <select name="stream" class="w-full bg-[#0a1a29] border border-white/15 rounded-lg px-3.5 py-2.5 text-white text-sm focus:border-brand-gold focus:outline-none">
              <option value="Zenith School of AI">Zenith School of AI (B.Tech / MCA in AI & ML)</option>
              <option value="School of Engineering & Technology">School of Engineering & Technology (B.Tech / M.Tech)</option>
              <option value="School of Management & Commerce">School of Management & Commerce (BBA / MBA / B.Com)</option>
              <option value="School of Legal Studies">School of Legal Studies (BA LL.B / BBA LL.B / LL.M)</option>
              <option value="School of Medical & Allied Sciences">School of Medical & Allied Sciences (B.Pharm / D.Pharm)</option>
              <option value="School of Architecture & Design">School of Architecture & Design (B.Arch / B.Des)</option>
              <option value="School of Basic & Applied Sciences">School of Basic & Applied Sciences (Forensic Science / Biotech)</option>
              <option value="School of Agricultural Sciences">School of Agricultural Sciences (B.Sc. Agriculture)</option>
              <option value="Doctoral Programmes">Ph.D. Research Programmes</option>
            </select>
          </div>
          <div class="pt-2">
            <button type="submit" class="w-full bg-[#CB000D] hover:bg-[#a9000a] text-white py-3 rounded-lg font-semibold text-sm transition shadow-lg cursor-pointer flex items-center justify-center gap-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
              Download PDF Prospectus
            </button>
          </div>
          <p class="text-[11px] text-white/40 text-center">Your privacy is respected. You will receive an instant download link.</p>
        </form>
      </div>
    </div>

    <!-- 3. APPLY NOW MODAL -->
    <div id="apply-modal" class="krmu-modal-backdrop fixed inset-0 z-[99999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div class="krmu-modal-content bg-[#061623] border border-white/20 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden relative">
        <div class="bg-[#CB000D] p-6 text-white relative">
          <button class="absolute top-4 right-4 text-white/80 hover:text-white text-2xl" onclick="closeModal('apply-modal')">&times;</button>
          <span class="text-brand-gold text-xs font-semibold tracking-wider uppercase">Admissions Open 2026-27</span>
          <h3 class="text-xl font-bold font-poppins mt-1">Start Your Application to KRMU</h3>
          <p class="text-white/80 text-xs mt-1">Join a NAAC 'A' accredited premier private university in Delhi-NCR.</p>
        </div>
        <form class="p-6 space-y-4" onsubmit="handleApplySubmit(event)">
          <div>
            <label class="block text-xs font-medium text-white/80 mb-1">Candidate Full Name *</label>
            <input type="text" required placeholder="Enter your full name" class="w-full bg-white/5 border border-white/15 rounded-lg px-3.5 py-2.5 text-white text-sm focus:border-brand-gold focus:outline-none" />
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-medium text-white/80 mb-1">Email ID *</label>
              <input type="email" required placeholder="candidate@email.com" class="w-full bg-white/5 border border-white/15 rounded-lg px-3.5 py-2.5 text-white text-sm focus:border-brand-gold focus:outline-none" />
            </div>
            <div>
              <label class="block text-xs font-medium text-white/80 mb-1">Mobile (+91) *</label>
              <input type="tel" required pattern="[0-9]{10}" placeholder="10-digit number" class="w-full bg-white/5 border border-white/15 rounded-lg px-3.5 py-2.5 text-white text-sm focus:border-brand-gold focus:outline-none" />
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-medium text-white/80 mb-1">State *</label>
              <input type="text" required placeholder="e.g. Haryana, Delhi" class="w-full bg-white/5 border border-white/15 rounded-lg px-3.5 py-2.5 text-white text-sm focus:border-brand-gold focus:outline-none" />
            </div>
            <div>
              <label class="block text-xs font-medium text-white/80 mb-1">City *</label>
              <input type="text" required placeholder="e.g. Gurugram" class="w-full bg-white/5 border border-white/15 rounded-lg px-3.5 py-2.5 text-white text-sm focus:border-brand-gold focus:outline-none" />
            </div>
          </div>
          <div>
            <label class="block text-xs font-medium text-white/80 mb-1">Course Desired *</label>
            <input type="text" required placeholder="e.g. B.Tech Computer Science, MBA, B.Pharm, Law" class="w-full bg-white/5 border border-white/15 rounded-lg px-3.5 py-2.5 text-white text-sm focus:border-brand-gold focus:outline-none" />
          </div>
          <div class="pt-2">
            <button type="submit" class="w-full bg-brand-gold hover:bg-yellow-500 text-gray-950 py-3 rounded-lg font-bold text-sm transition shadow-lg cursor-pointer">
              Submit & Proceed to Application Portal &rarr;
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- 4. SCHEDULE CAMPUS VISIT MODAL -->
    <div id="visit-modal" class="krmu-modal-backdrop fixed inset-0 z-[99999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div class="krmu-modal-content bg-[#061623] border border-white/20 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden relative">
        <div class="bg-[#0a1a29] border-b border-white/10 p-6 text-white relative">
          <button class="absolute top-4 right-4 text-white/80 hover:text-white text-2xl" onclick="closeModal('visit-modal')">&times;</button>
          <span class="text-brand-gold text-xs font-semibold tracking-wider uppercase">Experience KRMU Campus</span>
          <h3 class="text-xl font-bold font-poppins mt-1">Schedule Your Campus Visit</h3>
          <p class="text-white/70 text-xs mt-1">Explore our 26+ acre scenic campus nestled in the tranquil Aravalli hills, Gurugram.</p>
        </div>
        <form class="p-6 space-y-4" onsubmit="handleVisitSubmit(event)">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-medium text-white/80 mb-1">Preferred Date *</label>
              <input type="date" required class="w-full bg-white/5 border border-white/15 rounded-lg px-3.5 py-2.5 text-white text-sm focus:border-brand-gold focus:outline-none" />
            </div>
            <div>
              <label class="block text-xs font-medium text-white/80 mb-1">Time Slot *</label>
              <select class="w-full bg-[#0a1a29] border border-white/15 rounded-lg px-3.5 py-2.5 text-white text-sm focus:border-brand-gold focus:outline-none">
                <option>10:00 AM - 11:30 AM</option>
                <option>12:00 PM - 01:30 PM</option>
                <option>02:30 PM - 04:00 PM</option>
              </select>
            </div>
          </div>
          <div>
            <label class="block text-xs font-medium text-white/80 mb-1">Your Name *</label>
            <input type="text" required placeholder="Full name" class="w-full bg-white/5 border border-white/15 rounded-lg px-3.5 py-2.5 text-white text-sm focus:border-brand-gold focus:outline-none" />
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-medium text-white/80 mb-1">Phone Number *</label>
              <input type="tel" required pattern="[0-9]{10}" placeholder="10-digit mobile" class="w-full bg-white/5 border border-white/15 rounded-lg px-3.5 py-2.5 text-white text-sm focus:border-brand-gold focus:outline-none" />
            </div>
            <div>
              <label class="block text-xs font-medium text-white/80 mb-1">No. of Visitors *</label>
              <select class="w-full bg-[#0a1a29] border border-white/15 rounded-lg px-3.5 py-2.5 text-white text-sm focus:border-brand-gold focus:outline-none">
                <option>1 Person</option>
                <option>2 Persons</option>
                <option>3 Persons</option>
                <option>4+ Family Members</option>
              </select>
            </div>
          </div>
          <div class="pt-2">
            <button type="submit" class="w-full bg-[#CB000D] hover:bg-[#a9000a] text-white py-3 rounded-lg font-bold text-sm transition shadow-lg cursor-pointer">
              Confirm Guided Tour Appointment
            </button>
          </div>
        </form>
      </div>
    </div>
  `;
  document.body.appendChild(container);

  // Hook live search listener
  const searchInput = document.getElementById('search-input');
  const resultsContainer = document.getElementById('search-results');
  if (searchInput && resultsContainer) {
    searchInput.addEventListener('input', (e) => {
      renderSearchResults(e.target.value, resultsContainer);
    });
  }
}

// Global functions for modal actions
window.setQuickSearch = function(query) {
  const input = document.getElementById('search-input');
  const container = document.getElementById('search-results');
  if (input && container) {
    input.value = query;
    renderSearchResults(query, container);
  }
};

window.handleProspectusSubmit = function(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('button[type="submit"]');
  const origText = btn.innerHTML;
  btn.innerHTML = `
    <svg class="animate-spin h-4 w-4 text-white inline-block mr-2" viewBox="0 0 24 24" fill="none"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg>
    Preparing Brochure...
  `;
  setTimeout(() => {
    form.innerHTML = `
      <div class="py-8 text-center text-white space-y-3">
        <div class="w-12 h-12 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto text-2xl font-bold">✓</div>
        <h4 class="text-lg font-bold font-poppins text-brand-gold">Prospectus Ready!</h4>
        <p class="text-xs text-white/80 max-w-sm mx-auto">Your official K.R. Mangalam University Prospectus 2026-27 has been generated.</p>
        <div class="pt-2">
          <a href="https://www.krmangalam.edu.in/" target="_blank" class="inline-block bg-[#CB000D] hover:bg-[#a9000a] text-white px-6 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider">
            Download PDF Directly
          </a>
        </div>
      </div>
    `;
  }, 1200);
};

window.handleApplySubmit = function(e) {
  e.preventDefault();
  const form = e.target;
  form.innerHTML = `
    <div class="py-8 text-center text-white space-y-3">
      <div class="w-12 h-12 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto text-2xl font-bold">✓</div>
      <h4 class="text-lg font-bold font-poppins text-brand-gold">Application Initiated!</h4>
      <p class="text-xs text-white/80 max-w-sm mx-auto">Our admissions counselor will contact you shortly with your application ID and scholarship eligibility.</p>
      <button onclick="closeModal('apply-modal')" class="mt-4 px-6 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-medium text-white">
        Close Window
      </button>
    </div>
  `;
};

window.handleVisitSubmit = function(e) {
  e.preventDefault();
  const form = e.target;
  form.innerHTML = `
    <div class="py-8 text-center text-white space-y-3">
      <div class="w-12 h-12 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto text-2xl font-bold">✓</div>
      <h4 class="text-lg font-bold font-poppins text-brand-gold">Campus Tour Booked!</h4>
      <p class="text-xs text-white/80 max-w-sm mx-auto">We look forward to welcoming you to K.R. Mangalam University. A confirmation SMS with directions and gate entry pass has been dispatched.</p>
      <button onclick="closeModal('visit-modal')" class="mt-4 px-6 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-medium text-white">
        Done
      </button>
    </div>
  `;
};

// ------------------------------------------------------------
// 8. FLOATING QUICK ACTION WIDGETS
// ------------------------------------------------------------
function initFloatingWidgets() {
  const floatingDiv = document.createElement('div');
  floatingDiv.className = 'fixed right-4 bottom-6 z-40 flex flex-col items-end gap-3';
  floatingDiv.innerHTML = `
    <!-- Back to top button -->
    <button id="back-to-top" class="w-10 h-10 rounded-full bg-[#061623] border border-white/20 text-white flex items-center justify-center shadow-2xl opacity-0 pointer-events-none transition-all duration-300 hover:bg-[#CB000D] hover:scale-110 cursor-pointer" title="Back to top">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 15l7-7 7 7"/></svg>
    </button>
    
    <!-- WhatsApp Floating Action -->
    <a href="https://api.whatsapp.com/send/?phone=919311256339&text=Hello%20KRMU%20Admissions" target="_blank" rel="noopener noreferrer" class="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition duration-300 cursor-pointer" title="Chat on WhatsApp">
      <img src="https://truthful-cabbage-82fd27e8f6.media.strapiapp.com/whatsappicon_e01d55ec82.svg" alt="WhatsApp" class="w-6 h-6 filter brightness-0 invert" />
    </a>

    <!-- Sticky Enquire Now tab on right side -->
    <button onclick="openModal('apply-modal')" class="fixed right-0 top-1/2 -translate-y-1/2 bg-[#CB000D] hover:bg-[#a9000a] text-white text-xs font-semibold py-3 px-1.5 rounded-l-md uppercase tracking-wider shadow-2xl transition cursor-pointer z-40 writing-vertical" style="writing-mode: vertical-rl; transform: translateY(-50%) rotate(180deg);">
      ⚡ Enquire Now 2026-27
    </button>
  `;
  document.body.appendChild(floatingDiv);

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


// ------------------------------------------------------------
// 9. CLIENT ROUTER & LINK NORMALIZER
// ------------------------------------------------------------
function initLinkRouting() {
  const routeMap = {
    '/': 'index.html',
    '/programmes': 'programmes.html',
    '/admissions': 'admissions.html',
    '/placements': 'placements.html',
    '/about-us': 'about-us.html',
    '/contact-us': 'contact-us.html',
    '/careers': 'careers.html',
    '/iqac': 'iqac.html',
    '/disclosure2018-2023': 'disclosure2018-2023.html',
    '/blog': 'blog.html',
    '/kree': 'kree.html',
    '/fee-structure': 'fee-structure.html',
    '/hostel': 'hostel.html',
    '/leadership': 'leadership.html',
    '/academic-calendar': 'academic-calendar.html',
    '/mandatory-disclosures': 'mandatory-disclosures.html',
    '/cif': 'cif.html',
    '/swayam': 'swayam.html',
    '/feedback': 'feedback.html',
    '/examination': 'examination.html',
    '/financial-assistance': 'financial-assistance.html',
    '/accreditations-recognition-and-approvals': 'accreditations-recognition-and-approvals.html',
    '/school-of-engineering-and-technology': 'school-of-engineering-and-technology.html',
    '/school-of-management-and-commerce': 'school-of-management-and-commerce.html',
    '/school-of-legal-studies': 'school-of-legal-studies.html',
    '/school-of-medical-and-allied-sciences': 'school-of-medical-and-allied-sciences.html',
    '/school-of-basic-and-applied-sciences': 'school-of-basic-and-applied-sciences.html',
    '/school-of-agricultural-sciences': 'school-of-agricultural-sciences.html',
    '/school-of-architecture-design': 'school-of-architecture-design.html',
    '/school-of-education': 'school-of-education.html',
    '/school-of-liberal-arts': 'school-of-liberal-arts.html',
    '/school-of-hotel-management-and-catering-technology': 'school-of-hotel-management-and-catering-technology.html',
    '/school-of-physiotherapy-and-rehabilitation-sciences': 'school-of-physiotherapy-and-rehabilitation-sciences.html',
    '/school-of-emerging-media-and-creator-economy': 'school-of-emerging-media-and-creator-economy.html',
    '/research-overview': 'research-overview.html',
    '/research': 'research-overview.html',
    '/why-krmu/life-at-krmu': 'life-at-krmu.html',
    '/life-at-krmu': 'life-at-krmu.html',
    '/campus-tour': '#visit-modal'
  };

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) return;

    let targetPath = href;
    if (href.startsWith('https://www.krmangalam.edu.in/') || href.startsWith('https://krmangalam.edu.in/')) {
      targetPath = href.replace(/^https?:\/\/(www\.)?krmangalam\.edu\.in/, '');
    }

    if (targetPath.startsWith('/')) {
      const cleanPath = targetPath.split('?')[0].replace(/\/+$/, '') || '/';
      
      if (cleanPath === '/campus-tour') {
        e.preventDefault();
        openModal('visit-modal');
        return;
      }

      if (window.location.protocol === 'file:') {
        e.preventDefault();
        const targetFile = routeMap[cleanPath] || (cleanPath.slice(1) + '.html');
        let prefix = '';
        if (window.location.pathname.includes('/programmes/') || window.location.pathname.includes('/admissions/') || window.location.pathname.includes('/placements/') || window.location.pathname.includes('/about-us/') || window.location.pathname.includes('/contact-us/') || window.location.pathname.includes('/research/') || window.location.pathname.includes('/research-overview/') || window.location.pathname.includes('/life-at-krmu/')) {
          prefix = '../';
        } else if (window.location.pathname.includes('/why-krmu/life-at-krmu/')) {
          prefix = '../../';
        }
        window.location.href = prefix + targetFile;
      } else {
        // Handle dev servers like Five Server / Live Server
        if (routeMap[cleanPath] && cleanPath !== '/') {
          e.preventDefault();
          window.location.href = cleanPath;
        } else if (cleanPath !== '/' && !cleanPath.endsWith('.pdf') && !cleanPath.includes('.')) {
          // If the route is not in local bundle, open the live page seamlessly to prevent 404
          e.preventDefault();
          window.open('https://www.krmangalam.edu.in' + targetPath, '_blank');
        }
      }
    }
  });
}
