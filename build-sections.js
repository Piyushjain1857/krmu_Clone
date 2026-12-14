const fs = require('fs');
const path = require('path');

const SECTIONS_DIR = path.join(__dirname, 'sections');
const OUTPUT_FILE = path.join(__dirname, 'index.html');
const SITE_FILE = path.join(__dirname, 'site.html');

function build() {
  console.log('Assembling index.html from modular sections in sections/...');

  const header = fs.readFileSync(path.join(SECTIONS_DIR, '01-header.html'), 'utf8');
  const hero = fs.readFileSync(path.join(SECTIONS_DIR, '02-hero.html'), 'utf8');
  const legacy = fs.readFileSync(path.join(SECTIONS_DIR, '03-legacy.html'), 'utf8');
  const whyKrmu = fs.readFileSync(path.join(SECTIONS_DIR, '04-why-krmu.html'), 'utf8');
  const testimonials = fs.readFileSync(path.join(SECTIONS_DIR, '05-testimonials.html'), 'utf8');
  const research = fs.readFileSync(path.join(SECTIONS_DIR, '06-research.html'), 'utf8');
  const partners = fs.readFileSync(path.join(SECTIONS_DIR, '07-partners.html'), 'utf8');
  const campusVisit = fs.readFileSync(path.join(SECTIONS_DIR, '08-campus-visit.html'), 'utf8');
  const newsEvents = fs.readFileSync(path.join(SECTIONS_DIR, '09-news-events.html'), 'utf8');
  const footer = fs.readFileSync(path.join(SECTIONS_DIR, '10-footer.html'), 'utf8');

  const template = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>K.R. Mangalam University | Top Private University in Delhi NCR</title>
    <link rel="icon" href="favicon.ico" />

    <!-- Google Fonts Preconnect -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&family=Montserrat:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400&family=Raleway:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />

    <!-- Modular Section Styles -->
    <link rel="stylesheet" href="css/base.css" />
    <link rel="stylesheet" href="css/navigation.css" />
    <link rel="stylesheet" href="css/components.css" />
    <link rel="stylesheet" href="css/modals.css" />

    <!-- Core Theme Stylesheets -->
    <link rel="stylesheet" href="css/be9eb3123ca3e98b.css" />
    <link rel="stylesheet" href="css/9c49457821720986.css" />
    <link rel="stylesheet" href="css/73a1ca89dc313926.css" />
    <link rel="stylesheet" href="css/24b584c4d69a16c0.css" />
    <link rel="stylesheet" href="css/3ae7dad3d3d80e33.css" />
    <link rel="stylesheet" href="css/6f105a7374869dc7.css" />
  </head>
  <body class="antialiased">
    <div class="w-full max-w-full overflow-x-clip relative">
      <!-- SECTION 1: HEADER & DESKTOP MEGA MENUS -->
      ${header}

      <!-- MAIN CONTENT SECTIONS -->
      <div class="w-full max-w-full">
        <main class="w-full max-w-full overflow-x-hidden">
          <!-- SECTION 2: HERO VIDEO & OVERLAYS -->
          ${hero}

          <!-- SECTION 3: DECADE OF EXCELLENCE & LEGACY -->
          ${legacy}

          <!-- SECTION 4: WHY KRMU & INTERACTIVE CAROUSELS -->
          ${whyKrmu}

          <!-- SECTION 5: STUDENT VOICES & TESTIMONIALS -->
          ${testimonials}

          <!-- SECTION 6: RESEARCH & INNOVATION CENTRES -->
          ${research}

          <!-- SECTION 7: GLOBAL PARTNERS & COLLABORATIONS -->
          ${partners}

          <!-- SECTION 8: CAMPUS VISIT & BOOKING CTA -->
          ${campusVisit}

          <!-- SECTION 9: NEWS, ORIENTATION & UPCOMING EVENTS -->
          ${newsEvents}
        </main>
      </div>

      <!-- SECTION 10: FOOTER & FLOATING STICKY ACTION WIDGETS -->
      ${footer}
    </div>

    <!-- Modular Vanilla JS Controllers -->
    <script type="module" src="js/main.js"></script>
    <script src="clone.js"></script>
  </body>
</html>`;

  fs.writeFileSync(OUTPUT_FILE, template, 'utf8');
  fs.writeFileSync(SITE_FILE, template, 'utf8');
  console.log(`Successfully compiled ${OUTPUT_FILE} and ${SITE_FILE} from modular sections!`);
}

build();
