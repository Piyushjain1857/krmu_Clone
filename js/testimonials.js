// ------------------------------------------------------------
// 5. TESTIMONIALS CAROUSEL
// ------------------------------------------------------------
export const TESTIMONIALS_DATA = [
  {
    name: "Anushka Nath Roy",
    stream: "B.Tech CSE - AI & ML",
    company: "Google",
    package: "₹42.5 LPA",
    image: "https://www.krmangalam.edu.in/krmu/testimonial/Anushka_Nath_Roy.webp",
    quote: "K.R. Mangalam University provided the mentorship and cutting-edge labs that enabled me to master Machine Learning early. The hands-on hackathons and dedicated CDC training were instrumental in landing my dream offer at Google."
  },
  {
    name: "Rishav Bakshi",
    stream: "BCA Specialization",
    company: "Ferrari",
    package: "₹56.6 LPA",
    image: "https://www.krmangalam.edu.in/krmu/testimonial/Rishav_Bakshi.webp",
    quote: "Securing the highest international package of ₹56.6 LPA was a life-changing milestone. The university's global exposure, dedicated career counselors, and industry-oriented syllabus prepared me to excel in global engineering interviews."
  },
  {
    name: "Tanya Sharma",
    stream: "MBA Dual Specialization",
    company: "Deloitte",
    package: "₹18.2 LPA",
    image: "https://www.krmangalam.edu.in/krmu/testimonial/Tanya_Sharma.webp",
    quote: "The live case studies, industry seminars, and mock boardrooms at KRMU refined my strategic thinking and leadership acumen, facilitating my placement with Deloitte as a Senior Management Consultant."
  },
  {
    name: "Aditya Verma",
    stream: "BA LL.B (Hons)",
    company: "Shardul Amarchand Mangaldas",
    package: "₹16.5 LPA",
    image: "https://www.krmangalam.edu.in/krmu/testimonial/Aditya_Verma.webp",
    quote: "From state-of-the-art moot court competitions to mentorship from senior advocates, the School of Legal Studies provided an unparalleled foundation for entering premier corporate law practice."
  },
  {
    name: "Pooja Malhotra",
    stream: "B.Pharm (Hons)",
    company: "Sun Pharma",
    package: "₹14.0 LPA",
    image: "https://www.krmangalam.edu.in/krmu/testimonial/Pooja_Malhotra.webp",
    quote: "The PCI-approved formulations labs and research grants allowed us to publish papers and innovate novel drug delivery systems during our undergraduate studies."
  }
];

export function initTestimonials() {
  const avatars = document.querySelectorAll('.testimonial-avatar, [data-testimonial-index]');
  const quoteEl = document.querySelector('.testimonial-quote');
  const nameEl = document.querySelector('.testimonial-name');
  const streamEl = document.querySelector('.testimonial-stream');
  const companyEl = document.querySelector('.testimonial-company');
  const packageEl = document.querySelector('.testimonial-package');
  let currentIndex = 0;
  let autoTimer = null;

  const updateTestimonial = (idx) => {
    const data = TESTIMONIALS_DATA[idx % TESTIMONIALS_DATA.length];
    if (!data) return;

    if (quoteEl) {
      quoteEl.style.opacity = '0';
      setTimeout(() => {
        quoteEl.textContent = `"${data.quote}"`;
        quoteEl.style.opacity = '1';
      }, 150);
    }
    if (nameEl) nameEl.textContent = data.name;
    if (streamEl) streamEl.textContent = data.stream;
    if (companyEl) companyEl.textContent = data.company;
    if (packageEl) packageEl.textContent = data.package;

    avatars.forEach((av, i) => {
      if (i === idx) {
        av.classList.add('ring-2', 'ring-[#d4af37]', 'scale-110', 'opacity-100');
        av.classList.remove('opacity-40');
      } else {
        av.classList.remove('ring-2', 'ring-[#d4af37]', 'scale-110', 'opacity-100');
        av.classList.add('opacity-40');
      }
    });
  };

  avatars.forEach((av, index) => {
    av.addEventListener('click', () => {
      currentIndex = index;
      updateTestimonial(currentIndex);
      resetAutoRotate();
    });
  });

  const startAutoRotate = () => {
    autoTimer = setInterval(() => {
      currentIndex = (currentIndex + 1) % TESTIMONIALS_DATA.length;
      updateTestimonial(currentIndex);
    }, 6000);
  };

  const resetAutoRotate = () => {
    clearInterval(autoTimer);
    startAutoRotate();
  };

  startAutoRotate();
}
