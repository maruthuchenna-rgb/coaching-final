/* --- HOME HERO 3D SCROLL & INTERACTION ANIMATIONS --- */

document.addEventListener('DOMContentLoaded', () => {
  if (window.gsap && window.ScrollTrigger) {
    initHomeHero3DScroll();
    initHeroMouseTilt();
    initMatchHorizontalScroll();
  }
});

/* --- 3D SCROLL ANIMATION --- */
function initHomeHero3DScroll() {
  const heroSection = document.querySelector('.home-hero-section');
  if (!heroSection) return;

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: heroSection,
      start: 'top top',
      end: 'bottom top',
      scrub: 1, // Smooth scrub
      pin: true, // Pin hero while scrubbing
      pinSpacing: true
    }
  });

  // 1. Text fades and scales out subtly
  timeline.to('.hero-title-main', {
    scale: 0.95,
    opacity: 0,
    y: -80,
    duration: 1
  }, 0);

  // 2. Subtitle and buttons fade out faster
  timeline.to('.hero-text-sub, .home-hero-actions', {
    opacity: 0,
    y: -40,
    duration: 0.6
  }, 0);

  // 3. 3D Card Overlaps & Movements (Move forward/backward, scale and separate)
  // Left card (Athlete 02 - defending) moves left and backward
  timeline.to('.hero-card-left', {
    x: -120,
    z: -300,
    rotateY: -35,
    rotateX: 10,
    opacity: 0.3,
    duration: 1.2
  }, 0);

  // Right card (Athlete 03 - serving) moves right and backward
  timeline.to('.hero-card-right', {
    x: 120,
    z: -300,
    rotateY: 35,
    rotateX: 10,
    opacity: 0.3,
    duration: 1.2
  }, 0);

  // Center card (Athlete 01 - spiking) moves forward and downward
  timeline.to('.hero-card-center', {
    scale: 1.15,
    y: 80,
    z: 200,
    rotateX: -15,
    duration: 1.2
  }, 0);

  // 4. Volleyball spins and flies in a curved path
  timeline.to('.hero-volleyball-img', {
    rotation: 540,
    x: 180,
    y: -100,
    z: 300,
    scale: 1.3,
    duration: 1.2,
    ease: 'power1.out'
  }, 0);

  // 5. Abstract curves scale and rotate at different speeds (Parallax)
  timeline.to('.hero-bg-curve-1', {
    scale: 1.3,
    rotation: 15,
    opacity: 0.1,
    duration: 1.2
  }, 0);

  timeline.to('.hero-bg-curve-2', {
    scale: 1.4,
    rotation: -25,
    opacity: 0.05,
    duration: 1.2
  }, 0);

  // 6. Section transition overlap element fade
  timeline.to('.hero-fade-layer', {
    opacity: 1,
    duration: 0.8
  }, 0.4);
}

/* --- MOUSE INTERACTIVE TILT EFFECT --- */
function initHeroMouseTilt() {
  const container = document.querySelector('.home-hero-section');
  if (!container) return;

  const elementsToTilt = [
    { selector: '.hero-card-center', factorX: 20, factorY: 20 },
    { selector: '.hero-card-left', factorX: 10, factorY: 15 },
    { selector: '.hero-card-right', factorX: 15, factorY: 10 },
    { selector: '.hero-volleyball-img', factorX: 30, factorY: 30 }
  ];

  container.addEventListener('mousemove', (e) => {
    // Get mouse position relative to center of screen
    const width = window.innerWidth;
    const height = window.innerHeight;
    const mouseX = e.clientX - width / 2;
    const mouseY = e.clientY - height / 2;

    // Calculate rotation angles
    const percentX = mouseX / (width / 2);
    const percentY = mouseY / (height / 2);

    elementsToTilt.forEach(el => {
      const target = document.querySelector(el.selector);
      if (target) {
        gsap.to(target, {
          rotateY: percentX * el.factorX,
          rotateX: -percentY * el.factorY,
          x: percentX * (el.factorX * 0.8),
          y: percentY * (el.factorY * 0.8),
          duration: 0.8,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      }
    });
  });

  // Reset transforms on mouse leave
  container.addEventListener('mouseleave', () => {
    elementsToTilt.forEach(el => {
      const target = document.querySelector(el.selector);
      if (target) {
        gsap.to(target, {
          rotateY: 0,
          rotateX: 0,
          x: 0,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          overwrite: 'auto'
        });
      }
    });
  });
}

/* --- HORIZONTAL MATCH SCROLL (Touch friendly scroll on mobile) --- */
function initMatchHorizontalScroll() {
  const matchRow = document.querySelector('.match-score-row');
  if (matchRow) {
    // Simple grab-to-scroll simulation for desktop if wanted, or just standard momentum
    let isDown = false;
    let startX;
    let scrollLeft;

    matchRow.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - matchRow.offsetLeft;
      scrollLeft = matchRow.scrollLeft;
    });
    
    matchRow.addEventListener('mouseleave', () => {
      isDown = false;
    });
    
    matchRow.addEventListener('mouseup', () => {
      isDown = false;
    });
    
    matchRow.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - matchRow.offsetLeft;
      const walk = (x - startX) * 2; // scroll-fast
      matchRow.scrollLeft = scrollLeft - walk;
    });
  }
}
