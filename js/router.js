// ------------------------------------------------------------
// 9. CLIENT ROUTER & LINK NORMALIZER
// ------------------------------------------------------------
export function initLinkRouting() {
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
        window.openModal?.('visit-modal');
        return;
      }

      if (window.location.protocol === 'file:') {
        e.preventDefault();
        const targetFile = routeMap[cleanPath] || (cleanPath.slice(1) + '.html');
        window.location.href = targetFile;
      } else {
        // Handle dev servers like Five Server / Live Server
        if (routeMap[cleanPath] && cleanPath !== '/') {
          e.preventDefault();
          window.location.href = cleanPath;
        } else if (cleanPath !== '/' && !cleanPath.endsWith('.pdf') && !cleanPath.includes('.')) {
          // If route not in local bundle, gracefully open live page to avoid 404
          e.preventDefault();
          window.open('https://www.krmangalam.edu.in' + targetPath, '_blank');
        }
      }
    }
  });
}
