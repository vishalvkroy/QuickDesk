// Modern Page Transition System - Professional 21st Century Design
// Compatible with React Router and modern frameworks

class ModernPageTransitions {
  constructor() {
    this.init();
  }

  init() {
    // Setup smooth animations and transitions
    this.setupIntersectionObserver();
    this.addGlobalStyles();
    this.initScrollAnimations();
    this.addHoverEffects();
  }

  setupIntersectionObserver() {
    if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('animate-in');
            }
          });
        },
        { threshold: 0.1 }
      );

      // Observe all elements with animation classes
      const animateElements = document.querySelectorAll('.animate-on-scroll');
      animateElements.forEach((el) => observer.observe(el));
    }
  }

  addGlobalStyles() {
    if (typeof document !== 'undefined') {
      const style = document.createElement('style');
      style.textContent = `
        .animate-on-scroll {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .animate-on-scroll.animate-in {
          opacity: 1;
          transform: translateY(0);
        }
        
        .page-transition {
          transition: opacity 0.3s ease;
        }
        
        .page-transition.fade-out {
          opacity: 0;
        }
      `;
      document.head.appendChild(style);
    }
  }

  initScrollAnimations() {
    // Add smooth scroll behavior
    if (typeof document !== 'undefined') {
      document.documentElement.style.scrollBehavior = 'smooth';
    }
  }

  addHoverEffects() {
    // Add subtle hover effects to interactive elements
    if (typeof document !== 'undefined') {
      const style = document.createElement('style');
      style.textContent = `
        .btn, .card, .feature-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        
        .btn:hover, .card:hover, .feature-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        }
      `;
      document.head.appendChild(style);
    }
  }

  // Public method to trigger page transitions
  static fadePageTransition(callback) {
    if (typeof document !== 'undefined') {
      document.body.classList.add('fade-out');
      setTimeout(() => {
        if (callback) callback();
        document.body.classList.remove('fade-out');
      }, 300);
    }
  }
}

// Initialize GSAP plugins
gsap.registerPlugin();

class PageTransitions {
  constructor() {
    this.init();
  }

  init() {
    // Initialize Barba.js
    barba.init({
      transitions: [
        this.fadeTransition(),
        this.slideTransition(),
        this.scaleTransition(),
        this.dashboardTransition()
      ],
      views: [
        this.homeView(),
        this.dashboardView(),
        this.authView()
      ]
    });

    // Add global animations
    this.addGlobalAnimations();
  }

  // === TRANSITION DEFINITIONS === //

  fadeTransition() {
    return {
      name: 'fade-transition',
      leave(data) {
        return gsap.to(data.current.container, {
          opacity: 0,
          duration: 0.5,
          ease: "power2.inOut"
        });
      },
      enter(data) {
        return gsap.from(data.next.container, {
          opacity: 0,
          duration: 0.5,
          ease: "power2.inOut"
        });
      }
    };
  }

  slideTransition() {
    return {
      name: 'slide-transition',
      to: {
        namespace: ['dashboard', 'tickets', 'customers', 'analytics', 'settings']
      },
      leave(data) {
        return gsap.to(data.current.container, {
          x: '-100%',
          duration: 0.6,
          ease: "power2.inOut"
        });
      },
      enter(data) {
        gsap.set(data.next.container, { x: '100%' });
        return gsap.to(data.next.container, {
          x: '0%',
          duration: 0.6,
          ease: "power2.inOut"
        });
      }
    };
  }

  scaleTransition() {
    return {
      name: 'scale-transition',
      to: {
        namespace: ['home', 'about', 'contact']
      },
      leave(data) {
        return gsap.to(data.current.container, {
          scale: 0.8,
          opacity: 0,
          duration: 0.4,
          ease: "power2.inOut"
        });
      },
      enter(data) {
        gsap.set(data.next.container, { scale: 1.2, opacity: 0 });
        return gsap.to(data.next.container, {
          scale: 1,
          opacity: 1,
          duration: 0.4,
          ease: "power2.inOut"
        });
      }
    };
  }

  dashboardTransition() {
    return {
      name: 'dashboard-transition',
      from: { namespace: ['home'] },
      to: { namespace: ['dashboard'] },
      leave(data) {
        const tl = gsap.timeline();
        
        // Animate hero elements out
        tl.to('.hero-content', {
          y: -50,
          opacity: 0,
          duration: 0.3,
          ease: "power2.inOut"
        })
        .to('.hero-visual', {
          y: 50,
          opacity: 0,
          duration: 0.3,
          ease: "power2.inOut"
        }, '-=0.1')
        .to(data.current.container, {
          opacity: 0,
          duration: 0.2
        });

        return tl;
      },
      enter(data) {
        const tl = gsap.timeline();
        
        gsap.set(data.next.container, { opacity: 0 });
        gsap.set('.metric-card', { y: 30, opacity: 0 });
        gsap.set('.dashboard-widget', { y: 20, opacity: 0 });
        
        tl.to(data.next.container, {
          opacity: 1,
          duration: 0.3
        })
        .to('.metric-card', {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: "power2.out"
        })
        .to('.dashboard-widget', {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.1,
          ease: "power2.out"
        }, '-=0.3');

        return tl;
      }
    };
  }

  // === VIEW DEFINITIONS === //

  homeView() {
    return {
      namespace: 'home',
      afterEnter() {
        this.animateHeroSection();
        this.animateFeatureCards();
        this.initScrollAnimations();
      }
    };
  }

  dashboardView() {
    return {
      namespace: 'dashboard',
      afterEnter() {
        this.animateDashboardElements();
        this.initDashboardAnimations();
      }
    };
  }

  authView() {
    return {
      namespace: 'auth',
      afterEnter() {
        this.animateAuthForm();
      }
    };
  }

  // === ANIMATION METHODS === //

  animateHeroSection() {
    const tl = gsap.timeline();
    
    gsap.set('.hero-badge', { y: 20, opacity: 0 });
    gsap.set('.hero-title', { y: 30, opacity: 0 });
    gsap.set('.hero-description', { y: 20, opacity: 0 });
    gsap.set('.hero-buttons', { y: 25, opacity: 0 });
    gsap.set('.hero-features', { y: 20, opacity: 0 });
    gsap.set('.hero-visual', { x: 50, opacity: 0 });
    gsap.set('.trust-indicator', { y: 20, opacity: 0 });

    tl.to('.hero-badge', {
      y: 0,
      opacity: 1,
      duration: 0.6,
      ease: "power2.out"
    })
    .to('.hero-title', {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: "power2.out"
    }, '-=0.4')
    .to('.hero-description', {
      y: 0,
      opacity: 1,
      duration: 0.6,
      ease: "power2.out"
    }, '-=0.4')
    .to('.hero-features .hero-feature-item', {
      y: 0,
      opacity: 1,
      duration: 0.5,
      stagger: 0.1,
      ease: "power2.out"
    }, '-=0.3')
    .to('.hero-buttons', {
      y: 0,
      opacity: 1,
      duration: 0.6,
      ease: "power2.out"
    }, '-=0.3')
    .to('.hero-visual', {
      x: 0,
      opacity: 1,
      duration: 0.8,
      ease: "power2.out"
    }, '-=0.6')
    .to('.trust-indicator', {
      y: 0,
      opacity: 1,
      duration: 0.5,
      stagger: 0.1,
      ease: "power2.out"
    }, '-=0.4');

    // Floating animations
    this.addFloatingAnimations();
  }

  animateFeatureCards() {
    gsap.set('.service-card', { y: 50, opacity: 0 });
    
    gsap.to('.service-card', {
      y: 0,
      opacity: 1,
      duration: 0.6,
      stagger: 0.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: '.services-grid',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    });
  }

  animateDashboardElements() {
    const tl = gsap.timeline();
    
    gsap.set('.dashboard-header', { y: -30, opacity: 0 });
    gsap.set('.metric-card', { y: 30, opacity: 0, scale: 0.9 });
    gsap.set('.dashboard-widget', { y: 20, opacity: 0 });

    tl.to('.dashboard-header', {
      y: 0,
      opacity: 1,
      duration: 0.6,
      ease: "power2.out"
    })
    .to('.metric-card', {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 0.5,
      stagger: 0.1,
      ease: "back.out(1.7)"
    }, '-=0.3')
    .to('.dashboard-widget', {
      y: 0,
      opacity: 1,
      duration: 0.4,
      stagger: 0.1,
      ease: "power2.out"
    }, '-=0.2');
  }

  animateAuthForm() {
    const tl = gsap.timeline();
    
    gsap.set('.auth-form', { y: 30, opacity: 0 });
    gsap.set('.form-group', { y: 20, opacity: 0 });
    
    tl.to('.auth-form', {
      y: 0,
      opacity: 1,
      duration: 0.6,
      ease: "power2.out"
    })
    .to('.form-group', {
      y: 0,
      opacity: 1,
      duration: 0.4,
      stagger: 0.1,
      ease: "power2.out"
    }, '-=0.3');
  }

  addFloatingAnimations() {
    // Floating notification
    gsap.to('.floating-notification', {
      y: -10,
      duration: 2,
      ease: "power2.inOut",
      yoyo: true,
      repeat: -1
    });

    // AI badge pulse
    gsap.to('.floating-ai-badge .ai-pulse', {
      scale: 1.5,
      opacity: 0,
      duration: 2,
      ease: "power2.out",
      repeat: -1
    });

    // Dashboard preview elements
    gsap.to('.dashboard-stats .stat-card:nth-child(odd)', {
      y: -5,
      duration: 3,
      ease: "power2.inOut",
      yoyo: true,
      repeat: -1
    });

    gsap.to('.dashboard-stats .stat-card:nth-child(even)', {
      y: 5,
      duration: 3,
      ease: "power2.inOut",
      yoyo: true,
      repeat: -1,
      delay: 1.5
    });
  }

  initScrollAnimations() {
    // Register ScrollTrigger if available
    if (typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
      
      // Animate elements on scroll
      gsap.utils.toArray('.animate-on-scroll').forEach(element => {
        gsap.fromTo(element, 
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
    }
  }

  initDashboardAnimations() {
    // Animate metric numbers
    gsap.utils.toArray('.metric-number').forEach(element => {
      const endValue = parseFloat(element.textContent);
      gsap.fromTo(element, 
        { textContent: 0 },
        {
          textContent: endValue,
          duration: 1.5,
          ease: "power2.out",
          snap: { textContent: 1 },
          onUpdate: function() {
            element.textContent = Math.round(this.targets()[0].textContent);
          }
        }
      );
    });

    // Animate progress bars
    gsap.utils.toArray('.status-fill').forEach(element => {
      const width = element.style.width;
      gsap.fromTo(element, 
        { width: '0%' },
        {
          width: width,
          duration: 1,
          ease: "power2.out",
          delay: 0.5
        }
      );
    });
  }

  addGlobalAnimations() {
    // Page load animation
    barba.hooks.beforeEnter(() => {
      window.scrollTo(0, 0);
    });

    // Add loading indicator
    barba.hooks.before(() => {
      this.showLoadingIndicator();
    });

    barba.hooks.after(() => {
      this.hideLoadingIndicator();
    });

    // Hover animations for interactive elements
    this.addHoverAnimations();
  }

  addHoverAnimations() {
    // Button hover effects
    gsap.utils.toArray('.btn').forEach(button => {
      const icon = button.querySelector('.btn-icon');
      
      button.addEventListener('mouseenter', () => {
        gsap.to(button, { scale: 1.05, duration: 0.2, ease: "power2.out" });
        if (icon) {
          gsap.to(icon, { rotation: 360, duration: 0.5, ease: "power2.out" });
        }
      });

      button.addEventListener('mouseleave', () => {
        gsap.to(button, { scale: 1, duration: 0.2, ease: "power2.out" });
        if (icon) {
          gsap.to(icon, { rotation: 0, duration: 0.3, ease: "power2.out" });
        }
      });
    });

    // Card hover effects
    gsap.utils.toArray('.card, .metric-card, .service-card').forEach(card => {
      card.addEventListener('mouseenter', () => {
        gsap.to(card, { 
          y: -8, 
          duration: 0.3, 
          ease: "power2.out" 
        });
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card, { 
          y: 0, 
          duration: 0.3, 
          ease: "power2.out" 
        });
      });
    });
  }

  showLoadingIndicator() {
    const loader = document.createElement('div');
    loader.className = 'page-loader';
    loader.innerHTML = `
      <div class="loader-content">
        <div class="loader-spinner"></div>
        <p>Loading...</p>
      </div>
    `;
    document.body.appendChild(loader);

    gsap.fromTo(loader, 
      { opacity: 0 },
      { opacity: 1, duration: 0.3, ease: "power2.out" }
    );
  }

  hideLoadingIndicator() {
    const loader = document.querySelector('.page-loader');
    if (loader) {
      gsap.to(loader, {
        opacity: 0,
        duration: 0.3,
        ease: "power2.out",
        onComplete: () => loader.remove()
      });
    }
  }

  // Public methods for external use
  static animateIn(elements, options = {}) {
    const defaults = {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: "power2.out"
    };
    
    const config = { ...defaults, ...options };
    
    gsap.set(elements, { y: config.y, opacity: 0 });
    return gsap.to(elements, config);
  }

  static animateOut(elements, options = {}) {
    const defaults = {
      y: -30,
      opacity: 0,
      duration: 0.4,
      ease: "power2.inOut"
    };
    
    const config = { ...defaults, ...options };
    return gsap.to(elements, config);
  }
}

// Initialize page transitions
export default new PageTransitions();
