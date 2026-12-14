// ------------------------------------------------------------
// 7. MODALS & FORMS
// ------------------------------------------------------------
export const SEARCH_INDEX = [
  { title: "Zenith School of AI", category: "Academic School", url: "/schools/ai", desc: "B.Tech CSE in Artificial Intelligence and Machine Learning in collaboration with top tech giants." },
  { title: "School of Engineering and Technology", category: "Academic School", url: "/schools/engineering", desc: "Mechanical, Civil, CSE, ECE, Robotics, and Smart Infrastructure." },
  { title: "School of Management and Commerce", category: "Academic School", url: "/schools/management", desc: "BBA, MBA, B.Com (Hons) with international business analytics and fintech certifications." },
  { title: "School of Legal Studies", category: "Academic School", url: "/schools/law", desc: "BA LL.B (Hons), BBA LL.B (Hons), LL.M accredited by the Bar Council of India." },
  { title: "School of Medical and Allied Sciences", category: "Academic School", url: "/schools/pharmacy", desc: "PCI-approved B.Pharm, M.Pharm, D.Pharm with advanced pharmacology laboratories." },
  { title: "School of Architecture & Design", category: "Academic School", url: "/schools/architecture", desc: "COA-approved B.Arch, B.Des Interior Design, Product Design and Animation." },
  { title: "B.Tech Computer Science & Engineering (AI & ML)", category: "UG Course", url: "/programmes", desc: "4-Year Bachelor of Technology with industry tie-ups." },
  { title: "MBA - Dual Specialization", category: "PG Course", url: "/programmes", desc: "2-Year Master of Business Administration with paid internships." },
  { title: "KREE 2026 Entrance Examination", category: "Admissions", url: "/kree", desc: "K.R. Mangalam Entrance Exam syllabus, dates, and scholarship cutoffs." },
  { title: "Scholarships 2026 (Up to 100% Fee Waiver)", category: "Financial Aid", url: "/fee-structure", desc: "Merit scholarships, sports scholarships, and defence personnel grants." },
  { title: "Campus Hostels & Residential Facilities", category: "Campus Life", url: "/hostel", desc: "Separate AC hostels for boys and girls with gym, mess, and high-speed Wi-Fi." },
  { title: "Placements 2026 (Highest ₹56.6 LPA)", category: "Placements", url: "/placements", desc: "800+ Top Recruiters: Google, Amazon, Microsoft, Adobe, Deloitte." }
];

export function openModal(modalId, params = {}) {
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

export function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

export function closeAllModals() {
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
      <div class="text-center py-8 text-white/50">
        <p class="text-sm">No matches found for "${query}"</p>
        <p class="text-xs mt-1">Try searching for "B.Tech", "MBA", "AI", or "Hostel"</p>
      </div>
    `;
    return;
  }

  container.innerHTML = matches.map(item => `
    <a href="${item.url}" class="block p-3 rounded-lg bg-white/5 hover:bg-white/10 transition border border-white/5 group">
      <div class="flex items-center justify-between">
        <span class="text-xs uppercase tracking-wider text-brand-gold font-semibold">${item.category}</span>
        <svg class="w-3.5 h-3.5 text-white/40 group-hover:text-white transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
      </div>
      <h4 class="text-white font-medium text-sm mt-0.5 group-hover:text-brand-gold transition">${item.title}</h4>
      <p class="text-xs text-white/60 mt-1 line-clamp-1">${item.desc}</p>
    </a>
  `).join('');
}

export function initModals() {
  // Expose global helpers for inline buttons
  window.openModal = openModal;
  window.closeModal = closeModal;
  window.closeAllModals = closeAllModals;
  window.setQuickSearch = (val) => {
    const input = document.getElementById('search-input');
    if (input) {
      input.value = val;
      renderSearchResults(val, document.getElementById('search-results'));
    }
  };

  // Search Button Trigger
  const searchBtn = document.querySelector('button[aria-label="Search"]');
  if (searchBtn) {
    searchBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal('search-modal');
    });
  }

  // Live search input listener
  const searchInput = document.getElementById('search-input');
  const resultsContainer = document.getElementById('search-results');
  if (searchInput && resultsContainer) {
    searchInput.addEventListener('input', (e) => {
      renderSearchResults(e.target.value, resultsContainer);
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

  // Apply Now modal trigger
  document.querySelectorAll('button').forEach(btn => {
    if (btn.textContent.trim().toUpperCase() === 'APPLY NOW') {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal('apply-modal');
      });
    }
  });

  // Global Escape Key to close active modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });
}
