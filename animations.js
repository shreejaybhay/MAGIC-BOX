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

/* ==========================================================================
   SECTION 4: SHOP BY CATEGORY — Scroll Choreography (GSAP 3 + ScrollTrigger)
   ========================================================================== */

(function () {
  if (typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);

  const section = document.getElementById('categories');
  if (!section) return;

  // Locate header pieces without needing HTML edits
  const heading = section.querySelector('h2');
  const eyebrow = heading ? heading.previousElementSibling : null;
  const headerRow = heading ? heading.closest('div').parentElement : null;
  const exploreLink = headerRow ? headerRow.querySelector('a, button') : null;

  // Locate the 5 category cards
  const grid = section.querySelector('.grid');
  const cards = grid ? Array.from(grid.children) : [];
  if (!cards.length) return;

  /* ------------------------------------------------------------------------
     Helper: Upgrade an arrow icon inside a button/card to stationary pass-through
     ------------------------------------------------------------------------ */
  function attachArrowPassThrough(triggerEl, hoverClass) {
    if (!triggerEl) return;
    const icon = triggerEl.querySelector('.material-symbols-outlined');
    if (!icon || icon.closest('.mb-arrow-slot')) return;

    triggerEl.classList.add(hoverClass);
    const slot = document.createElement('span');
    slot.className = 'mb-arrow-slot';
    slot.setAttribute('aria-hidden', 'true');

    const clone = icon.cloneNode(true);
    icon.classList.add('mb-arrow-main');
    clone.classList.add('mb-arrow-clone');

    icon.parentNode.insertBefore(slot, icon);
    slot.appendChild(icon);
    slot.appendChild(clone);
  }

  /* ------------------------------------------------------------------------
     1. Structural Prep (Line Mask on H2, Dynamic Corner Radius on Photos)
     ------------------------------------------------------------------------ */
  let headingInner = null;
  if (heading && !heading.querySelector('.mb-line-inner')) {
    heading.innerHTML = `<span class="mb-line-mask"><span class="mb-line-inner">${heading.innerHTML}</span></span>`;
    headingInner = heading.querySelector('.mb-line-inner');
  }

  if (exploreLink) {
    attachArrowPassThrough(exploreLink, 'mb-btn-arrow-hover');
  }

  const cardParts = cards.map((card) => {
    const img = card.querySelector('img');
    const photoWrap = img ? img.parentElement : null;
    const footer = photoWrap ? photoWrap.nextElementSibling : null;

    if (photoWrap) {
      const computedRadius = window.getComputedStyle(photoWrap).borderRadius || '0.75rem';
      photoWrap.classList.add('mb-cat-photo');
      photoWrap.style.setProperty('--mb-cat-radius', computedRadius);
    }

    attachArrowPassThrough(card, 'mb-cat-card-hover');

    return { card, photoWrap, img, footer };
  });

  /* ------------------------------------------------------------------------
     2. Prime Initial States
     ------------------------------------------------------------------------ */
  if (eyebrow) {
    eyebrow.classList.add('mb-wipe-x');
    gsap.set(eyebrow, { '--mb-wipe-right': '100%' });
  }
  if (headingInner) {
    gsap.set(headingInner, { yPercent: 118, rotate: 1.2 });
  }
  if (exploreLink) {
    gsap.set(exploreLink, { x: -12, opacity: 0 });
  }

  cardParts.forEach(({ card, photoWrap, img, footer }) => {
    gsap.set(card, { y: 22, opacity: 0 });
    if (photoWrap) gsap.set(photoWrap, { '--mb-cat-clip': '100%' });
    if (img) gsap.set(img, { scale: 1.14 });
    if (footer) gsap.set(footer, { y: 8, opacity: 0 });
  });

  /* ------------------------------------------------------------------------
     3. Build Scroll Choreographies (Runs Once Preloader Unlocks Body Height)
     ------------------------------------------------------------------------ */
  function revealCardGroup(partsGroup, startOffset = 0) {
    const tl = gsap.timeline();

    partsGroup.forEach(({ card, photoWrap, img, footer }, idx) => {
      const at = startOffset + idx * 0.065;

      // Card container settles quietly
      tl.to(card, {
        y: 0,
        opacity: 1,
        duration: 0.52,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }, at);

      // Photo shutter opens with optical de-zoom
      if (photoWrap) {
        tl.to(photoWrap, {
          '--mb-cat-clip': '0%',
          duration: 0.78,
          ease: 'expo.out',
          onComplete: () => {
            photoWrap.style.clipPath = 'none';
          },
        }, at + 0.04);
      }

      if (img) {
        tl.to(img, {
          scale: 1,
          duration: 0.92,
          ease: 'expo.out',
          clearProps: 'transform',
        }, at + 0.04);
      }

      // Label + item count settles cleanly after shutter starts clearing
      if (footer) {
        tl.to(footer, {
          y: 0,
          opacity: 1,
          duration: 0.44,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }, at + 0.22);
      }
    });

    return tl;
  }

  let initialized = false;
  function initCategoryMotion() {
    if (initialized) return;
    initialized = true;

    // Header Timeline (Eyebrow wipe + Solid-ink H2 rise + Explore link)
    const headerTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 84%',
        once: true,
      },
      onComplete: () => {
        if (eyebrow) eyebrow.style.clipPath = 'none';
      },
    });

    if (eyebrow) {
      headerTl.to(eyebrow, {
        '--mb-wipe-right': '0%',
        duration: 0.52,
        ease: 'power3.out',
      }, 0);
    }

    if (headingInner) {
      headerTl.to(headingInner, {
        yPercent: 0,
        rotate: 0,
        duration: 0.74,
        ease: 'power4.out',
        clearProps: 'transform',
      }, 0.06);
    }

    if (exploreLink) {
      headerTl.to(exploreLink, {
        x: 0,
        opacity: 1,
        duration: 0.5,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }, 0.16);
    }

    // Cards: Single editorial wave on desktop; row-by-row batch on mobile/tablet
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      ScrollTrigger.create({
        trigger: grid,
        start: 'top 82%',
        once: true,
        onEnter: () => revealCardGroup(cardParts, 0),
      });
    });

    mm.add('(max-width: 1023px)', () => {
      ScrollTrigger.batch(cards, {
        start: 'top 88%',
        once: true,
        onEnter: (batch) => {
          const matched = batch
            .map((el) => cardParts.find((p) => p.card === el))
            .filter(Boolean);
          revealCardGroup(matched, 0);
        },
      });
    });

    // Recalculate trigger offsets after preloader unlocks document scroll
    ScrollTrigger.refresh();
  }

  if (document.documentElement.classList.contains('mb-is-loading')) {
    window.addEventListener('magicbox:loaded', initCategoryMotion, { once: true });
    setTimeout(initCategoryMotion, 3500);
  } else {
    initCategoryMotion();
  }
})();

/* ==========================================================================
   SECTION 5: BEST SELLERS — Scroll Choreography & Cart Micro-Interaction
   ========================================================================== */

(function () {
  if (typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  const section = document.getElementById('best-sellers');
  if (!section) return;

  // Header & Filter elements
  const heading = section.querySelector('h2');
  const eyebrow = heading ? heading.previousElementSibling : null;
  const filterWrap = section.querySelector('.flex.flex-wrap') || section.querySelector('[role="tablist"]');
  const filterButtons = filterWrap ? Array.from(filterWrap.querySelectorAll('button')) : [];

  // Product cards
  const grid = section.querySelector('.grid');
  const cards = grid ? Array.from(grid.children) : [];
  if (!cards.length) return;

  const headerCartBadge = document.getElementById('header-cart-count');

  /* ------------------------------------------------------------------------
     1. Structural Prep (Line Mask on H2 & Photo Radiuses)
     ------------------------------------------------------------------------ */
  let headingInner = null;
  if (heading && !heading.querySelector('.mb-line-inner')) {
    heading.innerHTML = `<span class="mb-line-mask"><span class="mb-line-inner">${heading.innerHTML}</span></span>`;
    headingInner = heading.querySelector('.mb-line-inner');
  }

  function getCardComponents(card) {
    const img = card.querySelector('img');
    const photoWrap = img ? img.parentElement : null;
    const bodyElements = Array.from(card.children).filter((el) => el !== photoWrap);
    const addBtn = card.querySelector('button[data-add-cart], button:has(.material-symbols-outlined), button.bg-saffron-500, button:not([role="tab"])');

    if (photoWrap && !photoWrap.classList.contains('mb-bs-photo')) {
      const radius = window.getComputedStyle(photoWrap).borderRadius || '1rem';
      photoWrap.classList.add('mb-bs-photo');
      photoWrap.style.setProperty('--mb-bs-radius', radius);
    }

    return { card, photoWrap, img, bodyElements, addBtn };
  }

  const cardItems = cards.map(getCardComponents);

  /* ------------------------------------------------------------------------
     2. Add-To-Cart Tactile Press Feedback (Zero Hover Drift)
     ------------------------------------------------------------------------ */
  cardItems.forEach(({ addBtn }) => {
    if (!addBtn) return;
    addBtn.addEventListener('click', () => {
      // Tactile button compress
      gsap.fromTo(
        addBtn,
        { scale: 0.96 },
        { scale: 1, duration: 0.22, ease: 'power2.out', clearProps: 'transform' }
      );

      // Momentary navbar cart badge pulse
      if (headerCartBadge) {
        headerCartBadge.classList.remove('mb-cart-bump');
        void headerCartBadge.offsetWidth; // Force reflow
        headerCartBadge.classList.add('mb-cart-bump');
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. Prime Initial States
     ------------------------------------------------------------------------ */
  if (eyebrow) {
    eyebrow.classList.add('mb-wipe-x');
    gsap.set(eyebrow, { '--mb-wipe-right': '100%' });
  }
  if (headingInner) {
    gsap.set(headingInner, { yPercent: 118, rotate: 1.2 });
  }
  if (filterButtons.length) {
    gsap.set(filterButtons, { y: 12, opacity: 0 });
  }

  cardItems.forEach(({ card, photoWrap, img, bodyElements }) => {
    gsap.set(card, { y: 24, opacity: 0 });
    if (photoWrap) gsap.set(photoWrap, { '--mb-bs-clip': '100%' });
    if (img) gsap.set(img, { scale: 1.12 });
    if (bodyElements.length) gsap.set(bodyElements, { y: 10, opacity: 0 });
  });

  /* ------------------------------------------------------------------------
     4. Choreographed Entry Wave
     ------------------------------------------------------------------------ */
  function revealCards(items, baseDelay = 0) {
    const tl = gsap.timeline();

    items.forEach(({ card, photoWrap, img, bodyElements }, idx) => {
      const at = baseDelay + idx * 0.08;

      tl.to(card, {
        y: 0,
        opacity: 1,
        duration: 0.54,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }, at);

      if (photoWrap) {
        tl.to(photoWrap, {
          '--mb-bs-clip': '0%',
          duration: 0.82,
          ease: 'expo.out',
          onComplete: () => {
            photoWrap.style.clipPath = 'none';
          },
        }, at + 0.04);
      }

      if (img) {
        tl.to(img, {
          scale: 1,
          duration: 0.95,
          ease: 'expo.out',
          clearProps: 'transform',
        }, at + 0.04);
      }

      if (bodyElements.length) {
        tl.to(bodyElements, {
          y: 0,
          opacity: 1,
          duration: 0.46,
          stagger: 0.035,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }, at + 0.2);
      }
    });

    return tl;
  }

  /* ------------------------------------------------------------------------
     5. Filter Tabs Re-Entrance (Smooth Stagger, No Page Flickers)
     ------------------------------------------------------------------------ */
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      // Allow DOM filter script to toggle item display
      requestAnimationFrame(() => {
        const visibleCards = cardItems.filter(
          ({ card }) => window.getComputedStyle(card).display !== 'none'
        );

        // Reset clip-path and scales on newly filtered items
        visibleCards.forEach(({ card, photoWrap, img, bodyElements }) => {
          gsap.set(card, { y: 16, opacity: 0 });
          if (photoWrap) {
            photoWrap.style.clipPath = '';
            gsap.set(photoWrap, { '--mb-bs-clip': '100%' });
          }
          if (img) gsap.set(img, { scale: 1.1 });
          if (bodyElements.length) gsap.set(bodyElements, { y: 8, opacity: 0 });
        });

        revealCards(visibleCards, 0);
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. ScrollTrigger Hook
     ------------------------------------------------------------------------ */
  let initialized = false;
  function initBestSellersMotion() {
    if (initialized) return;
    initialized = true;

    // Header Timeline
    const headerTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 82%',
        once: true,
      },
      onComplete: () => {
        if (eyebrow) eyebrow.style.clipPath = 'none';
      },
    });

    if (eyebrow) {
      headerTl.to(eyebrow, {
        '--mb-wipe-right': '0%',
        duration: 0.5,
        ease: 'power3.out',
      }, 0);
    }

    if (headingInner) {
      headerTl.to(headingInner, {
        yPercent: 0,
        rotate: 0,
        duration: 0.72,
        ease: 'power4.out',
        clearProps: 'transform',
      }, 0.06);
    }

    if (filterButtons.length) {
      headerTl.to(filterButtons, {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.045,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      }, 0.18);
    }

    // Product Cards: Desktop wave vs. Mobile/Tablet viewport batches
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      ScrollTrigger.create({
        trigger: grid,
        start: 'top 80%',
        once: true,
        onEnter: () => revealCards(cardItems, 0),
      });
    });

    mm.add('(max-width: 1023px)', () => {
      ScrollTrigger.batch(cards, {
        start: 'top 86%',
        once: true,
        onEnter: (batch) => {
          const matched = batch
            .map((el) => cardItems.find((p) => p.card === el))
            .filter(Boolean);
          revealCards(matched, 0);
        },
      });
    });

    ScrollTrigger.refresh();
  }

  if (document.documentElement.classList.contains('mb-is-loading')) {
    window.addEventListener('magicbox:loaded', initBestSellersMotion, { once: true });
    setTimeout(initBestSellersMotion, 4000);
  } else {
    initBestSellersMotion();
  }
})();


/* ==========================================================================
   SECTION 6: POPULAR CURATED MAGIC BOXES — Scroll Choreography (GSAP 3)
   ========================================================================== */

(function () {
  if (typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  // Resilient selector: matches by ID or section heading text
  const section =
    document.getElementById('featured-boxes') ||
    document.getElementById('curated-boxes') ||
    document.getElementById('popular-boxes') ||
    Array.from(document.querySelectorAll('section')).find((s) => {
      const h2 = s.querySelector('h2');
      return h2 && /curated|popular/i.test(h2.textContent);
    });

  if (!section) return;

  const heading = section.querySelector('h2');
  const eyebrow = heading ? heading.previousElementSibling : null;
  const subtext = heading ? heading.nextElementSibling : null;

  const grid = section.querySelector('.grid');
  const cards = grid ? Array.from(grid.children) : [];
  if (!cards.length) return;

  const headerCartBadge = document.getElementById('header-cart-count');

  /* ------------------------------------------------------------------------
     1. Structural Prep (Masked Headline & Dynamic Shutter Radius)
     ------------------------------------------------------------------------ */
  let headingInner = null;
  if (heading && !heading.querySelector('.mb-line-inner')) {
    heading.innerHTML = `<span class="mb-line-mask"><span class="mb-line-inner">${heading.innerHTML}</span></span>`;
    headingInner = heading.querySelector('.mb-line-inner');
  }

  function getCuratedCardParts(card) {
    const img = card.querySelector('img');
    const photoWrap = img ? img.parentElement : null;
    const bodyElements = Array.from(card.children).filter((el) => el !== photoWrap);
    const addBtn = card.querySelector('button');

    if (photoWrap && !photoWrap.classList.contains('mb-curated-photo')) {
      const radius = window.getComputedStyle(photoWrap).borderRadius || '1rem';
      photoWrap.classList.add('mb-curated-photo');
      photoWrap.style.setProperty('--mb-curated-radius', radius);
    }

    return { card, photoWrap, img, bodyElements, addBtn };
  }

  const cardItems = cards.map(getCuratedCardParts);

  /* ------------------------------------------------------------------------
     2. Tactile Add-to-Cart Feedback
     ------------------------------------------------------------------------ */
  cardItems.forEach(({ addBtn }) => {
    if (!addBtn) return;
    addBtn.addEventListener('click', () => {
      gsap.fromTo(
        addBtn,
        { scale: 0.96 },
        { scale: 1, duration: 0.22, ease: 'power2.out', clearProps: 'transform' }
      );

      if (headerCartBadge) {
        headerCartBadge.classList.remove('mb-cart-bump');
        void headerCartBadge.offsetWidth;
        headerCartBadge.classList.add('mb-cart-bump');
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. Prime Initial States
     ------------------------------------------------------------------------ */
  if (eyebrow) {
    eyebrow.classList.add('mb-wipe-x');
    gsap.set(eyebrow, { '--mb-wipe-right': '100%' });
  }
  if (headingInner) {
    gsap.set(headingInner, { yPercent: 118, rotate: 1.2 });
  }
  if (subtext) {
    gsap.set(subtext, { y: 12, opacity: 0 });
  }

  cardItems.forEach(({ card, photoWrap, img, bodyElements }) => {
    gsap.set(card, { y: 24, opacity: 0 });
    if (photoWrap) gsap.set(photoWrap, { '--mb-curated-clip': '100%' });
    if (img) gsap.set(img, { scale: 1.12 });
    if (bodyElements.length) gsap.set(bodyElements, { y: 10, opacity: 0 });
  });

  /* ------------------------------------------------------------------------
     4. Choreographed Card Reveal Wave
     ------------------------------------------------------------------------ */
  function revealCuratedCards(items, baseDelay = 0) {
    const tl = gsap.timeline();

    items.forEach(({ card, photoWrap, img, bodyElements }, idx) => {
      const at = baseDelay + idx * 0.085;

      // Card container settles into position
      tl.to(card, {
        y: 0,
        opacity: 1,
        duration: 0.54,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }, at);

      // Photo shutter opens with camera lens pull
      if (photoWrap) {
        tl.to(photoWrap, {
          '--mb-curated-clip': '0%',
          duration: 0.82,
          ease: 'expo.out',
          onComplete: () => {
            photoWrap.style.clipPath = 'none';
          },
        }, at + 0.04);
      }

      if (img) {
        tl.to(img, {
          scale: 1,
          duration: 0.95,
          ease: 'expo.out',
          clearProps: 'transform',
        }, at + 0.04);
      }

      // Tags, checklist bullets, and CTA bar cascade in
      if (bodyElements.length) {
        tl.to(bodyElements, {
          y: 0,
          opacity: 1,
          duration: 0.44,
          stagger: 0.035,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }, at + 0.18);
      }
    });

    return tl;
  }

  /* ------------------------------------------------------------------------
     5. ScrollTrigger Execution
     ------------------------------------------------------------------------ */
  let initialized = false;
  function initCuratedBoxesMotion() {
    if (initialized) return;
    initialized = true;

    // Header Timeline
    const headerTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 82%',
        once: true,
      },
      onComplete: () => {
        if (eyebrow) eyebrow.style.clipPath = 'none';
      },
    });

    if (eyebrow) {
      headerTl.to(eyebrow, {
        '--mb-wipe-right': '0%',
        duration: 0.5,
        ease: 'power3.out',
      }, 0);
    }

    if (headingInner) {
      headerTl.to(headingInner, {
        yPercent: 0,
        rotate: 0,
        duration: 0.72,
        ease: 'power4.out',
        clearProps: 'transform',
      }, 0.06);
    }

    if (subtext) {
      headerTl.to(subtext, {
        y: 0,
        opacity: 1,
        duration: 0.48,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      }, 0.16);
    }

    // Grid: Desktop single sweep vs Mobile/Tablet row batches
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      ScrollTrigger.create({
        trigger: grid,
        start: 'top 80%',
        once: true,
        onEnter: () => revealCuratedCards(cardItems, 0),
      });
    });

    mm.add('(max-width: 1023px)', () => {
      ScrollTrigger.batch(cards, {
        start: 'top 86%',
        once: true,
        onEnter: (batch) => {
          const matched = batch
            .map((el) => cardItems.find((p) => p.card === el))
            .filter(Boolean);
          revealCuratedCards(matched, 0);
        },
      });
    });

    ScrollTrigger.refresh();
  }

  if (document.documentElement.classList.contains('mb-is-loading')) {
    window.addEventListener('magicbox:loaded', initCuratedBoxesMotion, { once: true });
    setTimeout(initCuratedBoxesMotion, 4500);
  } else {
    initCuratedBoxesMotion();
  }
})();

/* ==========================================================================
   SECTION 7: INTERACTIVE "BUILD YOUR MAGIC BOX" BUILDER (GSAP 3)
   ========================================================================== */

(function () {
  if (typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  const section =
    document.getElementById('build-your-box') ||
    Array.from(document.querySelectorAll('section')).find((s) => {
      const h2 = s.querySelector('h2');
      return h2 && /build your/i.test(h2.textContent);
    });

  if (!section) return;

  const headerCartBadge = document.getElementById('header-cart-count');

  // 1. Locate Section Header Elements
  const heading = section.querySelector('h2');
  const eyebrow = heading ? heading.previousElementSibling : null;
  const subtext = heading ? heading.nextElementSibling : null;

  // 2. Locate Split Workbench Columns (Left Picker + Right Live Box Tray)
  const workbenchGrid = Array.from(section.querySelectorAll('.grid')).find((g) => {
    const cls = g.className || '';
    return g.children.length >= 2 && /lg:grid-cols-(12|2|5|3)/.test(cls);
  });

  const leftPanel = workbenchGrid ? workbenchGrid.children[0] : null;
  const rightPanel =
    (workbenchGrid && workbenchGrid.children[1]) ||
    section.querySelector('aside') ||
    null;

  // Find live summary card inside right panel (the tray box container)
  const trayCard = rightPanel
    ? rightPanel.querySelector(':scope > div') || rightPanel
    : null;

  // Locate interactive picker grid & live tray slot container resiliently
  const pickerGrid = leftPanel
    ? leftPanel.querySelector('[id*="items"], [id*="options"], [id*="snacks"], [id*="grid"]') ||
      Array.from(leftPanel.querySelectorAll('.grid')).sort(
        (a, b) => b.children.length - a.children.length
      )[0]
    : null;

  const slotContainer = rightPanel
    ? rightPanel.querySelector('[id*="slot"], [id*="tray"], [id*="selected"], [id*="preview-list"], [id*="box-items"]') ||
      rightPanel.querySelector('.grid') ||
      rightPanel.querySelector('.space-y-2, .space-y-2\\.5, .space-y-3')
    : null;

  const priceEl = rightPanel
    ? rightPanel.querySelector('[id*="total"], [id*="price"]') ||
      Array.from(rightPanel.querySelectorAll('span, p, div')).find(
        (el) =>
          el.children.length === 0 &&
          /₹\s*\d+/.test(el.textContent) &&
          /font-display|font-extrabold|text-2xl|text-3xl|tabular-nums/.test(el.className || '')
      )
    : null;

  const addBoxBtn = rightPanel
    ? rightPanel.querySelector('button[id*="add"], button[id*="cart"], button.bg-saffron-500') ||
      Array.from(rightPanel.querySelectorAll('button')).pop()
    : null;

  /* ------------------------------------------------------------------------
     1. Structural Prep (Masked Display Heading + Dynamic Tray Shutter Radius)
     ------------------------------------------------------------------------ */
  let headingInner = null;
  if (heading && !heading.querySelector('.mb-line-inner')) {
    heading.innerHTML = `<span class="mb-line-mask"><span class="mb-line-inner">${heading.innerHTML}</span></span>`;
    headingInner = heading.querySelector('.mb-line-inner');
  }

  if (trayCard) {
    const computedRadius = window.getComputedStyle(trayCard).borderRadius || '1.5rem';
    trayCard.classList.add('mb-builder-tray-shutter');
    trayCard.style.setProperty('--mb-tray-radius', computedRadius);
  }

  if (addBoxBtn) {
    addBoxBtn.classList.add('mb-seal-ready');
  }

  /* ------------------------------------------------------------------------
     2. Live Micro-Choreography: Physical Kraft Slot Pack-In
     ------------------------------------------------------------------------ */
  function getSlotSignatures(container) {
    return Array.from(container.children).map((child) => {
      const img = child.querySelector('img');
      return `${child.textContent.trim()}|${img ? img.getAttribute('src') : ''}`;
    });
  }

  let prevSlotSigs = slotContainer ? getSlotSignatures(slotContainer) : [];
  let prevFilledCount = 0;

  function triggerSealSheen() {
    if (!addBoxBtn || addBoxBtn.disabled) return;
    addBoxBtn.classList.remove('mb-run-sheen');
    void addBoxBtn.offsetWidth;
    addBoxBtn.classList.add('mb-run-sheen');
  }

  if (slotContainer) {
    const slotObserver = new MutationObserver(() => {
      const children = Array.from(slotContainer.children);
      const nextSigs = getSlotSignatures(slotContainer);

      children.forEach((slot, idx) => {
        const prevSig = prevSlotSigs[idx];
        const nextSig = nextSigs[idx];

        // Animate only newly added or newly populated slots (ignore untouched slots)
        if (nextSig && nextSig !== prevSig && !/empty|slot\s*\d+|pick|select/i.test(nextSig)) {
          gsap.fromTo(
            slot,
            { y: -8, scale: 0.95, opacity: 0.35 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.34,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              overwrite: 'auto',
            }
          );
        }
      });

      // Detect when the final slot gets filled to run the one-shot "Box Sealed" sheen
      const filledNow = children.filter(
        (el) => el.querySelector('img, button') || !/empty|slot\s*\d+|pick/i.test(el.textContent)
      ).length;

      if (children.length > 0 && filledNow === children.length && filledNow > prevFilledCount) {
        triggerSealSheen();
      }

      prevFilledCount = filledNow;
      prevSlotSigs = nextSigs;
    });

    slotObserver.observe(slotContainer, {
      childList: true,
      subtree: true,
      characterData: true,
    });
  }

  /* ------------------------------------------------------------------------
     3. Live Micro-Choreography: Rolling Tabular Price Counter
     ------------------------------------------------------------------------ */
  if (priceEl) {
    const parsePrice = (txt) => {
      const m = (txt || '').replace(/,/g, '').match(/\d+/);
      return m ? parseInt(m[0], 10) : null;
    };

    let displayedVal = parsePrice(priceEl.textContent) ?? 0;
    let targetVal = displayedVal;
    let lastWrittenText = priceEl.textContent;
    let priceTween = null;

    const priceObserver = new MutationObserver(() => {
      const raw = priceEl.textContent || '';
      if (raw === lastWrittenText) return;

      const nextVal = parsePrice(raw);
      if (nextVal === null || nextVal === targetVal) return;

      const prefix = raw.slice(0, raw.search(/\d/));
      const suffix = raw.replace(/^.*?\d[\d,]*/, '');
      const proxy = { val: displayedVal };
      targetVal = nextVal;

      if (priceTween) priceTween.kill();
      priceTween = gsap.to(proxy, {
        val: nextVal,
        duration: 0.32,
        ease: 'power2.out',
        onUpdate: () => {
          displayedVal = Math.round(proxy.val);
          const formatted = `${prefix}${displayedVal.toLocaleString('en-IN')}${suffix}`;
          lastWrittenText = formatted;
          priceEl.textContent = formatted;
        },
        onComplete: () => {
          displayedVal = nextVal;
          lastWrittenText = raw;
          priceEl.textContent = raw;
        },
      });
    });

    priceObserver.observe(priceEl, {
      childList: true,
      characterData: true,
      subtree: true,
    });
  }

  /* ------------------------------------------------------------------------
     4. Picker Category / Size Switch Re-Cascade + Tactile Button Press
     ------------------------------------------------------------------------ */
  if (pickerGrid) {
    let pickerDebounce = null;
    const pickerObserver = new MutationObserver(() => {
      // Only cascade when the grid's card list itself is replaced (e.g., category/size tab change)
      clearTimeout(pickerDebounce);
      pickerDebounce = setTimeout(() => {
        const items = Array.from(pickerGrid.children);
        if (!items.length) return;
        gsap.fromTo(
          items,
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.34,
            stagger: 0.025,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            overwrite: 'auto',
          }
        );
      }, 16);
    });

    pickerObserver.observe(pickerGrid, { childList: true });
  }

  // Stationary tactile compress on builder buttons + cart badge bump on final CTA
  section.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn || btn.disabled) return;

    gsap.fromTo(
      btn,
      { scale: 0.97 },
      { scale: 1, duration: 0.2, ease: 'power2.out', clearProps: 'transform' }
    );

    if (addBoxBtn && (btn === addBoxBtn || addBoxBtn.contains(btn)) && headerCartBadge) {
      headerCartBadge.classList.remove('mb-cart-bump');
      void headerCartBadge.offsetWidth;
      headerCartBadge.classList.add('mb-cart-bump');
    }
  });

  /* ------------------------------------------------------------------------
     5. Prime Scroll Entrance States
     ------------------------------------------------------------------------ */
  if (eyebrow) {
    eyebrow.classList.add('mb-wipe-x');
    gsap.set(eyebrow, { '--mb-wipe-right': '100%' });
  }
  if (headingInner) {
    gsap.set(headingInner, { yPercent: 118, rotate: 1.2 });
  }
  if (subtext) {
    gsap.set(subtext, { y: 12, opacity: 0 });
  }

  const leftBlocks = leftPanel ? Array.from(leftPanel.children) : [];
  if (leftBlocks.length) {
    gsap.set(leftBlocks, { y: 18, opacity: 0 });
  }

  if (trayCard) {
    gsap.set(trayCard, { '--mb-tray-clip': '100%' });
  }

  /* ------------------------------------------------------------------------
     6. ScrollTrigger Workbench Entrance Choreography
     ------------------------------------------------------------------------ */
  let initialized = false;
  function initBuilderMotion() {
    if (initialized) return;
    initialized = true;

    // Header Timeline
    const headerTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 82%',
        once: true,
      },
      onComplete: () => {
        if (eyebrow) eyebrow.style.clipPath = 'none';
      },
    });

    if (eyebrow) {
      headerTl.to(eyebrow, {
        '--mb-wipe-right': '0%',
        duration: 0.5,
        ease: 'power3.out',
      }, 0);
    }

    if (headingInner) {
      headerTl.to(headingInner, {
        yPercent: 0,
        rotate: 0,
        duration: 0.72,
        ease: 'power4.out',
        clearProps: 'transform',
      }, 0.06);
    }

    if (subtext) {
      headerTl.to(subtext, {
        y: 0,
        opacity: 1,
        duration: 0.48,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      }, 0.16);
    }

    // Workbench Split Reveal (Picker blocks + Live Kraft Tray Shutter)
    if (workbenchGrid) {
      const benchTl = gsap.timeline({
        scrollTrigger: {
          trigger: workbenchGrid,
          start: 'top 80%',
          once: true,
        },
      });

      if (leftBlocks.length) {
        benchTl.to(leftBlocks, {
          y: 0,
          opacity: 1,
          duration: 0.56,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }, 0);
      }

      if (trayCard) {
        benchTl.to(trayCard, {
          '--mb-tray-clip': '0%',
          duration: 0.86,
          ease: 'expo.out',
          onComplete: () => {
            trayCard.style.clipPath = 'none';
          },
        }, 0.12);
      }

      // Cascade initial snack tiles right as the left panel settles
      if (pickerGrid && pickerGrid.children.length) {
        benchTl.fromTo(
          pickerGrid.children,
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.44,
            stagger: 0.03,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          0.18
        );
      }
    }

    ScrollTrigger.refresh();
  }

  if (document.documentElement.classList.contains('mb-is-loading')) {
    window.addEventListener('magicbox:loaded', initBuilderMotion, { once: true });
    setTimeout(initBuilderMotion, 4500);
  } else {
    initBuilderMotion();
  }
})();