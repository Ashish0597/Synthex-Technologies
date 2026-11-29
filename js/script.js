/* ==========================================================================
   1. SMOOTH SCROLL (LENIS + GSAP TICKER SYNC FOR 60FPS ZERO-LAG SCROLLING)
   ========================================================================== */
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

let lenis = null;
if (typeof Lenis !== 'undefined') {
  lenis = new Lenis({
    lerp: 0.085,
    wheelMultiplier: 0.95,
    smoothWheel: true,
    normalizeWheel: true
  });

  // Keep ScrollTrigger synced with Lenis on every scroll update
  lenis.on('scroll', ScrollTrigger.update);

  // Drive Lenis from GSAP's single requestAnimationFrame ticker to prevent frame jitter
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

/* ==========================================================================
   2. NAVBAR JS (STICKY SCROLL STATE, SMOOTH ANCHOR LINKS & MOBILE DRAWER)
   ========================================================================== */
const mainNavbar = document.getElementById('mainNavbar');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenuDrawer = document.getElementById('mobileMenuDrawer');

window.addEventListener('scroll', () => {
  if (!mainNavbar) return;
  if (window.scrollY > 40) {
    mainNavbar.classList.add('scrolled');
  } else {
    mainNavbar.classList.remove('scrolled');
  }
}, { passive: true });

if (mobileMenuBtn && mobileMenuDrawer) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenuDrawer.classList.toggle('open');
  });
}

// Smooth scroll for all internal #hash links
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href');
    if (!targetId || targetId === '#') return;
    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;

    e.preventDefault();
    if (mobileMenuDrawer) mobileMenuDrawer.classList.remove('open');

    if (lenis) {
      lenis.scrollTo(targetEl, { offset: -60 });
    } else {
      gsap.to(window, { duration: 1, scrollTo: { y: targetEl, offsetY: 60 }, ease: 'power3.inOut' });
    }
  });
});

/* ==========================================================================
   3. HEADER / HERO JS (ENTRANCE TIMELINE, 3D WAFER TILT & 01-04 SLIDE SWITCHER)
   ========================================================================== */
const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

heroTimeline
  .from('.navbar', { y: -30, opacity: 0, duration: 0.8 })
  .from('.hero-reveal', { y: 36, opacity: 0, duration: 0.9, stagger: 0.14 }, '-=0.4')
  .from('#siliconWaferDisc', { scale: 0.82, rotateY: -45, opacity: 0, duration: 1.2 }, '-=0.8')
  .from('.hero-reveal-right', { x: 30, opacity: 0, duration: 0.9 }, '-=0.8')
  .from('.hero-bottom-bar', { y: 30, opacity: 0, duration: 0.8 }, '-=0.6');

// Parallax background & wafer on scroll
gsap.to('#heroBgImage', {
  yPercent: 14,
  ease: 'none',
  scrollTrigger: {
    trigger: '#home',
    start: 'top top',
    end: 'bottom top',
    scrub: true
  }
});

// Interactive 01-04 Hero Slide Data
const heroSlides = [
  { title: 'Accelerating<br />Enterprise <span class="fw-semibold">AI</span><br />Business Values', subtitle: 'We bridge the gap, enabling you to move from POC to production efficiently at a strategic geo location.', cardDesc: '4 Pathways to Success.', waferRotate: -24 },
  { title: 'Synthex AI<br /><span class="fw-semibold">Transformation</span><br />Platform', subtitle: 'Our No-Code AI & Data Analytics Platform democratizes AI development. Seamlessly deploy across On-premise, Cloud, and Edge environments.', cardDesc: 'DIANA: Data Insights Automation.', waferRotate: -10 },
  { title: 'AI Agents<br />& <span class="fw-semibold">LLM</span><br />Applications', subtitle: 'Partner with our experts to execute complex, end-to-end Agentic AI initiatives.', cardDesc: 'Turnkey Solutions: AI Agents and LLM Applications.', waferRotate: 12 },
  { title: 'End-to-End<br />Chip <span class="fw-semibold">Design</span><br />& Post-Silicon', subtitle: 'RTL Design, Design Verification (DV), Post-Silicon Validation & Debug.', cardDesc: 'Proven engineer experience in PCIe and USB4 Verification.', waferRotate: 26 }
];

let activeHeroSlide = 0;
const heroTitle = document.getElementById('heroTitle');
const heroSubtitle = document.getElementById('heroSubtitle');
const nextgenCardDesc = document.getElementById('nextgenCardDesc');
const heroStepBar = document.getElementById('heroStepBar');
const stepBtns = document.querySelectorAll('.step-num');
const thumbBtns = document.querySelectorAll('.thumb-item');
const heroKeywords = document.querySelectorAll('.hero-keyword');

function updateHeroSlide(index) {
  activeHeroSlide = (index + heroSlides.length) % heroSlides.length;
  const slide = heroSlides[activeHeroSlide];

  gsap.to([heroTitle, heroSubtitle], {
    opacity: 0,
    y: -10,
    duration: 0.22,
    onComplete: () => {
      if (heroTitle) heroTitle.innerHTML = slide.title;
      if (heroSubtitle) heroSubtitle.textContent = slide.subtitle;
      if (nextgenCardDesc) nextgenCardDesc.textContent = slide.cardDesc;
      gsap.to([heroTitle, heroSubtitle], { opacity: 1, y: 0, duration: 0.38, ease: 'power2.out' });
    }
  });

  gsap.to('#siliconWaferDisc', {
    rotateY: slide.waferRotate,
    duration: 0.7,
    ease: 'power3.out'
  });

  if (heroStepBar) {
    heroStepBar.style.transform = `translateY(${activeHeroSlide * 100}%)`;
  }

  stepBtns.forEach((btn, idx) => btn.classList.toggle('active', idx === activeHeroSlide));
  thumbBtns.forEach((btn, idx) => btn.classList.toggle('active', idx === (activeHeroSlide % 3)));
  heroKeywords.forEach((kw, idx) => {
    kw.style.opacity = (idx === activeHeroSlide || activeHeroSlide === 0) ? '1' : '0.4';
  });
}

stepBtns.forEach((btn) => {
  btn.addEventListener('click', () => updateHeroSlide(Number(btn.dataset.step || 0)));
});

thumbBtns.forEach((btn) => {
  btn.addEventListener('click', () => updateHeroSlide(Number(btn.dataset.step || 0)));
});

const heroThumbNext = document.getElementById('heroThumbNext');
if (heroThumbNext) {
  heroThumbNext.addEventListener('click', () => updateHeroSlide(activeHeroSlide + 1));
}

/* ==========================================================================
   4. FOUNDATION SECTION JS (3D EXPLODED CHIP STACK SCROLL & INTERACTIVE LAYERS)
   ========================================================================== */
gsap.from('.gsap-sec2-left', {
  y: 32,
  opacity: 0,
  duration: 0.85,
  stagger: 0.14,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '#technology',
    start: 'top 76%'
  }
});

// Scroll-driven 3D Chip Stack Explosion (layers separate smoothly as user scrolls)
const chipExplodeTimeline = gsap.timeline({
  scrollTrigger: {
    trigger: '#technology',
    start: 'top 75%',
    end: 'bottom 35%',
    scrub: 0.8
  }
});

chipExplodeTimeline
  .fromTo('.layer-top-lid', { z: 32 }, { z: 95 }, 0)
  .fromTo('.layer-photonic-mesh', { z: 12 }, { z: 38 }, 0)
  .fromTo('.layer-logic-die', { z: -8 }, { z: -18 }, 0)
  .fromTo('.layer-base-substrate', { z: -28 }, { z: -76 }, 0);

// Interactive Mouse Tilt on the 3D Chip Viewport
const chip3DViewport = document.getElementById('chip3DViewport');
const chipStack3D = document.getElementById('chipStack3D');

if (chip3DViewport && chipStack3D) {
  chip3DViewport.addEventListener('mousemove', (e) => {
    const rect = chip3DViewport.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(chipStack3D, {
      rotateX: 58 - ny * 16,
      rotateZ: -42 + nx * 18,
      duration: 0.4,
      ease: 'power2.out'
    });
  });

  chip3DViewport.addEventListener('mouseleave', () => {
    gsap.to(chipStack3D, {
      rotateX: 58,
      rotateZ: -42,
      duration: 0.6,
      ease: 'power3.out'
    });
  });
}

// Clicking any Architecture Node highlights the matching 3D chip layer
const archNodes = document.querySelectorAll('.arch-node');
const chipLayers = document.querySelectorAll('.chip-layer');
const sec2ExpandBtn = document.getElementById('sec2ExpandBtn');
const sec2ExpandIcon = document.getElementById('sec2ExpandIcon');
const sec2DetailDrawer = document.getElementById('sec2DetailDrawer');

function selectChipLayer(layerIdx) {
  archNodes.forEach((n, idx) => n.classList.toggle('active', idx === layerIdx));
  chipLayers.forEach((layer, idx) => {
    layer.classList.toggle('active-layer', idx === layerIdx);
  });
  if (sec2DetailDrawer && sec2ExpandIcon) {
    sec2DetailDrawer.classList.add('open');
    sec2ExpandIcon.textContent = '−';
  }
}

archNodes.forEach((node) => {
  node.addEventListener('click', () => selectChipLayer(Number(node.dataset.layer || 0)));
});

if (sec2ExpandBtn && sec2DetailDrawer && sec2ExpandIcon) {
  sec2ExpandBtn.addEventListener('click', () => {
    const isOpen = sec2DetailDrawer.classList.toggle('open');
    sec2ExpandIcon.textContent = isOpen ? '−' : '+';
  });
}

/* ==========================================================================
   5. INDUSTRIES SECTION JS (STAGGERED CARD REVEAL & MODAL DETAILS)
   ========================================================================== */
gsap.from('.gsap-sec3-title', {
  y: 28,
  opacity: 0,
  duration: 0.8,
  stagger: 0.12,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '#industries',
    start: 'top 78%'
  }
});

gsap.from('.industry-card', {
  y: 44,
  opacity: 0,
  duration: 0.85,
  stagger: 0.12,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '.industries-cards-grid',
    start: 'top 82%'
  }
});

/* ==========================================================================
   6. INNOVATION SECTION JS (PARALLAX CAMPUS & SVG CURVE DRAW ANIMATION)
   ========================================================================== */
gsap.from('.gsap-sec4', {
  y: 28,
  opacity: 0,
  duration: 0.85,
  stagger: 0.12,
  ease: 'power3.out',
  scrollTrigger: {
    trigger: '#innovation',
    start: 'top 76%'
  }
});

gsap.fromTo('#campusParallaxImg',
  { yPercent: -8 },
  {
    yPercent: 8,
    ease: 'none',
    scrollTrigger: {
      trigger: '#innovation',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  }
);

const innovationCurvePath = document.getElementById('innovationCurvePath');
if (innovationCurvePath && innovationCurvePath.getTotalLength) {
  const len = innovationCurvePath.getTotalLength();
  gsap.set(innovationCurvePath, { strokeDasharray: len, strokeDashoffset: len });
  gsap.to(innovationCurvePath, {
    strokeDashoffset: 0,
    duration: 1.6,
    ease: 'power2.inOut',
    scrollTrigger: {
      trigger: '#innovation',
      start: 'top 70%'
    }
  });
}

/* ==========================================================================
   7. IMPACT COUNTERS JS (SCROLLTRIGGER NUMBER COUNT-UP)
   ========================================================================== */
document.querySelectorAll('.stat-counter').forEach((counterEl) => {
  const target = Number(counterEl.dataset.target || 0);
  const suffix = counterEl.dataset.suffix || '';
  const state = { val: 0 };

  ScrollTrigger.create({
    trigger: '#about',
    start: 'top 84%',
    once: true,
    onEnter: () => {
      gsap.to(state, {
        val: target,
        duration: 1.8,
        ease: 'power2.out',
        onUpdate: () => {
          counterEl.textContent = `${Math.round(state.val)}${suffix}`;
        }
      });
    }
  });
});

/* ==========================================================================
   8. CONTACT & 3D GLOBE CANVAS JS (VIEWPORT-AWARE 60FPS GLOBE + FORM)
   ========================================================================== */
const globeCanvas = document.getElementById('globeCanvas');
if (globeCanvas && globeCanvas.getContext) {
  const ctx = globeCanvas.getContext('2d');
  const W = globeCanvas.width;
  const H = globeCanvas.height;
  const cx = W * 0.56;
  const cy = H * 0.44;
  const R = 148;

  const dots = [];
  for (let lat = -72; lat <= 78; lat += 4.5) {
    const latRad = (lat * Math.PI) / 180;
    const steps = Math.max(8, Math.floor(64 * Math.cos(latRad)));
    for (let i = 0; i < steps; i++) {
      const lonRad = (((i / steps) * 360 - 180) * Math.PI) / 180;
      const mask =
        Math.sin(latRad * 2.3 + 0.5) * Math.cos(lonRad * 1.7 - 0.4) +
        0.45 * Math.cos(latRad * 3.8 - lonRad * 2.1) +
        0.3 * Math.sin(lonRad * 3.1 + latRad * 1.4);
      if (mask > 0.08) dots.push({ lat: latRad, lon: lonRad });
    }
  }

  let rot = 0.4;
  let isGlobeVisible = false;

  function drawGlobeFrame() {
    if (!isGlobeVisible) return;
    ctx.clearRect(0, 0, W, H);

    dots.forEach((d) => {
      const lon = d.lon + rot;
      const x3d = Math.cos(d.lat) * Math.sin(lon);
      const y3d = Math.sin(d.lat);
      const z3d = Math.cos(d.lat) * Math.cos(lon);
      const tilt = 0.25;
      const yTilt = y3d * Math.cos(tilt) - z3d * Math.sin(tilt);
      const zTilt = y3d * Math.sin(tilt) + z3d * Math.cos(tilt);

      if (zTilt > -0.15) {
        const alpha = Math.max(0.12, (zTilt + 0.15) * 0.65);
        ctx.fillStyle = `rgba(213, 225, 234, ${alpha.toFixed(2)})`;
        ctx.fillRect(cx + x3d * R, cy - yTilt * R, 1.7, 1.7);
      }
    });

    ctx.save();
    ctx.translate(cx - 25, cy + 28);
    ctx.rotate(-0.34);
    ctx.beginPath();
    ctx.ellipse(0, 0, R * 1.48, R * 0.34, 0, -0.35 * Math.PI, 0.78 * Math.PI);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.lineWidth = 1.1;
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(8, -22, R * 1.35, R * 0.28, 0.08, -0.45 * Math.PI, 0.65 * Math.PI);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.restore();

    rot += 0.002;
    requestAnimationFrame(drawGlobeFrame);
  }

  // Only animate canvas when Section 6 is in viewport so scrolling stays 100% lag-free
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !isGlobeVisible) {
        isGlobeVisible = true;
        requestAnimationFrame(drawGlobeFrame);
      } else if (!entry.isIntersecting) {
        isGlobeVisible = false;
      }
    });
  }, { threshold: 0.05 });

  observer.observe(globeCanvas);
}

/* ==========================================================================
   9. FOOTER, FORMS & INTERACTIVE MODALS JS
   ========================================================================== */
const interactiveModal = document.getElementById('interactiveModal');
const modalEyebrow = document.getElementById('modalEyebrow');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const closeModalBtn = document.getElementById('closeModalBtn');
const toastBanner = document.getElementById('toastBanner');
const toastText = document.getElementById('toastText');
let toastTimeout = null;

function showToast(message) {
  if (!toastBanner || !toastText) return;
  toastText.textContent = message;
  toastBanner.classList.add('show');
  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toastBanner.classList.remove('show'), 3400);
}

function openModal(eyebrow, title, htmlContent) {
  if (!interactiveModal) return;
  modalEyebrow.textContent = eyebrow;
  modalTitle.textContent = title;
  modalBody.innerHTML = htmlContent;
  interactiveModal.classList.add('open');
}

function closeModal() {
  if (interactiveModal) interactiveModal.classList.remove('open');
}

if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
if (interactiveModal) {
  interactiveModal.addEventListener('click', (e) => {
    if (e.target === interactiveModal) closeModal();
  });
}

// Search Button Modal
const searchToggleBtn = document.getElementById('searchToggleBtn');
if (searchToggleBtn) {
  searchToggleBtn.addEventListener('click', () => {
    openModal(
      'GLOBAL SITE SEARCH',
      'Explore Synthex Technologies',
      '<p>Search across 2nm GAA compute architectures, automotive ADAS processors, co-packaged photonics, and healthcare telemetry chips.</p>'
    );
  });
}

// Next-Gen Semiconductors Die Modal
const openSpecModalBtn = document.getElementById('openSpecModalBtn');
if (openSpecModalBtn) {
  openSpecModalBtn.addEventListener('click', () => {
    openModal(
      'SYNTHEX AI PLATFORM',
      'DIANA: Data Insights Automation',
      '<p>Our No-Code AI & Data Analytics Platform covers data ingestion, profiling, cleaning and transformation, LLM modeling & training, insight generation, deployment and visualization & export.</p>'
    );
  });
}

// Industry cards -> vertical solutions page
document.querySelectorAll('.industry-card').forEach((card) => {
  card.addEventListener('click', () => { window.location.href = card.dataset.href || 'vertical-solutions.html'; });
});

// Challenge button / play button modal
['watchStoryBtn', 'campusPlayBtn'].forEach((id) => {
  const btn = document.getElementById(id);
  if (btn) {
    btn.addEventListener('click', () => {
      openModal('THE ENTERPRISE AI BUSINESS VALUE CHALLENGE', 'From POC to Production',
        '<p><b>The Pressure:</b> rapid time-to-market, greater customization and faster delivery demand improved efficiency.</p><p><b>Talent War:</b> 3 million AI/ML engineers are needed globally, but only 1 million are available.</p><p><b>Geopolitical Dynamics:</b> tariffs and fragmented production increase supply chain complexity and risks.</p><p><b>The Synthex Solution:</b> we bridge this gap, enabling you to move from POC to production efficiently at a strategic geo location.</p>');
    });
  }
});

// Contact Form Submission
const partnerForm = document.getElementById('partnerForm');
const formStatusMsg = document.getElementById('formStatusMsg');
if (partnerForm) {
  partnerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const ok = await sendInquiry(partnerForm, showToast);
    if (ok) { const m = inquiryMessage(); if (formStatusMsg) formStatusMsg.textContent = m; showToast(m); partnerForm.reset(); }
  });
}

// Newsletter Form Submission
const newsletterForm = document.getElementById('newsletterForm');
const newsletterFeedback = document.getElementById('newsletterFeedback');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value.trim();
    if (!email) {
      showToast('Please enter your email address.');
      return;
    }
    if (newsletterFeedback) newsletterFeedback.textContent = 'Subscribed to Synthex Stay Ahead!';
    showToast('Subscribed to newsletter!');
    newsletterForm.reset();
  });
}