/* ==========================================================================
   MAGIC BOX — 2.0s Editorial Preloader (Hands Off Hero to animations.js)
   ========================================================================== */

(function () {
  // Set to true before going live so returning visitors only see it once per tab session
  const ONCE_PER_SESSION = false;
  const SESSION_KEY = 'magicbox_preloader_seen';

  const root = document.getElementById('mb-preloader');
  if (!root) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const alreadySeen = ONCE_PER_SESSION && sessionStorage.getItem(SESSION_KEY) === '1';

  if (prefersReducedMotion || alreadySeen) {
    document.documentElement.classList.remove('mb-is-loading');
    root.remove();
    window.dispatchEvent(new CustomEvent('magicbox:loaded'));
    return;
  }

  document.documentElement.classList.add('mb-is-loading');

  const REEL_IMAGES = [
    'Office Tea-Time Snack Box.webp',
    'Weekend Family Feast Box.webp',
    'Classic Mithai & Munch Box.webp',
    'Pune Startup Sprint Box.webp',
    'hero-img.webp',
  ];

  const STATUS_STEPS = [
    'CURATING SNACKS',
    'PACKING FRESH',
    'SEALING KRAFT BOX',
    'READY TO UNBOX',
  ];

  root.innerHTML = `
    <div class="mb-loader-underlay" aria-hidden="true"></div>
    <div class="mb-loader-curtain" role="status" aria-live="polite" aria-label="Loading Magic Box">
      <div class="mb-loader-top">
        <span class="mb-loader-meta">
          <span class="mb-loader-dot"></span>
          <span>Pune &bull; Freshly Packed</span>
        </span>
        <span class="mb-loader-meta mb-loader-status" id="mb-loader-status">${STATUS_STEPS[0]}</span>
      </div>

      <div class="mb-loader-center">
        <div class="mb-loader-frame" id="mb-loader-frame">
          ${REEL_IMAGES.map(
            (src) => `<img class="mb-loader-slide" src="${src}" alt="" decoding="async">`
          ).join('')}
        </div>

        <div class="mb-loader-wordmark" aria-hidden="true">
          <span class="mb-mask"><span class="mb-mask-inner mb-word-magic">MAGIC</span></span>
          <span class="mb-mask"><span class="mb-mask-inner mb-word-box">BOX</span></span>
        </div>
      </div>

      <div class="mb-loader-bottom">
        <span class="mb-mask">
          <span class="mb-mask-inner mb-loader-tagline">Every Box A Little Magic</span>
        </span>
        <div class="mb-loader-counter" aria-hidden="true">
          <span id="mb-loader-num">00</span><span class="mb-loader-percent">%</span>
        </div>
      </div>

      <div class="mb-loader-track" aria-hidden="true">
        <div class="mb-loader-bar" id="mb-loader-bar"></div>
      </div>
    </div>
  `;

  let isFinished = false;
  function finishLoader() {
    if (isFinished) return;
    isFinished = true;

    if (ONCE_PER_SESSION) {
      try { sessionStorage.setItem(SESSION_KEY, '1'); } catch (_) {}
    }
    document.documentElement.classList.remove('mb-is-loading');
    if (root.parentNode) root.remove();
    window.dispatchEvent(new CustomEvent('magicbox:loaded'));
  }

  // Failsafe if GSAP CDN fails or is blocked
  if (typeof window.gsap === 'undefined') {
    setTimeout(() => {
      root.style.transition = 'opacity 0.4s ease';
      root.style.opacity = '0';
      setTimeout(finishLoader, 420);
    }, 600);
    return;
  }

  const gsap = window.gsap;
  const curtain = root.querySelector('.mb-loader-curtain');
  const underlay = root.querySelector('.mb-loader-underlay');
  const frame = root.querySelector('#mb-loader-frame');
  const slides = Array.from(root.querySelectorAll('.mb-loader-slide'));
  const wordMasks = root.querySelectorAll('.mb-loader-wordmark .mb-mask-inner');
  const taglineMask = root.querySelector('.mb-loader-tagline');
  const numEl = root.querySelector('#mb-loader-num');
  const barEl = root.querySelector('#mb-loader-bar');
  const statusEl = root.querySelector('#mb-loader-status');
  const topEl = root.querySelector('.mb-loader-top');
  const counterEl = root.querySelector('.mb-loader-counter');

  const counter = { value: 0 };
  let lastSlideIndex = 0;

  function syncVisualProgress(pct) {
    const rounded = Math.min(100, Math.round(pct));
    numEl.textContent = String(rounded).padStart(2, '0');

    const stepIdx = Math.min(
      STATUS_STEPS.length - 1,
      Math.floor((rounded / 100) * STATUS_STEPS.length)
    );
    if (statusEl.textContent !== STATUS_STEPS[stepIdx]) {
      statusEl.textContent = STATUS_STEPS[stepIdx];
    }

    const slideIdx = Math.min(
      slides.length - 1,
      Math.floor((rounded / 100) * slides.length)
    );
    if (slideIdx !== lastSlideIndex) {
      const incoming = slides[slideIdx];
      gsap.set(incoming, { opacity: 1, zIndex: slideIdx + 1 });
      gsap.fromTo(
        incoming,
        { scale: 1.09 },
        { scale: 1, duration: 0.36, ease: 'power2.out', overwrite: 'auto' }
      );
      lastSlideIndex = slideIdx;
    }
  }

  function runTimeline() {
    const tl = gsap.timeline();

    // 1. Editorial entry (MAGIC & BOX move together, corners stay rounded)
    tl.to(wordMasks, {
      y: '0%',
      duration: 0.52,
      ease: 'power4.out',
    }, 0.04)
      .to(taglineMask, {
        y: '0%',
        duration: 0.48,
        ease: 'power3.out',
      }, 0.1)
      .to(frame, {
        '--mb-top': '0%',
        duration: 0.56,
        ease: 'expo.out',
      }, 0.06)
      .to(slides[0], {
        scale: 1,
        duration: 0.56,
        ease: 'power2.out',
      }, 0.06)

      // 2. Progress sweep (00% -> 100%)
      .to(counter, {
        value: 76,
        duration: 0.74,
        ease: 'power2.inOut',
        onUpdate: () => syncVisualProgress(counter.value),
      }, 0.1)
      .to(barEl, {
        scaleX: 0.76,
        duration: 0.74,
        ease: 'power2.inOut',
      }, 0.1)
      .to(counter, {
        value: 100,
        duration: 0.36,
        ease: 'power3.out',
        onUpdate: () => syncVisualProgress(counter.value),
      }, 0.88)
      .to(barEl, {
        scaleX: 1,
        duration: 0.36,
        ease: 'power3.out',
      }, 0.88)

      // 3. Mask-exit loader text & photo
      .to(frame, {
        '--mb-bottom': '100%',
        y: -14,
        duration: 0.34,
        ease: 'expo.in',
      }, 1.3)
      .to(wordMasks, {
        y: '-115%',
        duration: 0.32,
        ease: 'power3.in',
      }, 1.32)
      .to([topEl, taglineMask, counterEl], {
        opacity: 0,
        y: -10,
        duration: 0.26,
        ease: 'power2.in',
      }, 1.34)

      // 4. Dual-layer curtain lift completes at 2.00s
      .to(curtain, {
        yPercent: -100,
        duration: 0.52,
        ease: 'expo.inOut',
      }, 1.44)
      .to(underlay, {
        yPercent: -100,
        duration: 0.5,
        ease: 'expo.inOut',
      }, 1.5)

      // 5. Tell animations.js to start the hero reveal right as curtain clears
      .call(() => {
        window.dispatchEvent(new CustomEvent('magicbox:reveal'));
      }, null, 1.64)

      // Remove preloader & unlock scroll at 2.01s
      .call(finishLoader, null, 2.01);
  }

  const fontReady = document.fonts && document.fonts.ready
    ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 150))])
    : Promise.resolve();

  fontReady.then(runTimeline);

  // Hard failsafe so page can never stay locked
  setTimeout(() => {
    if (document.getElementById('mb-preloader')) finishLoader();
  }, 4500);
})();