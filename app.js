/* ==========================================================================
   BLAZON SALON – BAHRIA TOWN, LAHORE
   Three.js Hero • Lenis Smooth Scroll • GSAP ScrollTrigger • Micro-interactions
   ========================================================================== */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '923333330423';
  const PREFERS_REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IS_FINE_POINTER = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const IS_MOBILE = window.innerWidth <= 768;
  const IS_LOW_POWER =
    IS_MOBILE ||
    (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4) ||
    (typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 4);

  // Custom cursor references initialized early to avoid TDZ when portfolio renders
  const cursorEl = document.getElementById('customCursor');
  const cursorLabel = document.getElementById('cursorLabel');
  const cursorDot = cursorEl ? cursorEl.querySelector('.custom-cursor__dot') : null;
  const cursorRing = cursorEl ? cursorEl.querySelector('.custom-cursor__ring') : null;

  /* ------------------------------------------------------------------------
     DATA: SERVICES (8 Exact Services — Zero Invented Prices)
     ------------------------------------------------------------------------ */
  const SERVICES = [
    {
      index: '01',
      title: 'Haircuts & Styling',
      shortDesc: 'Precision cuts and bespoke finishes shaped to your features, texture, and personal rhythm.',
      fullDesc:
        'A considered cutting and styling session focused on natural fall, effortless upkeep, and clean proportion. Whether refining your current silhouette or stepping into a fresh look, every cut begins with consultation.',
      highlights: [
        'Personal consultation & shape assessment',
        'Precision scissor & clipper tailoring',
        'Balanced layering, texturizing, and finishing',
        'Blow-dry styling tailored to your look'
      ],
      image: 'assets/svc-haircut.jpg',
      alt: 'Stylist using matte-gold shears for precision haircut — editorial placeholder'
    },
    {
      index: '02',
      title: 'Hair Coloring',
      shortDesc: 'Dimensional tones, rich coverage, and luminous blends tailored to complement your undertone.',
      fullDesc:
        'From subtle sun-lit dimension to deeper tonal refreshes, our coloring approach prioritizes shine, smooth transitions, and hair integrity so your color grows out gracefully.',
      highlights: [
        'Tone and depth consultation before mixing',
        'Blended dimensional placement or full color',
        'Gloss finish for radiant, balanced sheen',
        'Aftercare guidance to preserve vibrancy'
      ],
      image: 'assets/svc-coloring.jpg',
      alt: 'Dimensional espresso and warm champagne hair coloring — editorial placeholder'
    },
    {
      index: '03',
      title: 'Hair Treatments',
      shortDesc: 'Restorative conditioning rituals designed to revive softness, resilience, and natural luster.',
      fullDesc:
        'Targeted salon treatments crafted to nourish dry, stressed, or dull hair. Sessions are paced calmly to help replenish moisture, smooth the cuticle, and leave hair noticeably more manageable.',
      highlights: [
        'Scalp & strand condition evaluation',
        'Deep nourishing & moisture-replenishing care',
        'Gentle smoothing and cuticle sealing',
        'Tailored finish and home-care pointers'
      ],
      image: 'assets/svc-treatment.jpg',
      alt: 'Glossy silk-finish hair treatment result — editorial placeholder'
    },
    {
      index: '04',
      title: 'Hair Straightening',
      shortDesc: 'Sleek, controlled smoothing for mirror-like softness and simplified everyday styling.',
      fullDesc:
        'Engineered to tame frizz and refine texture while preserving natural movement and shine. Consult our team in salon to select the smoothing approach suited to your hair history.',
      highlights: [
        'Pre-service texture and elasticity check',
        'Frizz control with sleek, glossy finish',
        'Heat-disciplined smoothing technique',
        'Maintenance guidance after your visit'
      ],
      image: 'assets/svc-straightening.jpg',
      alt: 'Pin-straight glass-shine dark hair — editorial placeholder'
    },
    {
      index: '05',
      title: 'Beard Trimming',
      shortDesc: 'Sculpted beard geometry, crisp cheek lines, and balanced fading tailored to your jawline.',
      fullDesc:
        'Clean, architectural grooming that brings sharp symmetry to your beard and neckline. Completed with thoughtful tapering and detailing so your profile looks composed from every angle.',
      highlights: [
        'Jawline-balanced beard shaping',
        'Precision edge lining & neckline cleanup',
        'Seamless taper blending into sideburns',
        'Refined grooming finish'
      ],
      image: 'assets/svc-beard.jpg',
      alt: 'Sharply sculpted men’s beard and tailored haircut — editorial placeholder'
    },
    {
      index: '06',
      title: 'Eyebrow Trimming',
      shortDesc: 'Subtle, symmetrical brow refinement that frames the face cleanly while staying natural.',
      fullDesc:
        'Restrained brow grooming designed to tidy stray hairs and preserve natural structure—creating a crisp, rested frame without over-shaping.',
      highlights: [
        'Natural proportion & symmetry check',
        'Precision trimming and tidy detailing',
        'Clean contour suited to your face',
        'Quick, hygienic studio session'
      ],
      image: 'assets/eyebrow-care.jpg',
      alt: 'Precision eyebrow shaping close-up — editorial placeholder'
    },
    {
      index: '07',
      title: 'Professional Hair Care',
      shortDesc: 'Attentive scalp and daily-care routines to keep hair healthy between salon visits.',
      fullDesc:
        'Maintain strength, shine, and softness beyond the chair. Speak with our stylists about targeted care solutions suited to Lahore’s climate and your hair’s specific needs.',
      highlights: [
        'Personalized care & routine guidance',
        'Scalp comfort and cleansing focus',
        'Protection tips for heat and styling',
        'In-salon consultation for ongoing upkeep'
      ],
      image: 'assets/haircare-serum.jpg',
      alt: 'Minimalist amber hair serum bottle on dark stone — editorial placeholder'
    },
    {
      index: '08',
      title: 'Other Salon Services',
      shortDesc: 'Occasion blow-dries, express grooming refreshes, and tailored finishing appointments.',
      fullDesc:
        'Preparing for an event or combining multiple services in one relaxed visit? Reach out on WhatsApp or call us directly so we can plan the right session and confirm pricing.',
      highlights: [
        'Event & evening styling blow-dries',
        'Combined cut and grooming appointments',
        'Quick touch-ups and styling refreshes',
        'Direct consultation for custom requests'
      ],
      image: 'assets/styling-salon.jpg',
      alt: 'Salon round-brush blow-dry styling session — editorial placeholder'
    }
  ];

  /* ------------------------------------------------------------------------
     DATA: PORTFOLIO (12 Curated Items Across All 6 Required Categories)
     ------------------------------------------------------------------------ */
  const PORTFOLIO = [
    {
      id: 1,
      title: 'Luminous Waves',
      category: 'Hair Transformations',
      size: 'tall',
      image: 'assets/svc-treatment.jpg',
      desc: 'Restorative silk gloss finish highlighting soft, healthy wave movement.'
    },
    {
      id: 2,
      title: 'Espresso Ribbon Blend',
      category: 'Hair Coloring',
      size: 'portrait',
      image: 'assets/svc-coloring.jpg',
      desc: 'Dimensional brunette base illuminated with warm champagne-caramel ribbons.'
    },
    {
      id: 3,
      title: 'Architectural Salon Space',
      category: 'Salon Interior',
      size: 'wide',
      image: 'assets/interior-warm.jpg',
      desc: 'Editorial placeholder evoking clean architectural calm and dark-stone minimalism.'
    },
    {
      id: 4,
      title: 'Sculpted Tailoring',
      category: "Men's Grooming",
      size: 'tall',
      image: 'assets/svc-beard.jpg',
      desc: 'Sharp tapered haircut paired with balanced jawline grooming.'
    },
    {
      id: 5,
      title: 'Glass-Silk Finish',
      category: 'Hair Transformations',
      size: 'portrait',
      image: 'assets/svc-straightening.jpg',
      desc: 'Sleek, mirror-smooth finish with disciplined movement and shine.'
    },
    {
      id: 6,
      title: 'Precision Razor Detail',
      category: 'Beard Styling',
      size: 'wide',
      image: 'assets/barber-shave.jpg',
      desc: 'Focused straight-razor detailing for crisp cheek and neck contours.'
    },
    {
      id: 7,
      title: 'Shears & Structure',
      category: 'Modern Hairstyles',
      size: 'tall',
      image: 'assets/svc-haircut.jpg',
      desc: 'Hand-finished layered cut designed for effortless everyday fall.'
    },
    {
      id: 8,
      title: 'Warm Lounge Chairs',
      category: 'Salon Interior',
      size: 'wide',
      image: 'assets/interior-brown.jpg',
      desc: 'Comfortable seating and balanced lighting inspired by quiet luxury.'
    },
    {
      id: 9,
      title: 'Braided Evening Silhouette',
      category: 'Modern Hairstyles',
      size: 'cinematic',
      image: 'assets/evening-updo.jpg',
      desc: 'Soft woven updo sculpted for refined evening occasions.'
    },
    {
      id: 10,
      title: 'Contoured Beard Craft',
      category: 'Beard Styling',
      size: 'tall',
      image: 'assets/mens-groom.jpg',
      desc: 'Detailed beard symmetry performed in calm studio lighting.'
    },
    {
      id: 11,
      title: 'Clean Skin Taper',
      category: "Men's Grooming",
      size: 'square',
      image: 'assets/mens-fade.jpg',
      desc: 'Graduated modern fade blending cleanly into beard structure.'
    },
    {
      id: 12,
      title: 'Warm Blowout Volume',
      category: 'Hair Coloring',
      size: 'wide',
      image: 'assets/styling-salon.jpg',
      desc: 'Round-brush blow-dry bringing out rich tonal warmth and bounce.'
    }
  ];

  /* ------------------------------------------------------------------------
     RENDER SERVICES & PORTFOLIO
     ------------------------------------------------------------------------ */
  const servicesGrid = document.getElementById('servicesGrid');
  if (servicesGrid) {
    servicesGrid.innerHTML = SERVICES.map(
      (svc, idx) => `
      <article class="service-card reveal-card" data-service-index="${idx}" tabindex="0" role="button" aria-label="View details for ${svc.title}" data-cursor="VIEW">
        <div class="service-card__media">
          <img
            src="${svc.image}"
            alt="${svc.alt}"
            class="service-card__img"
            loading="lazy"
            decoding="async"
          />
          <span class="service-card__num">${svc.index}</span>
        </div>
        <div class="service-card__body">
          <h3 class="service-card__title">${svc.title}</h3>
          <p class="service-card__desc">${svc.shortDesc}</p>
          <div class="service-card__foot">
            <span class="service-card__price">Contact for Pricing</span>
            <span class="service-card__arrow" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 12L12 4M12 4H6M12 4V10" stroke="currentColor" stroke-width="1.25"/>
              </svg>
            </span>
          </div>
        </div>
      </article>`
    ).join('');
  }

  let activeFilter = 'all';
  let visiblePortfolio = [...PORTFOLIO];
  let currentLightboxIdx = 0;

  const portfolioGrid = document.getElementById('portfolioGrid');
  function renderPortfolio(items) {
    if (!portfolioGrid) return;
    portfolioGrid.innerHTML = items
      .map(
        (item, idx) => `
      <figure class="work-item work-item--${item.size}" data-work-idx="${idx}" tabindex="0" role="button" aria-label="Open ${item.title} — ${item.category}" data-cursor="VIEW">
        <div class="work-item__frame">
          <img
            src="${item.image}"
            alt="${item.title} — ${item.category} editorial placeholder"
            class="work-item__img"
            loading="lazy"
            decoding="async"
          />
        </div>
        <figcaption class="work-item__caption">
          <div>
            <span class="work-item__cat">${item.category}</span>
            <h3 class="work-item__title">${item.title}</h3>
          </div>
          <span class="work-item__expand" aria-hidden="true">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
              <path d="M10 2H14V6M6 14H2V10M14 2L9.5 6.5M2 14L6.5 9.5" stroke="currentColor" stroke-width="1.3"/>
            </svg>
          </span>
        </figcaption>
      </figure>`
      )
      .join('');
    bindCursorHoverTargets(portfolioGrid);
  }
  renderPortfolio(visiblePortfolio);

  /* ------------------------------------------------------------------------
     LENIS SMOOTH SCROLL + GSAP SCROLLTRIGGER INTEGRATION
     ------------------------------------------------------------------------ */
  let lenisInstance = null;

  function initSmoothScroll() {
    if (typeof Lenis === 'undefined' || PREFERS_REDUCED_MOTION) return;

    lenisInstance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.4
    });

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
      lenisInstance.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenisInstance.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        lenisInstance.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
  }

  function scrollToTarget(selector) {
    const target = document.querySelector(selector);
    if (!target) return;
    if (lenisInstance) {
      lenisInstance.scrollTo(target, { offset: -20, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  /* Smooth Anchor Navigation */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href || href === '#') return;
    link.addEventListener('click', (e) => {
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      closeMobileMenu();
      scrollToTarget(href);
    });
  });

  /* ------------------------------------------------------------------------
     STICKY HEADER & ACTIVE NAV TRACKING
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const navLinks = Array.from(document.querySelectorAll('.site-nav__link'));
  const sections = ['home', 'services', 'portfolio', 'about', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateHeaderAndNav() {
    const y = window.scrollY;
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', y > 48);
    }
    let current = 'home';
    for (const sec of sections) {
      const top = sec.offsetTop - 220;
      if (y >= top) current = sec.id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.nav === current);
    });
  }
  window.addEventListener('scroll', updateHeaderAndNav, { passive: true });
  updateHeaderAndNav();

  /* ------------------------------------------------------------------------
     MOBILE MENU DRAWER
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  function openMobileMenu() {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.classList.add('is-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close menu');
    mobileMenu.classList.add('is-open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (lenisInstance) lenisInstance.stop();
  }

  function closeMobileMenu() {
    if (!menuToggle || !mobileMenu || !mobileMenu.classList.contains('is-open')) return;
    menuToggle.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lenisInstance) lenisInstance.start();
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      if (mobileMenu.classList.contains('is-open')) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     CUSTOM DESKTOP CURSOR & MAGNETIC MICRO-INTERACTIONS
     ------------------------------------------------------------------------ */
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  function initCustomCursor() {
    if (!IS_FINE_POINTER || !cursorEl || !cursorDot || !cursorRing || PREFERS_REDUCED_MOTION) return;

    cursorEl.classList.add('is-enabled');
    document.body.classList.add('cursor-active');

    window.addEventListener(
      'mousemove',
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorEl.classList.remove('is-hidden');
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => cursorEl.classList.add('is-hidden'));
    document.addEventListener('mouseenter', () => cursorEl.classList.remove('is-hidden'));

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(animateCursor);
    }
    requestAnimationFrame(animateCursor);

    bindCursorHoverTargets(document);
  }

  function bindCursorHoverTargets(root) {
    if (!IS_FINE_POINTER || !cursorEl || !cursorLabel) return;
    root.querySelectorAll('[data-cursor], a, button').forEach((el) => {
      if (el.dataset.cursorBound) return;
      el.dataset.cursorBound = '1';
      el.addEventListener('mouseenter', () => {
        const label = el.dataset.cursor || '';
        cursorLabel.textContent = label;
        cursorEl.classList.toggle('is-hover', Boolean(label));
      });
      el.addEventListener('mouseleave', () => {
        cursorEl.classList.remove('is-hover');
        cursorLabel.textContent = '';
      });
    });
  }

  function initMagneticButtons() {
    if (!IS_FINE_POINTER || PREFERS_REDUCED_MOTION) return;
    document.querySelectorAll('.magnetic').forEach((el) => {
      const strength = parseFloat(el.dataset.strength || '0.2');
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
        const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  /* ------------------------------------------------------------------------
     THREE.JS INTERACTIVE 3D HERO SCULPTURE
     Sculptural champagne-gold twisted ribbon + fine orbital ring + gold dust
     ------------------------------------------------------------------------ */
  function initHeroThree() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas || typeof THREE === 'undefined') return;
    if (PREFERS_REDUCED_MOTION) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: !IS_LOW_POWER,
        powerPreference: 'high-performance'
      });
    } catch (err) {
      return; // Graceful fallback if WebGL is unavailable
    }

    const dpr = IS_LOW_POWER ? Math.min(window.devicePixelRatio || 1, 1.25) : Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, canvas.clientWidth / Math.max(canvas.clientHeight, 1), 0.1, 100);
    camera.position.set(0, 0, IS_MOBILE ? 9.5 : 7.6);

    // Warm studio directional & rim lighting
    const ambient = new THREE.AmbientLight(0xfff1dc, 0.42);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xe6c896, 1.9);
    keyLight.position.set(5, 4, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xd9b378, 2.2, 22);
    rimLight.position.set(-4.5, -2.5, 4.5);
    scene.add(rimLight);

    const topSpot = new THREE.PointLight(0xf6ede0, 1.35, 18);
    topSpot.position.set(0, 6, 2);
    scene.add(topSpot);

    const group = new THREE.Group();
    group.position.set(IS_MOBILE ? 0.65 : -0.35, IS_MOBILE ? 1.15 : 0.08, -0.6);
    scene.add(group);

    // Primary sculptural metallic TorusKnot (architectural ribbon)
    const segs = IS_LOW_POWER ? 96 : 168;
    const radSegs = IS_LOW_POWER ? 18 : 30;
    const knotGeo = new THREE.TorusKnotGeometry(1.58, 0.14, segs, radSegs, 2, 3);
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xc9a870,
      metalness: 0.92,
      roughness: 0.24,
      transparent: true,
      opacity: IS_MOBILE ? 0.34 : 0.5
    });
    const knot = new THREE.Mesh(knotGeo, goldMat);
    knot.scale.setScalar(IS_MOBILE ? 0.72 : 1);
    group.add(knot);

    // Delicate architectural wireframe halo ring
    const ringGeo = new THREE.TorusGeometry(2.35, 0.012, 10, IS_LOW_POWER ? 64 : 112);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xdccab0,
      transparent: true,
      opacity: IS_MOBILE ? 0.14 : 0.22
    });
    const haloRing = new THREE.Mesh(ringGeo, ringMat);
    haloRing.rotation.x = Math.PI * 0.38;
    haloRing.rotation.y = -0.3;
    haloRing.scale.setScalar(IS_MOBILE ? 0.75 : 1);
    group.add(haloRing);

    // Second fine inner ring
    const ring2Geo = new THREE.TorusGeometry(1.92, 0.008, 8, IS_LOW_POWER ? 48 : 96);
    const ring2 = new THREE.Mesh(
      ring2Geo,
      new THREE.MeshBasicMaterial({
        color: 0xc5a46d,
        transparent: true,
        opacity: IS_MOBILE ? 0.1 : 0.18
      })
    );
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.y = 0.5;
    ring2.scale.setScalar(IS_MOBILE ? 0.75 : 1);
    group.add(ring2);

    // Ambient gold dust particles
    const particleCount = IS_LOW_POWER ? 65 : 160;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.4 + Math.random() * 4.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.75;
      positions[i * 3 + 2] = r * Math.cos(phi) * 0.55;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xdccab0,
      size: IS_LOW_POWER ? 0.028 : 0.032,
      transparent: true,
      opacity: IS_MOBILE ? 0.32 : 0.48,
      depthWrite: false
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    group.add(dust);

    // Pointer tracking
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let scrollFactor = 0;

    if (IS_FINE_POINTER) {
      window.addEventListener(
        'mousemove',
        (e) => {
          targetX = (e.clientX / window.innerWidth) * 2 - 1;
          targetY = (e.clientY / window.innerHeight) * 2 - 1;
        },
        { passive: true }
      );
    }

    window.addEventListener(
      'scroll',
      () => {
        scrollFactor = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5);
      },
      { passive: true }
    );

    // Resize handling
    function onResize() {
      const hero = canvas.parentElement;
      if (!hero) return;
      const w = hero.clientWidth;
      const h = hero.clientHeight;
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }
    window.addEventListener('resize', onResize, { passive: true });

    // Pause animation when hero is off-screen
    let isHeroVisible = true;
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          isHeroVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.02 }
      );
      io.observe(canvas);
    }

    const clock = new THREE.Clock();
    function tick() {
      requestAnimationFrame(tick);
      if (!isHeroVisible) return;

      const t = clock.getElapsedTime();
      curX += (targetX - curX) * 0.045;
      curY += (targetY - curY) * 0.045;

      knot.rotation.x = t * 0.12 + curY * 0.45 + scrollFactor * 0.65;
      knot.rotation.y = t * 0.18 + curX * 0.55;
      knot.position.y = Math.sin(t * 0.65) * 0.12;

      haloRing.rotation.z = t * 0.06 + curX * 0.25;
      haloRing.rotation.x = Math.PI * 0.38 + curY * 0.22;

      ring2.rotation.z = -t * 0.08 - curX * 0.18;
      dust.rotation.y = t * 0.028 + curX * 0.12;
      dust.rotation.x = curY * 0.08;

      group.position.x = (IS_MOBILE ? 0.55 : -0.35) + curX * 0.32;
      group.position.y = (IS_MOBILE ? 1.1 : 0.08) - curY * 0.2 - scrollFactor * 0.55;

      renderer.render(scene, camera);
    }
    tick();
  }

  /* ------------------------------------------------------------------------
     GSAP + SCROLLTRIGGER CHOREOGRAPHY
     ------------------------------------------------------------------------ */
  function initHeroEntrance() {
    const lineInners = document.querySelectorAll('.hero__title .line-inner');
    const staggers = document.querySelectorAll('.hero-stagger');

    if (PREFERS_REDUCED_MOTION || typeof gsap === 'undefined') {
      lineInners.forEach((el) => (el.style.transform = 'none'));
      staggers.forEach((el) => (el.style.opacity = '1'));
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.to(lineInners, {
      y: 0,
      duration: 1.05,
      stagger: 0.12
    }).fromTo(
      staggers,
      { y: 22, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.85, stagger: 0.1 },
      '-=0.65'
    );
  }

  function initScrollAnimations() {
    if (PREFERS_REDUCED_MOTION || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    // Subtle hero photo parallax zoom
    gsap.to('.hero__image', {
      yPercent: 12,
      scale: 1.12,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    // Section head reveals
    gsap.utils.toArray('.reveal-group').forEach((group) => {
      gsap.from(group.children, {
        y: 34,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: group,
          start: 'top 84%',
          once: true
        }
      });
    });

    // Service card staggered editorial reveals
    gsap.from('.service-card', {
      y: 44,
      opacity: 0,
      duration: 0.85,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#servicesGrid',
        start: 'top 82%',
        once: true
      }
    });

    // About images parallax offset
    if (window.innerWidth > 960) {
      gsap.to('.parallax-media img', {
        scale: 1.08,
        yPercent: 5,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
      gsap.to('.parallax-inset', {
        y: -48,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    }

    // Pillars crisp cascade
    gsap.from('.pillar', {
      y: 24,
      opacity: 0,
      duration: 0.7,
      stagger: 0.09,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.about-pillars',
        start: 'top 84%',
        once: true
      }
    });

    // Portfolio masonry initial reveal
    gsap.from('.work-item', {
      y: 36,
      opacity: 0,
      duration: 0.8,
      stagger: 0.055,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#portfolioGrid',
        start: 'top 84%',
        once: true
      }
    });
  }

  /* ------------------------------------------------------------------------
     PORTFOLIO FILTERING
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      if (filter === activeFilter) return;
      activeFilter = filter;

      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('is-active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });

      const currentCards = portfolioGrid.querySelectorAll('.work-item');
      currentCards.forEach((card) => card.classList.add('is-hiding'));

      window.setTimeout(() => {
        visiblePortfolio =
          filter === 'all' ? [...PORTFOLIO] : PORTFOLIO.filter((item) => item.category === filter);
        renderPortfolio(visiblePortfolio);

        if (typeof gsap !== 'undefined' && !PREFERS_REDUCED_MOTION) {
          gsap.fromTo(
            portfolioGrid.querySelectorAll('.work-item'),
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.55, stagger: 0.045, ease: 'power3.out' }
          );
        }
        if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
      }, 240);
    });
  });

  /* ------------------------------------------------------------------------
     SERVICE DETAIL MODAL
     ------------------------------------------------------------------------ */
  const serviceModal = document.getElementById('serviceModal');
  const serviceModalClose = document.getElementById('serviceModalClose');
  const serviceModalImg = document.getElementById('serviceModalImg');
  const serviceModalIndex = document.getElementById('serviceModalIndex');
  const serviceModalTitle = document.getElementById('serviceModalTitle');
  const serviceModalDesc = document.getElementById('serviceModalDesc');
  const serviceModalHighlights = document.getElementById('serviceModalHighlights');
  const serviceBookBtn = document.getElementById('serviceBookBtn');
  const serviceWaBtn = document.getElementById('serviceWaBtn');
  let activeServiceTitle = '';

  function openServiceModal(idx) {
    const svc = SERVICES[idx];
    if (!svc || !serviceModal) return;
    activeServiceTitle = svc.title;
    serviceModalImg.src = svc.image;
    serviceModalImg.alt = svc.alt;
    serviceModalIndex.textContent = `${svc.index} — Service Detail`;
    serviceModalTitle.textContent = svc.title;
    serviceModalDesc.textContent = svc.fullDesc;
    serviceModalHighlights.innerHTML = svc.highlights.map((h) => `<li>${h}</li>`).join('');
    const waText = encodeURIComponent(
      `Hello Blazon Salon, I would like to inquire about pricing and availability for: ${svc.title}.`
    );
    serviceWaBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;

    serviceModal.classList.add('is-open');
    serviceModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (lenisInstance) lenisInstance.stop();
    serviceModalClose.focus();
  }

  function closeServiceModal() {
    if (!serviceModal || !serviceModal.classList.contains('is-open')) return;
    serviceModal.classList.remove('is-open');
    serviceModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lenisInstance) lenisInstance.start();
  }

  if (servicesGrid) {
    servicesGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.service-card');
      if (!card) return;
      openServiceModal(Number(card.dataset.serviceIndex));
    });
    servicesGrid.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('.service-card');
      if (!card) return;
      e.preventDefault();
      openServiceModal(Number(card.dataset.serviceIndex));
    });
  }

  if (serviceModalClose) serviceModalClose.addEventListener('click', closeServiceModal);
  document.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', closeServiceModal));

  if (serviceBookBtn) {
    serviceBookBtn.addEventListener('click', () => {
      const select = document.getElementById('clientService');
      if (select && activeServiceTitle) {
        select.value = activeServiceTitle;
      }
      closeServiceModal();
      window.setTimeout(() => scrollToTarget('#contact'), 220);
    });
  }

  /* ------------------------------------------------------------------------
     PORTFOLIO FULL-SCREEN LIGHTBOX (Keyboard + Swipe)
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCat = document.getElementById('lightboxCat');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  function updateLightboxView() {
    const item = visiblePortfolio[currentLightboxIdx];
    if (!item) return;
    lightboxImg.src = item.image;
    lightboxImg.alt = `${item.title} — ${item.category} editorial placeholder`;
    lightboxCat.textContent = item.category;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.desc;
    const num = String(currentLightboxIdx + 1).padStart(2, '0');
    const total = String(visiblePortfolio.length).padStart(2, '0');
    lightboxCounter.textContent = `${num} / ${total}`;
  }

  function openLightbox(idx) {
    if (!lightbox || !visiblePortfolio[idx]) return;
    currentLightboxIdx = idx;
    updateLightboxView();
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (lenisInstance) lenisInstance.stop();
    lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lenisInstance) lenisInstance.start();
  }

  function stepLightbox(dir) {
    const len = visiblePortfolio.length;
    if (!len) return;
    currentLightboxIdx = (currentLightboxIdx + dir + len) % len;
    updateLightboxView();
  }

  if (portfolioGrid) {
    portfolioGrid.addEventListener('click', (e) => {
      const item = e.target.closest('.work-item');
      if (!item) return;
      openLightbox(Number(item.dataset.workIdx));
    });
    portfolioGrid.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const item = e.target.closest('.work-item');
      if (!item) return;
      e.preventDefault();
      openLightbox(Number(item.dataset.workIdx));
    });
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => stepLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => stepLightbox(1));
  document.querySelectorAll('[data-close-lightbox]').forEach((el) => el.addEventListener('click', closeLightbox));

  // Touch swipe inside lightbox
  let touchStartX = 0;
  if (lightbox) {
    lightbox.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    lightbox.addEventListener(
      'touchend',
      (e) => {
        const diff = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(diff) > 48) {
          stepLightbox(diff < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  // Global keyboard controls
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeServiceModal();
      closeLightbox();
      closeMobileMenu();
    } else if (lightbox && lightbox.classList.contains('is-open')) {
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    }
  });

  /* ------------------------------------------------------------------------
     APPOINTMENT REQUEST FORM -> VALIDATE & OPEN WHATSAPP
     (Never fakes a confirmed booking)
     ------------------------------------------------------------------------ */
  const bookingForm = document.getElementById('bookingForm');
  const dateInput = document.getElementById('clientDate');
  const formFeedback = document.getElementById('formFeedback');
  const whatsappFallbackLink = document.getElementById('whatsappFallbackLink');

  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  function setFieldError(id, errId, msg) {
    const input = document.getElementById(id);
    const err = document.getElementById(errId);
    const wrap = input ? input.closest('.field') : null;
    if (wrap) wrap.classList.toggle('has-error', Boolean(msg));
    if (err) err.textContent = msg;
    return !msg;
  }

  function formatDisplayDate(iso) {
    if (!iso) return '';
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString('en-PK', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  }

  function formatDisplayTime(t24) {
    if (!t24) return '';
    const [hStr, mStr] = t24.split(':');
    const h = Number(hStr);
    const period = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 || 12;
    return `${h12}:${mStr} ${period}`;
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('clientName').value.trim();
      const phone = document.getElementById('clientPhone').value.trim();
      const service = document.getElementById('clientService').value.trim();
      const date = document.getElementById('clientDate').value.trim();
      const time = document.getElementById('clientTime').value.trim();
      const message = document.getElementById('clientMessage').value.trim();

      const digitsOnly = phone.replace(/\D/g, '');
      const okName = setFieldError('clientName', 'errName', name.length < 2 ? 'Please enter your name.' : '');
      const okPhone = setFieldError(
        'clientPhone',
        'errPhone',
        digitsOnly.length < 10 || digitsOnly.length > 15 ? 'Please enter a valid phone number.' : ''
      );
      const okService = setFieldError('clientService', 'errService', !service ? 'Please select a service.' : '');
      const okDate = setFieldError('clientDate', 'errDate', !date ? 'Please choose a preferred date.' : '');

      let timeErr = '';
      if (!time) {
        timeErr = 'Please choose a preferred time.';
      } else if (time >= '23:00') {
        timeErr = 'Please select a time before closing (11:00 PM).';
      }
      const okTime = setFieldError('clientTime', 'errTime', timeErr);

      if (!(okName && okPhone && okService && okDate && okTime)) {
        const firstErr = bookingForm.querySelector('.field.has-error .field__input');
        if (firstErr) firstErr.focus();
        return;
      }

      const lines = [
        'Hello Blazon Salon – Bahria Town,',
        'I would like to request an appointment:',
        '',
        `• Name: ${name}`,
        `• Phone: ${phone}`,
        `• Service: ${service}`,
        `• Preferred Date: ${formatDisplayDate(date)}`,
        `• Preferred Time: ${formatDisplayTime(time)}`
      ];
      if (message) {
        lines.push(`• Message: ${message}`);
      }
      lines.push('', 'Please let me know your availability and pricing. Thank you.');

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;

      if (whatsappFallbackLink) whatsappFallbackLink.href = waUrl;
      if (formFeedback) formFeedback.hidden = false;

      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  /* ------------------------------------------------------------------------
     FOOTER YEAR & PRELOADER LIFECYCLE
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  function dismissPreloader() {
    const preloader = document.getElementById('preloader');
    const progress = document.getElementById('preloaderProgress');
    if (progress) progress.style.transform = 'scaleX(1)';

    const delay = PREFERS_REDUCED_MOTION ? 0 : 750;
    window.setTimeout(() => {
      if (preloader) preloader.classList.add('is-done');
      document.body.classList.remove('is-loading');
      initHeroEntrance();
      initScrollAnimations();
      if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
    }, delay);
  }

  function boot() {
    initSmoothScroll();
    initCustomCursor();
    initMagneticButtons();
    initHeroThree();
    dismissPreloader();
  }

  if (document.readyState === 'complete') {
    boot();
  } else {
    window.addEventListener('load', boot, { once: true });
    // Failsafe in case slow font/script stalls load event
    window.setTimeout(() => {
      if (document.body.classList.contains('is-loading')) {
        dismissPreloader();
      }
    }, 2800);
  }
})();
