/* ==========================================================================
   MAGIC BOX — Editorial Hero Entrance & Scroll Depth (GSAP 3, No Magnetic CTA)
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

    const leftCol = hero.querySelector('.lg\\:col-span-5');
    const leftItems = leftCol ? Array.from(leftCol.children) : [];
    const mediaFrame = hero.querySelector('.lg\\:col-span-7 > div');
    const heroImg = mediaFrame ? mediaFrame.querySelector('img') : null;

    const trustStrip = document.querySelector('section[aria-label="Key Service Highlights"]');
    const trustItems = trustStrip ? Array.from(trustStrip.querySelectorAll('li')) : [];

    /* ------------------------------------------------------------------------
       1. Prime Hero Elements Before Curtain Clears
       ------------------------------------------------------------------------ */
    if (header) gsap.set(header, { y: -12, opacity: 0 });

    leftItems.forEach((el) => el.classList.add('mb-hero-col-item'));
    if (leftItems.length) {
        gsap.set(leftItems, { y: 20, opacity: 0 });
    }

    if (mediaFrame) {
        mediaFrame.classList.add('mb-hero-frame');
        gsap.set(mediaFrame, { y: 26, opacity: 0 });
    }
    if (heroImg) {
        gsap.set(heroImg, { scale: 1.07, yPercent: -2.5 });
    }
    if (trustItems.length) {
        gsap.set(trustItems, { y: 12, opacity: 0 });
    }

    /* ------------------------------------------------------------------------
       2. Editorial Hero Entrance Choreography
       ------------------------------------------------------------------------ */
    let heroPlayed = false;
    function playHeroEntrance() {
        if (heroPlayed) return;
        heroPlayed = true;

        const tl = gsap.timeline({
            defaults: { ease: 'power3.out' },
            onComplete: initScrollInteractions,
        });

        if (header) {
            tl.to(header, {
                y: 0,
                opacity: 1,
                duration: 0.5,
                clearProps: 'transform,opacity',
            }, 0);
        }

        if (leftItems.length) {
            tl.to(leftItems, {
                y: 0,
                opacity: 1,
                duration: 0.68,
                stagger: 0.08,
                clearProps: 'transform,opacity',
            }, 0.06);
        }

        if (mediaFrame) {
            tl.to(mediaFrame, {
                y: 0,
                opacity: 1,
                duration: 0.85,
                ease: 'expo.out',
                clearProps: 'transform,opacity',
            }, 0.12);
        }

        if (heroImg) {
            tl.to(heroImg, {
                scale: 1.04,
                duration: 1.05,
                ease: 'power2.out',
            }, 0.12);
        }

        if (trustItems.length) {
            tl.to(trustItems, {
                y: 0,
                opacity: 1,
                duration: 0.48,
                stagger: 0.05,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
            }, 0.42);
        }
    }

    /* ------------------------------------------------------------------------
       3. Subtle Scroll Parallax & Sticky Header Shadow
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
                        yPercent: 2.5,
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
       4. Coordinate With preloader.js
       ------------------------------------------------------------------------ */
    if (document.documentElement.classList.contains('mb-is-loading')) {
        window.addEventListener('magicbox:reveal', playHeroEntrance, { once: true });
        window.addEventListener('magicbox:loaded', playHeroEntrance, { once: true });
    } else {
        playHeroEntrance();
    }
})();