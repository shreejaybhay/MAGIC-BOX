/* ==========================================================================
   MAGIC BOX — Post-Preloader Editorial Hero Choreography (GSAP 3)
   ========================================================================== */

(function () {
  if (typeof window.gsap === 'undefined') return;

  const gsap = window.gsap;
  const hasScrollTrigger = typeof window.ScrollTrigger !== 'undefined';
  if (hasScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const header = document.querySelector('header');
  const hero = document.querySelector('main > section:first-of-type');
  if (!hero) return;

  // Navbar pieces (animating children keeps sticky positioning rock-solid)
  const navLogo = header ? header.querySelector('a[aria-label="MAGIC BOX Home"]') : null;
  const navLinks = header ? Array.from(header.querySelectorAll('nav[aria-label="Primary Navigation"] a')) : [];
  const navUtilities = header ? Array.from(header.querySelectorAll('.flex.items-center.gap-2 > *')) : [];
  const headerItems = [navLogo, ...navLinks, ...navUtilities].filter(Boolean);

  // Hero left column pieces
  const leftCol = hero.querySelector('.lg\\:col-span-5');
  const eyebrow = leftCol ? leftCol.querySelector('p:first-of-type') : null;
  const headline = leftCol ? leftCol.querySelector('h1') : null;
  const subcopy = leftCol ? leftCol.querySelector('h1 + p') : null;
  const ctaWrap = leftCol ? leftCol.querySelector('div') : null;
  const ctaButtons = ctaWrap ? Array.from(ctaWrap.children) : [];
  const utilityLine = leftCol ? leftCol.querySelector('div + p') : null;

  // Hero right column photo frame
  const mediaFrame = hero.querySelector('.lg\\:col-span-7 > div');
  const heroImg = mediaFrame ? mediaFrame.querySelector('img') : null;

  // Bottom Pistachio trust strip
  const trustStrip = document.querySelector('section[aria-label="Key Service Highlights"]');
  const trustItems = trustStrip ? Array.from(trustStrip.querySelectorAll('li')) : [];

  /* ------------------------------------------------------------------------
     1. Structural Prep (Line Masks, Photographic Veil, Directional Arrow)
     ------------------------------------------------------------------------ */
  let lineInners = [];
  if (headline) {
    const rawLines = headline.innerHTML.split(/<br\s*\/?>/i);
    headline.innerHTML = rawLines
      .map(
        (line) =>
          `<span class="mb-line-mask"><span class="mb-line-inner">${line.trim()}</span></span>`
      )
      .join('');
    lineInners = Array.from(headline.querySelectorAll('.mb-line-inner'));
  }

  // Inject subtle warm veil inside hero photo container
  let heroVeil = null;
  if (mediaFrame) {
    mediaFrame.classList.add('mb-hero-shutter');
    heroVeil = document.createElement('div');
    heroVeil.className = 'mb-hero-veil';
    heroVeil.setAttribute('aria-hidden', 'true');
    mediaFrame.appendChild(heroVeil);
  }

  // Upgrade primary "Order Now ->" arrow with stationary masked pass-through
  const primaryBtn = ctaButtons[0];
  if (primaryBtn) {
    const arrowIcon = primaryBtn.querySelector('.material-symbols-outlined');
    if (arrowIcon) {
      primaryBtn.classList.add('mb-btn-arrow-hover');
      const slot = document.createElement('span');
      slot.className = 'mb-arrow-slot';
      slot.setAttribute('aria-hidden', 'true');

      const clone = arrowIcon.cloneNode(true);
      arrowIcon.classList.add('mb-arrow-main');
      clone.classList.add('mb-arrow-clone');

      arrowIcon.parentNode.insertBefore(slot, arrowIcon);
      slot.appendChild(arrowIcon);
      slot.appendChild(clone);
    }
  }

  /* ------------------------------------------------------------------------
     2. Prime Initial States Silently Behind Preloader Curtain
     ------------------------------------------------------------------------ */
  if (headerItems.length) {
    gsap.set(headerItems, { y: -10, opacity: 0 });
  }

  if (eyebrow) {
    eyebrow.classList.add('mb-wipe-x');
    gsap.set(eyebrow, { '--mb-wipe-right': '100%' });
  }

  if (lineInners.length) {
    // Pure masked solid ink — no opacity fade on display typography
    gsap.set(lineInners, { yPercent: 120, rotate: 1.8 });
  }

  if (subcopy) gsap.set(subcopy, { y: 16, opacity: 0 });
  if (ctaButtons.length) gsap.set(ctaButtons, { y: 14, opacity: 0 });
  if (utilityLine) gsap.set(utilityLine, { y: 10, opacity: 0 });

  if (mediaFrame) gsap.set(mediaFrame, { '--mb-clip-top': '100%' });
  if (heroImg) gsap.set(heroImg, { scale: 1.22, yPercent: -2.5 });
  if (heroVeil) gsap.set(heroVeil, { opacity: 1 });

  if (trustStrip) {
    trustStrip.classList.add('mb-wipe-x');
    gsap.set(trustStrip, { '--mb-wipe-right': '100%' });
  }
  if (trustItems.length) {
    gsap.set(trustItems, { y: 10, opacity: 0 });
  }

  /* ------------------------------------------------------------------------
     3. Editorial Hero Entrance (Starts Right After Preloader Finishes)
     ------------------------------------------------------------------------ */
  let heroPlayed = false;
  function playHeroEntrance() {
    if (heroPlayed) return;
    heroPlayed = true;

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: () => {
        if (heroVeil) heroVeil.remove();
        if (eyebrow) eyebrow.style.clipPath = 'none';
        if (trustStrip) trustStrip.style.clipPath = 'none';
        initScrollInteractions();
      },
    });

    // 1. Navbar items assemble cleanly from left to right
    if (headerItems.length) {
      tl.to(headerItems, {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.032,
        clearProps: 'transform,opacity',
      }, 0.02);
    }

    // 2. Hero Kraft Box opens with architectural shutter + optical lens pull
    if (mediaFrame) {
      tl.to(mediaFrame, {
        '--mb-clip-top': '0%',
        duration: 0.96,
        ease: 'expo.out',
      }, 0.04);
    }
    if (heroVeil) {
      tl.to(heroVeil, {
        opacity: 0,
        duration: 0.72,
        ease: 'power2.out',
      }, 0.14);
    }
    if (heroImg) {
      tl.to(heroImg, {
        scale: 1.05,
        duration: 1.25,
        ease: 'expo.out',
      }, 0.04);
    }

    // 3. Eyebrow razor-wipe + solid masked display lines
    if (eyebrow) {
      tl.to(eyebrow, {
        '--mb-wipe-right': '0%',
        duration: 0.56,
        ease: 'power3.out',
      }, 0.08);
    }

    if (lineInners.length) {
      tl.to(lineInners, {
        yPercent: 0,
        rotate: 0,
        duration: 0.88,
        stagger: 0.11,
        ease: 'power4.out',
        clearProps: 'transform',
      }, 0.14);
    }

    // 4. Subcopy, stationary buttons, and utility links
    if (subcopy) {
      tl.to(subcopy, {
        y: 0,
        opacity: 1,
        duration: 0.62,
        clearProps: 'transform,opacity',
      }, 0.36);
    }

    if (ctaButtons.length) {
      tl.to(ctaButtons, {
        y: 0,
        opacity: 1,
        duration: 0.54,
        stagger: 0.08,
        clearProps: 'transform,opacity',
      }, 0.46);
    }

    if (utilityLine) {
      tl.to(utilityLine, {
        y: 0,
        opacity: 1,
        duration: 0.48,
        clearProps: 'transform,opacity',
      }, 0.56);
    }

    // 5. Pistachio trust strip wipes cleanly across the bottom edge
    if (trustStrip) {
      tl.to(trustStrip, {
        '--mb-wipe-right': '0%',
        duration: 0.78,
        ease: 'expo.out',
      }, 0.44);
    }

    if (trustItems.length) {
      tl.to(trustItems, {
        y: 0,
        opacity: 1,
        duration: 0.46,
        stagger: 0.055,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      }, 0.68);
    }
  }

  /* ------------------------------------------------------------------------
     4. Subtle Scrubbed Scroll Depth & Sticky Header Elevation
     ------------------------------------------------------------------------ */
  function initScrollInteractions() {
    if (!hasScrollTrigger) return;
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      if (heroImg && mediaFrame) {
        gsap.fromTo(
          heroImg,
          { yPercent: -2.5 },
          {
            yPercent: 3.5,
            ease: 'none',
            scrollTrigger: {
              trigger: hero,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      }
    });

    if (header) {
      window.ScrollTrigger.create({
        start: 40,
        onEnter: () => header.classList.add('mb-scrolled'),
        onLeaveBack: () => header.classList.remove('mb-scrolled'),
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Strictly Wait Until Preloader Curtain Finishes Clearing
     ------------------------------------------------------------------------ */
  if (document.documentElement.classList.contains('mb-is-loading')) {
    window.addEventListener('magicbox:loaded', playHeroEntrance, { once: true });
    // Failsafe so hero can never stay hidden
    setTimeout(() => {
      if (!heroPlayed) playHeroEntrance();
    }, 3200);
  } else {
    playHeroEntrance();
  }
})();