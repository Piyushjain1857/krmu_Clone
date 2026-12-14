# K.R. Mangalam University Website Clone

A high-fidelity, pixel-accurate, and interactive clone of the official [K.R. Mangalam University](https://www.krmangalam.edu.in/) website.

## Features Included

- **Header & Navigation**:
  - Top utility announcement bar (Careers, IQAC, NAAC, Blog, Library, Contact, Toll-Free numbers, WhatsApp, Facebook, LinkedIn).
  - Main brand header with official crest and NAAC 'A' accreditation logo.
  - Interactive Desktop Mega Menus:
    - **Academic** (Zenith School of AI, Engineering & Technology, Management & Commerce, Legal Studies, Medical & Allied Sciences, Physiotherapy, Liberal Arts, Architecture & Design, Education, Agricultural Sciences).
    - **Admissions** (KREE 2026, Fee Structure, Scholarships, Admission Process, Eligibility).
    - **Placements** (Highest Package ₹56.6 LPA, Top Recruiters, Placement Records).
    - **Research** (Research & Development Cell, Centres of Excellence, Publications, Grants).
    - **Life at KRMU** (Hostels, Sports Complex, Clubs & Societies, Transport, Healthcare).
    - **About Us** (Legacy, Chancellor & VC Messages, Leadership, Accreditations).
  - Full Mobile Offcanvas Drawer with smooth transition and multi-level accordions.
  - Interactive Search Modal with live search suggestions across courses, schools, and admissions.
  - Action buttons: "DOWNLOAD PROSPECTUS" (with interactive modal & brochure generator) and "APPLY NOW".

- **Hero Section**:
  - Full-width background campus video with high-res poster fallback.
  - Floating video controls: Audio Mute/Unmute toggle and Pause/Play toggle.
  - "We Shape Futures" hero typography and tagline.
  - Quick Category filter tabs: "Explore K.R. Mangalam", "Undergraduate", "Postgraduate", "Doctoral", "Diploma".
  - Floating 360° Virtual Tour badge.

- **Over a Decade of Educational Excellence**:
  - NAAC 'A' Accreditation and statutory recognition badges (UGC, AICTE, BCI, PCI, COA, NCTE).
  - Video showcase cards: Aarambh 2025 and Vasudha Global Connect.
  - Global Recruiters showcase (Google, Amazon, Microsoft, Adobe, Cisco, EY, Deloitte, etc.) with ₹56.6 LPA student highlights.

- **Why KRMU? A Closer Look at Life@KRMU**:
  - Category tabs: Events, Facilities, Clubs & Societies.
  - Campus slides horizontal carousel with previous/next controls.
  - Celebrity visits horizontal carousel.

- **Testimonials (Voices of KRMU)**:
  - Interactive student carousel featuring 15 authentic student stories (Anushka Nath Roy, Gunjan Rajput, Aman Kumar, etc.).
  - Student photo, program badge, degree role, and authentic quotes.
  - Interactive clickable student avatar strip with auto-rotation every 6 seconds.

- **Engage in Leading-Edge Research**:
  - Dynamic animated stat counters (100+ High-End Labs, 4,000+ Research Publications, ₹10+ Cr Grants, 150+ Patents) triggered via `IntersectionObserver`.

- **Global Partners**:
  - International university tie-ups and exchange collaborations.

- **Visit & Explore KRMU**:
  - Gurugram campus against scenic Aravalli hills.
  - "Schedule your visit to KRMU Campus" interactive booking modal.

- **News & Events**:
  - Recent updates (HealthX 2026, MoU Ceremonies, International Conferences, Masterclasses).

- **Comprehensive Footer**:
  - 55+ categorised links, statutory disclosures, social icons, and copyright.

- **Floating Action Controls**:
  - Sticky "⚡ Enquire Now 2026-27" tab.
  - WhatsApp quick connect.
  - Smooth Back-to-Top scroll button.

## Project Structure (Modular & Section-Wise)

The project has been refactored into small, modular files organized section-wise for maximum clarity and maintainability:

```text
krmangalam-clone/
├── index.html                  # Master compiled homepage
├── site.html                   # Synchronized clean preview entry
├── build-sections.js           # Automated compiler: assembles index.html from sections/
│
├── sections/                   # Individual section HTML components
│   ├── 01-header.html          # Top announcement bar + brand logo + desktop mega-menus
│   ├── 02-hero.html            # Campus video hero + playback controls + quick tags
│   ├── 03-legacy.html          # Decade of Educational Excellence & recognitions
│   ├── 04-why-krmu.html        # Category filter tabs (Events, Facilities, Clubs) + carousels
│   ├── 05-testimonials.html    # Voices of KRMU interactive student quote carousel
│   ├── 06-research.html        # Research centres & dynamic animated counter badges
│   ├── 07-partners.html        # Global university partners & recruiter logos
│   ├── 08-campus-visit.html    # Visit & Explore KRMU booking CTA banner
│   ├── 09-news-events.html     # News, orientation, and academic event cards
│   ├── 10-footer.html          # Footer navigation columns, approvals & social links
│   └── 11-modals.html          # Search modal, Prospectus form, Apply form, Visit form
│
├── js/                         # Modular Vanilla JS controllers (ES Modules)
│   ├── main.js                 # Master entry point initializing all modules
│   ├── navigation.js           # Header scroll effects & desktop mega-menus
│   ├── mobile-drawer.js        # Offcanvas mobile menu & drawer accordions
│   ├── hero.js                 # Video play/pause & audio mute/unmute
│   ├── why-krmu.js             # "Why KRMU" category tabs & horizontal sliders
│   ├── testimonials.js         # Student avatar selection & 6s quote auto-rotation
│   ├── counters.js             # IntersectionObserver stats count-up animations
│   ├── modals.js               # Live search indexing & modal dialog handlers
│   ├── floating.js             # Sticky right widgets & back-to-top button
│   └── router.js               # Clean URL router & live fallback handler
│
├── css/                        # Section-wise & utility stylesheets
│   ├── base.css                # Typography variables & smooth scrolling
│   ├── navigation.css          # Mega-menu positioning & chevron transitions
│   ├── components.css          # Button hover effects, shimmers & pulse glows
│   ├── modals.css              # Dialog transitions & scroll containment
│   └── ...                     # Core layout & Tailwind CSS bundles
│
└── package.json                # Project scripts (npm run build, npm start)
```

## How to Edit and Rebuild Sections

1. Edit any component inside `sections/` (e.g. `sections/01-header.html`).
2. Run `npm run build` (or `node build-sections.js`).
3. `index.html` and `site.html` are automatically updated and compiled with zero errors.

## How to Run Locally

You can preview the website locally using any standard static server:

```bash
# Option 1: Using Python
python3 -m http.server 3000
# Option 1: Live Server / Five Server in VS Code
# Open index.html or site.html with Live Server (port 5500)

# Option 2: Using Node
# Option 2: Using npm
npm start
# or
npx serve . -l 3000

# Option 3: Using Python
python3 -m http.server 3000
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

