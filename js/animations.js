/* --- GLOBAL GSAP ANIMATIONS --- */

document.addEventListener('DOMContentLoaded', () => {
  // Registers ScrollTrigger with GSAP
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    initTextReveals();
    initImageReveals();
    initStaggerCards();
    initNumberCounters();
    initTelemetryAnimations();
  } else {
    // Fallback if GSAP is not loaded
    const counters = document.querySelectorAll('.counter-val');
    counters.forEach(c => {
      c.textContent = c.getAttribute('data-target');
    });
    
    const revealWrappers = document.querySelectorAll('.img-reveal-wrapper');
    revealWrappers.forEach(w => w.classList.add('active'));
    
    // Telemetry fallback widths
    document.querySelectorAll('.telemetry-progress-fill').forEach(fill => {
      const pct = fill.id === 'fill-symmetry' ? '92%' : '86%';
      fill.style.width = pct;
    });
    document.querySelectorAll('.telemetry-progress-pct').forEach(lbl => {
      lbl.textContent = lbl.getAttribute('data-target-pct');
    });
  }
  
  // Initialize schedule tabs regardless of GSAP (uses simple classes + GSAP if available)
  initScheduleTabs();
});

/* --- TEXT REVEALS --- */
function initTextReveals() {
  const textReveals = document.querySelectorAll('.text-reveal-anim');
  textReveals.forEach(text => {
    gsap.fromTo(text, 
      { y: 50, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 1, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: text,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  });
}

/* --- IMAGE REVEAL WITH OVERLAY SLIDE --- */
function initImageReveals() {
  const revealWrappers = document.querySelectorAll('.img-reveal-wrapper');
  
  revealWrappers.forEach(wrapper => {
    const overlay = wrapper.querySelector('.img-reveal-overlay');
    const image = wrapper.querySelector('img');
    
    if (overlay && image) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      });
      
      tl.to(overlay, {
        scaleX: 0,
        transformOrigin: 'right',
        duration: 0.8,
        ease: 'power3.inOut'
      })
      .to(image, {
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: 'power3.out',
        delay: -0.6
      }, '-=0.4');
    }
  });
}

/* --- STAGGER GRID CARDS --- */
function initStaggerCards() {
  const staggerTargets = ['.stagger-grid', '.team-cards-row', '.match-score-row'];
  
  staggerTargets.forEach(targetSelector => {
    const parent = document.querySelector(targetSelector);
    if (parent) {
      const children = parent.children;
      if (children.length > 0) {
        gsap.from(children, {
          y: 40,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: parent,
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        });
      }
    }
  });
}

/* --- NUMBER COUNTERS --- */
function initNumberCounters() {
  const counters = document.querySelectorAll('.counter-val');
  
  counters.forEach(counter => {
    const target = parseFloat(counter.getAttribute('data-target')) || 0;
    const hasPlus = counter.getAttribute('data-plus') === 'true';
    
    const obj = { value: 0 };
    
    gsap.to(obj, {
      value: target,
      duration: 2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: counter,
        start: 'top 90%',
        toggleActions: 'play none none none'
      },
      onUpdate: () => {
        counter.textContent = Math.floor(obj.value) + (hasPlus ? '+' : '');
      }
    });
  });
}

/* --- TELEMETRY WIDGET ANIMATIONS --- */
function initTelemetryAnimations() {
  // SVG ECG Wave Drawing
  const heartPath = document.getElementById('telemetry-heart-path');
  if (heartPath) {
    const pathLength = heartPath.getTotalLength();
    gsap.set(heartPath, { strokeDasharray: pathLength, strokeDashoffset: pathLength });

    gsap.to(heartPath, {
      strokeDashoffset: 0,
      duration: 2.5,
      ease: 'power1.inOut',
      scrollTrigger: {
        trigger: heartPath,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  }

  // Live heart rate numeric beats
  const hrVal = document.getElementById('telemetry-hr-val');
  if (hrVal) {
    setInterval(() => {
      const base = 74;
      const deviation = Math.floor(Math.random() * 8) - 4; // -4 to +3
      hrVal.textContent = base + deviation;
    }, 1000);
  }

  // Progress Bar symmetry/acceleration triggers
  const progressBars = document.querySelectorAll('.telemetry-progress-fill');
  progressBars.forEach(fill => {
    const parent = fill.closest('.telemetry-progress-item');
    const label = parent.querySelector('.telemetry-progress-pct');
    const targetPct = label.getAttribute('data-target-pct');
    const targetVal = parseInt(targetPct);

    gsap.to(fill, {
      width: targetPct,
      duration: 1.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: fill,
        start: 'top 90%',
        toggleActions: 'play none none none'
      }
    });

    const obj = { value: 0 };
    gsap.to(obj, {
      value: targetVal,
      duration: 1.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: fill,
        start: 'top 90%',
        toggleActions: 'play none none none'
      },
      onUpdate: () => {
        label.textContent = Math.round(obj.value) + '%';
      }
    });
  });
}

/* --- INTERACTIVE WEEKLY SCHEDULE TABS --- */
function initScheduleTabs() {
  const tabs = document.querySelectorAll('.schedule-tab-btn');
  const panes = document.querySelectorAll('.schedule-pane');

  if (tabs.length === 0) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Deactivate all tabs
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const day = tab.getAttribute('data-day');
      const targetPane = document.getElementById(`pane-${day}`);

      // Deactivate all panes
      panes.forEach(p => {
        p.classList.remove('active');
        p.style.opacity = '0';
      });

      if (targetPane) {
        targetPane.classList.add('active');
        
        // Stagger fade-in using GSAP if loaded
        if (window.gsap) {
          gsap.fromTo(targetPane.querySelectorAll('.schedule-row'),
            { opacity: 0, y: 15 },
            { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out' }
          );
        } else {
          targetPane.style.opacity = '1';
        }
      }
    });
  });
}

