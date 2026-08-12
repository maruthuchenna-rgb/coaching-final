/* ========================================
   STACKLY SPORTS - MAIN JAVASCRIPT
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ---- PRELOADER ----
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => { preloader.style.display = 'none'; }, 500);
      }, 600);
    });
  }

  // ---- HERO IMAGE SLIDER ----
  const bgSlides = document.querySelectorAll('.hero-slide-bg');
  const athleteSlides = document.querySelectorAll('.hero-athlete-img');
  
  if (bgSlides.length > 0 && athleteSlides.length > 0) {
    let currentSlide = 0;
    const slideCount = bgSlides.length;
    
    // Play the first video initially if it's a video
    if (athleteSlides[0].tagName === 'VIDEO') {
      athleteSlides[0].play().catch(e => console.log('Auto-play blocked:', e));
    }
    
    setInterval(() => {
      // Pause current video
      if (athleteSlides[currentSlide].tagName === 'VIDEO') {
        athleteSlides[currentSlide].pause();
        athleteSlides[currentSlide].currentTime = 0;
      }
      
      bgSlides[currentSlide].classList.remove('active');
      athleteSlides[currentSlide].classList.remove('active');
      
      currentSlide = (currentSlide + 1) % slideCount;
      
      bgSlides[currentSlide].classList.add('active');
      athleteSlides[currentSlide].classList.add('active');
      
      // Play new active video
      if (athleteSlides[currentSlide].tagName === 'VIDEO') {
        athleteSlides[currentSlide].play().catch(e => console.log('Playback error:', e));
      }
    }, 5000);
  }

  // ---- STICKY HEADER ON SCROLL ----
  const header = document.querySelector('.stackly-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---- MOBILE MENU TOGGLE ----
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileOverlay = document.getElementById('mobile-menu-overlay');
  const closeBtn = document.getElementById('mobile-menu-close');

  const openMenu = () => {
    mobileOverlay?.classList.add('open');
    hamburgerBtn?.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  const closeMenu = () => {
    mobileOverlay?.classList.remove('open');
    hamburgerBtn?.classList.remove('open');
    document.body.style.overflow = '';
  };

  hamburgerBtn?.addEventListener('click', () => {
    mobileOverlay?.classList.contains('open') ? closeMenu() : openMenu();
  });
  closeBtn?.addEventListener('click', closeMenu);

  // Close mobile menu when clicking a link
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // ---- AOS (Animate On Scroll) - Pure CSS Intersection Observer ----
  const aosElements = document.querySelectorAll('[data-aos]');
  if (aosElements.length > 0) {
    const aosObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.aosDelay || 0;
          setTimeout(() => {
            entry.target.classList.add('aos-animate');
          }, parseInt(delay));
          aosObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    aosElements.forEach(el => aosObserver.observe(el));
  }

  // ---- ANIMATED NUMBER COUNTERS ----
  const animateCounter = (el, target, duration = 1800) => {
    let start = 0;
    const startTime = performance.now();
    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(ease * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  };

  const counterElements = document.querySelectorAll('[data-count]');
  if (counterElements.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          animateCounter(el, parseInt(el.dataset.count));
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counterElements.forEach(el => counterObserver.observe(el));
  }

  // ---- IMAGE REVEAL ANIMATION ----
  const revealWrappers = document.querySelectorAll('.img-reveal-wrapper');
  if (revealWrappers.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    revealWrappers.forEach(el => revealObserver.observe(el));
  }

  // ---- PAGE TRANSITION ON LINK CLICK ----
  const wipe = document.getElementById('transition-wipe');
  if (wipe) {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const excludedPages = ['login.html', 'signup.html', 'admin-dashboard.html', 'coach-dashboard.html'];
    const isCurrentPageExcluded = excludedPages.some(page => currentPage.includes(page));

    if (!isCurrentPageExcluded) {
      document.querySelectorAll('a[href]').forEach(link => {
        const href = link.getAttribute('href');
        // Only animate internal page links
        if (
          href &&
          !href.startsWith('#') &&
          !href.startsWith('http') &&
          !href.startsWith('mailto') &&
          !href.startsWith('tel') &&
          href.endsWith('.html')
        ) {
          const isTargetExcluded = excludedPages.some(page => href.includes(page));
          if (!isTargetExcluded) {
            link.addEventListener('click', (e) => {
              e.preventDefault();
              wipe.style.transition = 'transform 0.45s cubic-bezier(0.7, 0, 0.3, 1)';
              wipe.style.transform = 'scaleY(1)';
              wipe.style.transformOrigin = 'top';
              setTimeout(() => { window.location.href = href; }, 430);
            });
          }
        }
      });

      // On new page load, animate wipe out
      window.addEventListener('pageshow', () => {
        if (wipe.style.transform === 'scaleY(1)') {
          wipe.style.transition = 'none';
          wipe.style.transformOrigin = 'bottom';
          wipe.style.transform = 'scaleY(1)';
          setTimeout(() => {
            wipe.style.transition = 'transform 0.5s cubic-bezier(0.7, 0, 0.3, 1)';
            wipe.style.transform = 'scaleY(0)';
          }, 50);
        }
      });
    } else {
      wipe.style.display = 'none';
    }
  }

  // ---- FORM VALIDATION (contact.html) ----
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-check me-2"></i>Message Sent!';
      btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
      btn.disabled = true;
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
        btn.disabled = false;
        contactForm.reset();
      }, 3000);
    });
  }

  // ---- ACTIVE NAV LINK HIGHLIGHTING ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });

  // ---- PARALLAX EFFECT (subtle hero) ----
  const heroBg = document.querySelector('.hero-bg-image img');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      heroBg.style.transform = `translateY(${scrolled * 0.25}px)`;
    }, { passive: true });
  }

  // ---- GSAP ScrollTrigger Enhancements (if available) ----
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Stagger sport cards
    gsap.utils.toArray('.sport-card').forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: { trigger: card, start: 'top 85%', once: true },
        opacity: 0,
        y: 50,
        duration: 0.7,
        delay: i * 0.1,
        ease: 'power3.out'
      });
    });

    // Stagger coach cards
    gsap.utils.toArray('.coach-card').forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: { trigger: card, start: 'top 85%', once: true },
        opacity: 0,
        y: 40,
        duration: 0.65,
        delay: i * 0.15,
        ease: 'power2.out'
      });
    });

    // Section titles parallax
    gsap.utils.toArray('.section-title').forEach(title => {
      gsap.from(title, {
        scrollTrigger: { trigger: title, start: 'top 90%', once: true },
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out'
      });
    });
  }

  // ---- SPORT FILTER (our-sports.html) ----
  const filterBtns = document.querySelectorAll('.filter-btn');
  const sportCards = document.querySelectorAll('.filterable-card');
  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;

        sportCards.forEach(card => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = '';
            card.style.opacity = '0';
            card.style.transform = 'translateY(10px)';
            requestAnimationFrame(() => {
              card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            });
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // ---- PHONE NUMBER NUMBERS-ONLY VALIDATION ----
  document.querySelectorAll('input[type="tel"], #phone, #contact-phone').forEach(phoneInput => {
    phoneInput.addEventListener('input', function() {
      this.value = this.value.replace(/[^0-9]/g, '');
    });
  });

  // ---- NAME LETTERS-ONLY VALIDATION ----
  document.querySelectorAll('#name, #contact-name').forEach(nameInput => {
    nameInput.addEventListener('input', function() {
      this.value = this.value.replace(/[^a-zA-Z\s]/g, '');
    });
  });

  // ---- CUSTOM INLINE REQUIRED FORM VALIDATION ----
  const customValidateForms = document.querySelectorAll('form');
  customValidateForms.forEach(form => {
    // We attach an event listener on the form submit event
    form.addEventListener('submit', function(e) {
      let isFormValid = true;
      const requiredInputs = form.querySelectorAll('[required]');
      
      requiredInputs.forEach(input => {
        // Clear previous error messages for this input
        const parent = input.parentNode;
        const existingError = parent.querySelector('.inline-error-msg');
        if (existingError) {
          existingError.remove();
        }
        input.classList.remove('is-invalid');
        
        // Check if value is empty
        if (!input.value.trim()) {
          isFormValid = false;
          input.classList.add('is-invalid');
          
          const errorSpan = document.createElement('span');
          errorSpan.className = 'inline-error-msg';
          errorSpan.textContent = 'This field is required';
          parent.appendChild(errorSpan);
        }
      });
      
      if (!isFormValid) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    });

    // Clear validation styling when user starts typing/editing
    form.querySelectorAll('input, textarea, select').forEach(input => {
      input.addEventListener('input', function() {
        if (this.value.trim()) {
          this.classList.remove('is-invalid');
          const error = this.parentNode.querySelector('.inline-error-msg');
          if (error) {
            error.remove();
          }
        }
      });
      
      input.addEventListener('change', function() {
        if (this.value.trim()) {
          this.classList.remove('is-invalid');
          const error = this.parentNode.querySelector('.inline-error-msg');
          if (error) {
            error.remove();
          }
        }
      });
    });
  });

  // ---- NEWSLETTER SUBMIT ----
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletter-email');
      if (emailInput && emailInput.value.trim()) {
        const btn = newsletterForm.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.innerHTML = '<i class="fas fa-check me-2"></i>Subscribed!';
        btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
        btn.disabled = true;
        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = '';
          btn.disabled = false;
          newsletterForm.reset();
        }, 3000);
      }
    });
  }

  // ---- TEAM MEMBER CARD CLICK ROUTING ----
  document.querySelectorAll('.team-member-card').forEach(card => {
    card.addEventListener('click', (e) => {
      const href = card.getAttribute('href');
      if (href) {
        window.location.href = href;
      }
    });
  });

});
