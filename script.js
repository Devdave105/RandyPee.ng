/* =============================================
   RANDY PEE — KING OF CLASSY EVENTS
   main.js — Full External JavaScript
   ============================================= */

   (function () {
    'use strict';
  
    /* ========== GSAP SETUP ========== */
    gsap.registerPlugin(ScrollTrigger, TextPlugin);
  
    /* ========== PAGE INIT ========== */
    function initPage() {
      initNavbar();
      initHamburger();
      initBackToTop();
      initScrollReveal();
      initHeroCounters();
      initGSAPAnimations();
      initBookingForm();
      initSmoothLinks();
      initTicker();
    }
  
    initPage();
  
    /* ========== NAVBAR ========== */
    function initNavbar() {
      const navbar = document.getElementById('navbar');
      if (!navbar) return;
  
      function onScroll() {
        if (window.scrollY > 60) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      }
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
  
    /* ========== HAMBURGER MENU ========== */
    function initHamburger() {
      const hamburger = document.getElementById('hamburger');
      const mobileMenu = document.getElementById('mobileMenu');
      const mobileClose = document.getElementById('mobileClose');
      const mobileLinks = document.querySelectorAll('.mobile-link');
  
      if (!hamburger || !mobileMenu) return;
  
      function openMenu() {
        mobileMenu.classList.add('open');
        hamburger.classList.add('open');
        document.body.classList.add('no-scroll');
      }
  
      function closeMenu() {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        document.body.classList.remove('no-scroll');
      }
  
      hamburger.addEventListener('click', openMenu);
      if (mobileClose) mobileClose.addEventListener('click', closeMenu);
      mobileLinks.forEach(function (link) {
        link.addEventListener('click', closeMenu);
      });
    }
  
    /* ========== BACK TO TOP ========== */
    function initBackToTop() {
      const btn = document.getElementById('backToTop');
      if (!btn) return;
  
      window.addEventListener('scroll', function () {
        if (window.scrollY > 400) {
          btn.classList.add('visible');
        } else {
          btn.classList.remove('visible');
        }
      }, { passive: true });
  
      btn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  
    /* ========== SCROLL REVEAL ========== */
    function initScrollReveal() {
      // Add reveal class to major section elements
      const sections = document.querySelectorAll('.section');
      sections.forEach(function (section) {
        const headings = section.querySelectorAll('.section-label, .section-title, .section-desc');
        headings.forEach(function (el, i) {
          el.classList.add('reveal');
          el.style.transitionDelay = (i * 0.12) + 's';
        });
  
        const cards = section.querySelectorAll('.service-card, .review-card, .contact-card, .loc-card, .port-item');
        cards.forEach(function (el, i) {
          el.classList.add('reveal');
          el.style.transitionDelay = (i * 0.08) + 's';
        });
      });
  
      // About grid items
      const aboutLeft = document.querySelector('.about-media');
      const aboutRight = document.querySelector('.about-content');
      if (aboutLeft) aboutLeft.classList.add('reveal-left');
      if (aboutRight) aboutRight.classList.add('reveal-right');
  
      // Booking grid
      const bookingInfo = document.querySelector('.booking-info');
      const bookingForm = document.querySelector('.booking-form-wrap');
      if (bookingInfo) bookingInfo.classList.add('reveal-left');
      if (bookingForm) bookingForm.classList.add('reveal-right');
  
      // Intersection Observer
      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  
      document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(function (el) {
        observer.observe(el);
      });
    }
  
    /* ========== HERO COUNTERS ========== */
    function initHeroCounters() {
      const counters = document.querySelectorAll('.stat-num');
      if (!counters.length) return;
  
      const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-count'), 10);
            const duration = 1800;
            const step = target / (duration / 16);
            let current = 0;
  
            const timer = setInterval(function () {
              current += step;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              el.textContent = Math.floor(current);
            }, 16);
  
            observer.unobserve(el);
          }
        });
      }, { threshold: 0.5 });
  
      counters.forEach(function (counter) {
        observer.observe(counter);
      });
    }
  
    /* ========== GSAP SCROLL ANIMATIONS ========== */
    function initGSAPAnimations() {
      // Service cards stagger
      gsap.utils.toArray('.service-card').forEach(function (card, i) {
        gsap.fromTo(card,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8,
            delay: i * 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          }
        );
      });
  
      // Portfolio items
      gsap.utils.toArray('.port-item').forEach(function (item, i) {
        gsap.fromTo(item,
          { scale: 0.95, opacity: 0 },
          {
            scale: 1, opacity: 1, duration: 0.7,
            delay: i * 0.07,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 88%',
              toggleActions: 'play none none none'
            }
          }
        );
      });
  
      // Section titles text reveal
      gsap.utils.toArray('.section-title').forEach(function (title) {
        gsap.fromTo(title,
          { y: 30, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: title,
              start: 'top 88%',
              toggleActions: 'play none none none'
            }
          }
        );
      });
  
      // Location cards
      gsap.utils.toArray('.loc-card').forEach(function (card, i) {
        gsap.fromTo(card,
          { y: 20, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.6,
            delay: i * 0.05,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.locations-grid',
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          }
        );
      });
  
      // Review cards
      gsap.utils.toArray('.review-card').forEach(function (card, i) {
        gsap.fromTo(card,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.75,
            delay: i * 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              toggleActions: 'play none none none'
            }
          }
        );
      });
  
      // About image parallax
      const aboutImg = document.querySelector('.about-img');
      if (aboutImg) {
        gsap.to(aboutImg, {
          y: -40,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          }
        });
      }
  
      // Hero image subtle parallax
      const heroImg = document.querySelector('.hero-img');
      if (heroImg) {
        gsap.to(heroImg, {
          y: 80,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
          }
        });
      }
  
      // Floating about card animation
      const floatCard = document.querySelector('.about-float-card');
      if (floatCard) {
        gsap.to(floatCard, {
          y: -12,
          duration: 2.5,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1
        });
      }
  
      // Contact cards
      gsap.utils.toArray('.contact-card').forEach(function (card, i) {
        gsap.fromTo(card,
          { y: 30, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.7,
            delay: i * 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.contact-grid',
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          }
        );
      });
  
      // Booking section title
      const bookingTitle = document.querySelector('.booking .section-title');
      if (bookingTitle) {
        gsap.fromTo(bookingTitle,
          { x: -40, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.booking',
              start: 'top 80%',
              toggleActions: 'play none none none'
            }
          }
        );
      }
    }
  
    /* ========== BOOKING FORM ========== */
    function initBookingForm() {
      const form = document.getElementById('bookingForm');
      const successDiv = document.getElementById('formSuccess');
      const submitBtn = document.getElementById('submitBtn');
  
      if (!form) return;
  
      form.addEventListener('submit', function (e) {
        e.preventDefault();
  
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');
  
        // Validate
        const required = form.querySelectorAll('[required]');
        let valid = true;
        required.forEach(function (field) {
          if (!field.value.trim()) {
            valid = false;
            field.style.borderColor = '#e05555';
            setTimeout(function () {
              field.style.borderColor = '';
            }, 2000);
          }
        });
        if (!valid) return;
  
        // Show loading state
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline';
        submitBtn.disabled = true;
  
        // Simulate submission (replace with real backend/EmailJS/Formspree)
        setTimeout(function () {
          form.style.display = 'none';
          successDiv.style.display = 'flex';
          gsap.fromTo(successDiv,
            { opacity: 0, scale: 0.95 },
            { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' }
          );
        }, 1800);
      });
  
      // Input focus effects
      const inputs = form.querySelectorAll('input, select, textarea');
      inputs.forEach(function (input) {
        input.addEventListener('focus', function () {
          gsap.to(input, { borderColor: '#C9A96E', duration: 0.25 });
        });
        input.addEventListener('blur', function () {
          if (!input.value) {
            gsap.to(input, { borderColor: 'rgba(255,255,255,0.1)', duration: 0.25 });
          }
        });
      });
    }
  
    /* ========== SMOOTH ANCHOR LINKS ========== */
    function initSmoothLinks() {
      document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener('click', function (e) {
          const href = link.getAttribute('href');
          if (href === '#') return;
          const target = document.querySelector(href);
          if (!target) return;
          e.preventDefault();
          const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10) || 80;
          const top = target.getBoundingClientRect().top + window.scrollY - navH;
          window.scrollTo({ top: top, behavior: 'smooth' });
        });
      });
    }
  
    /* ========== TICKER GSAP ========== */
    function initTicker() {
      // Pure CSS handles it, but we can boost on hover pause
      const tickerWrap = document.querySelector('.ticker-wrap');
      const tickerTrack = document.querySelector('.ticker-track');
      if (!tickerWrap || !tickerTrack) return;
  
      tickerWrap.addEventListener('mouseenter', function () {
        tickerTrack.style.animationPlayState = 'paused';
      });
      tickerWrap.addEventListener('mouseleave', function () {
        tickerTrack.style.animationPlayState = 'running';
      });
    }
  
  })();