// --- Theme Initialization (Run immediately to prevent flash) ---
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

document.addEventListener('DOMContentLoaded', () => {
  // --- Theme Toggle Logic ---
  const themeToggles = [document.getElementById('themeToggle'), document.getElementById('mobileThemeToggle')];
  
  const updateThemeUI = (theme) => {
    const sunSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>`;
    const moonSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
    
    const icon = theme === 'dark' ? sunSvg : moonSvg;
    const text = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
    
    themeToggles.forEach(toggle => {
      if (!toggle) return;
      const iconSpan = toggle.querySelector('.theme-icon');
      if (iconSpan) iconSpan.innerHTML = icon;
      // If there is text node in mobile toggle
      if (toggle.childNodes.length > 1 && toggle.id === 'mobileThemeToggle') {
        toggle.lastChild.nodeValue = ' ' + text;
      }
    });
  };
  
  updateThemeUI(savedTheme);

  themeToggles.forEach(toggle => {
    if (toggle) {
      toggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeUI(newTheme);
        
        // Dispatch custom event so the canvas can listen to theme changes
        window.dispatchEvent(new CustomEvent('themeChanged', { detail: newTheme }));
      });
    }
  });
  // --- Mobile Navigation Drawer Toggle ---
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileCloseBtn = document.getElementById('mobileCloseBtn');
  const mobileNavItems = document.querySelectorAll('.mobile-nav-item');

  const openDrawer = () => {
    mobileDrawer.classList.add('open');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  };

  const closeDrawer = () => {
    mobileDrawer.classList.remove('open');
    document.body.style.overflow = ''; // Restore background scrolling
  };

  if (mobileMenuToggle && mobileDrawer && mobileCloseBtn) {
    mobileMenuToggle.addEventListener('click', openDrawer);
    mobileCloseBtn.addEventListener('click', closeDrawer);
  }

  // Close drawer when clicking a mobile nav item
  mobileNavItems.forEach(item => {
    item.addEventListener('click', closeDrawer);
  });

  // Close drawer when clicking outside it
  document.addEventListener('click', (event) => {
    if (mobileDrawer.classList.contains('open')) {
      const isClickInsideDrawer = mobileDrawer.contains(event.target);
      const isClickOnToggle = mobileMenuToggle.contains(event.target);
      
      if (!isClickInsideDrawer && !isClickOnToggle) {
        closeDrawer();
      }
    }
  });

  // --- Active Nav Item On Scroll ---
  const navItems = document.querySelectorAll('.nav-item');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-item');

  const updateActiveLink = () => {
    const headerEl = document.querySelector('.navbar-header');
    if (headerEl) {
      headerEl.classList.toggle('scrolled', window.scrollY > 12);
    }

    const scrollPosition = window.scrollY + 120; // Offset for sticky navbar

    // Explicitly define all sections in their vertical page order
    const sectionIds = ['home', 'execom', 'karma', 'events', 'gallery', 'about', 'contact'];
    const sections = [];
    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) sections.push(el);
    });

    // Find the current active section using accurate document coordinates
    let currentSectionId = 'home';

    // Check if we are at the bottom of the page
    if (window.scrollY < 160) {
      currentSectionId = 'home';
    } else if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
      currentSectionId = 'contact';
    } else {
      sections.forEach(section => {
        const sectionTop = getElementOffsetTop(section);
        if (scrollPosition >= sectionTop - 110) {
          currentSectionId = section.getAttribute('id');
        }
      });
    }

    if (currentSectionId) {
      // Desktop nav
      navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${currentSectionId}`) {
          item.classList.add('active');
        }
      });
      
      // Mobile nav
      mobileNavLinks.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${currentSectionId}`) {
          item.classList.add('active');
        }
      });
    }
  };

  // Helper to get accurate document vertical offset
  function getElementOffsetTop(el) {
    return el.getBoundingClientRect().top + window.scrollY;
  }

  window.addEventListener('scroll', updateActiveLink);
  updateActiveLink(); // Trigger initially on page load

  // --- Smooth Scrolling for Anchor Links ---
  const allNavLinks = document.querySelectorAll('a[href^="#"]');
  allNavLinks.forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const offsetPosition = getElementOffsetTop(targetElement) - 80; // Account for navbar height
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      } else {
        alert('This section is coming soon!');
      }
    });
  });

  // --- Micro-interaction: Count Up animation for Karma points (Optional) ---
  const karmaPoints = document.querySelectorAll('.lb-points');
  
  const animateCountUp = (element) => {
    const raw = String(element.innerText || '').replace(/,/g, '');
    const target = parseInt(raw, 10);
    if (isNaN(target)) return;
    
    let count = 0;
    const duration = 1200; // ms
    const increment = Math.max(1, Math.ceil(target / (duration / 16))); // ~60fps
    
    const timer = setInterval(() => {
      count += increment;
      if (count >= target) {
        element.innerText = target.toLocaleString();
        clearInterval(timer);
      } else {
        element.innerText = count.toLocaleString();
      }
    }, 16);
  };
  window.animateCountUp = animateCountUp;

  // Simple IntersectionObserver to trigger animations when leaderboard is in view
  const leaderboardTable = document.querySelector('.leaderboard-table');
  if (leaderboardTable && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          karmaPoints.forEach(pointElement => {
            animateCountUp(pointElement);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    
    observer.observe(leaderboardTable);
  }

  // --- Neo-Brutalist Motion Choreography & Live KPI Mirror ---
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  // 1. Live mirror Google Sheet stats into Hero compact KPIs
  const heroStatMembers = document.getElementById('hero-stat-members');
  const statsMemberCount = document.getElementById('stats-member-count');
  const heroStatKarma = document.getElementById('hero-stat-karma');
  const statsTotalKarma = document.getElementById('stats-total-karma');

  const syncHeroStats = () => {
    if (heroStatMembers && statsMemberCount) {
      const mVal = parseInt(String(statsMemberCount.textContent).replace(/,/g, ''), 10);
      if (!isNaN(mVal) && mVal > 0) heroStatMembers.textContent = mVal;
    }
    if (heroStatKarma && statsTotalKarma) {
      const kVal = parseInt(String(statsTotalKarma.textContent).replace(/,/g, ''), 10);
      if (!isNaN(kVal) && kVal > 0) {
        heroStatKarma.textContent = kVal >= 1000 ? `${Math.floor(kVal / 1000)}K+` : `${kVal}`;
      }
    }
  };

  if (window.MutationObserver) {
    [statsMemberCount, statsTotalKarma].forEach(node => {
      if (!node) return;
      new MutationObserver(syncHeroStats).observe(node, { childList: true, characterData: true, subtree: true });
    });
  }
  syncHeroStats();

  // 2. Crisp Tactile Poster Frame Tilt
  const heroTiltCard = document.getElementById('heroTiltCard');
  if (heroTiltCard && isFinePointer && !prefersReducedMotion) {
    heroTiltCard.addEventListener('pointermove', (e) => {
      const rect = heroTiltCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y - rect.height / 2) / (rect.height / 2)) * -4;
      const ry = ((x - rect.width / 2) / (rect.width / 2)) * 4;
      heroTiltCard.style.transform = `perspective(900px) rotate(-1.2deg) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
    });

    heroTiltCard.addEventListener('pointerleave', () => {
      heroTiltCard.style.transform = '';
    });
  }

  // 3. Top Reading Scroll Progress Strip (GPU scaleX via rAF)
  const scrollProgressEl = document.getElementById('scrollProgressBar');
  if (scrollProgressEl) {
    let progressRaf = false;
    const updateScrollProgress = () => {
      progressRaf = false;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      scrollProgressEl.style.setProperty('--scroll-progress', pct.toFixed(4));
    };
    window.addEventListener('scroll', () => {
      if (progressRaf) return;
      progressRaf = true;
      requestAnimationFrame(updateScrollProgress);
    }, { passive: true });
    updateScrollProgress();
  }

  // 4. GSAP + ScrollTrigger Scrubbed Bidirectional Pop-Ups, Parallax & Title Underlines
  if (window.gsap && window.ScrollTrigger && !prefersReducedMotion) {
    gsap.registerPlugin(ScrollTrigger);

    // Snappy initial above-the-fold Hero entrance
    gsap.from('.hero-badge, .hero-heading, .hero-subtext, .hero-meta, .hero-ctas, .hero-socials, .hero-stats', {
      y: 18,
      opacity: 0,
      duration: 0.48,
      stagger: 0.06,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    gsap.from('.coin-burst, #heroTiltCard, .hero-mini-card', {
      y: 22,
      opacity: 0,
      duration: 0.55,
      stagger: 0.09,
      delay: 0.14,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    // Subtle Hero geometric parallax using standalone CSS translate (keeps CSS float keyframes intact)
    const parallaxTargets = [
      { sel: '.hero-sun', dy: -60 },
      { sel: '.hero-ring.r1', dy: -42 },
      { sel: '.hero-ring.r2', dy: -70 },
      { sel: '.hero-coin.c1', dy: -52 },
      { sel: '.hero-coin.c2', dy: -36 },
      { sel: '.hero-image-wrapper', dy: -26 }
    ];
    parallaxTargets.forEach(({ sel, dy }) => {
      const el = document.querySelector(sel);
      if (!el) return;
      const stState = { p: 0 };
      gsap.to(stState, {
        p: 1,
        ease: 'none',
        onUpdate: () => { el.style.translate = `0 ${(stState.p * dy).toFixed(1)}px`; },
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          invalidateOnRefresh: true,
          onRefresh: (self) => {
            stState.p = self.progress;
            el.style.translate = `0 ${(self.progress * dy).toFixed(1)}px`;
          }
        }
      });
    });

    // Section heading underline draw-in scrubbed with scroll
    document.querySelectorAll('.column-title').forEach((titleEl) => {
      if (titleEl.closest('.leaderboard-header')) return;
      const tState = { p: 0 };
      const setTitlePop = (v) => {
        tState.p = v;
        titleEl.style.setProperty('--title-pop', v.toFixed(4));
      };
      setTitlePop(0);
      gsap.to(tState, {
        p: 1,
        ease: 'none',
        onUpdate: () => titleEl.style.setProperty('--title-pop', tState.p.toFixed(4)),
        scrollTrigger: {
          trigger: titleEl,
          start: 'top 94%',
          end: 'top 72%',
          scrub: 0.3,
          invalidateOnRefresh: true,
          onRefresh: (self) => setTitlePop(self.progress)
        }
      });
    });

    const attachScrollPop = (selector, opts = {}) => {
      const {
        startPct = 95,
        endPct = 65,
        staggerStep = 3,
        columns = 4,
        scrub = 0.35,
        triggerSelector = null
      } = opts;

      const els = document.querySelectorAll(selector);
      if (!els.length) return;

      els.forEach((el, idx) => {
        if (el.dataset.scrollPopBound) return;
        el.dataset.scrollPopBound = '1';
        el.classList.add('scroll-pop-ready');

        const state = { pop: 0 };
        const applyPop = (val) => {
          state.pop = val;
          el.style.setProperty('--pop', val.toFixed(4));
        };
        applyPop(0);

        const slot = columns > 1 ? (idx % columns) : 0;
        const sPct = Math.max(70, startPct - slot * staggerStep);
        const ePct = Math.max(40, endPct - slot * staggerStep);
        const triggerEl = triggerSelector ? (el.closest(triggerSelector) || el) : el;

        gsap.to(state, {
          pop: 1,
          ease: 'none',
          onUpdate: () => el.style.setProperty('--pop', state.pop.toFixed(4)),
          scrollTrigger: {
            trigger: triggerEl,
            start: `top ${sPct}%`,
            end: `top ${ePct}%`,
            scrub,
            invalidateOnRefresh: true,
            onRefresh: (self) => applyPop(self.progress)
          }
        });
      });
    };

    attachScrollPop('.manifesto-container', { startPct: 93, endPct: 60, columns: 1 });
    attachScrollPop('.stat-item', { startPct: 95, endPct: 64, staggerStep: 3, columns: 4 });
    attachScrollPop('.leaderboard-card', { startPct: 92, endPct: 62, columns: 1, triggerSelector: '.dashboard-grid' });
    attachScrollPop('.timeline-item', { startPct: 95, endPct: 66, staggerStep: 2.5, columns: 5 });
    attachScrollPop('.voice-card', { startPct: 95, endPct: 65, staggerStep: 3, columns: 4 });
    attachScrollPop('.pillar-card', { startPct: 95, endPct: 65, staggerStep: 3, columns: 4 });
    attachScrollPop('.join-cta-container', { startPct: 96, endPct: 66, columns: 1 });

    // Bind dynamically injected Execom cards & refresh ScrollTrigger offsets once live CSVs populate
    const execomGrid = document.getElementById('execom-cards-container');
    if (execomGrid) {
      const execomObserver = new MutationObserver(() => {
        const cards = execomGrid.querySelectorAll('.member-card');
        if (cards.length > 0) {
          execomObserver.disconnect();
          attachScrollPop('#execom-cards-container .member-card', {
            startPct: 96,
            endPct: 68,
            staggerStep: 3,
            columns: 3
          });
          ScrollTrigger.refresh();
        }
      });
      execomObserver.observe(execomGrid, { childList: true });
    }

    const lbBody = document.getElementById('leaderboard-body');
    if (lbBody) {
      const lbObserver = new MutationObserver(() => {
        if (lbBody.children.length > 0) {
          lbObserver.disconnect();
          ScrollTrigger.refresh();
        }
      });
      lbObserver.observe(lbBody, { childList: true });
    }
  }

  // --- Scalable Adaptive Bento Events Renderer ---
  const EVENTS_CSV_URL = 'https://docs.google.com/spreadsheets/d/1k9kTBNXbByQWnK34ChZGNjt6FGqRC5smw4g7mYnZXl0/export?format=csv';

  const renderEventsGallery = (photoUrls) => {
    const track = document.getElementById('eventsTrack');
    if (!track || !Array.isArray(photoUrls) || photoUrls.length === 0) return;

    const renderCard = (url, index) => {
      if (url) {
        return `
          <div class="photo-frame" data-index="${index}">
            <img src="${url}" alt="Event Poster ${index}" decoding="async" referrerpolicy="no-referrer" onerror="this.parentElement.classList.add('placeholder-frame'); this.parentElement.innerHTML='<div class=\\'photo-frame-inner\\'><svg class=\\'photo-icon\\' width=\\'22\\' height=\\'22\\' viewBox=\\'0 0 24 24\\' fill=\\'none\\' stroke=\\'currentColor\\' stroke-width=\\'1.8\\' stroke-linecap=\\'round\\' stroke-linejoin=\\'round\\'><rect x=\\'3\\' y=\\'3\\' width=\\'18\\' height=\\'18\\' rx=\\'4\\' ry=\\'4\\'></rect><circle cx=\\'8.5\\' cy=\\'8.5\\' r=\\'1.5\\'></circle><polyline points=\\'21 15 16 10 5 21\\'></polyline></svg><span>Add Photo</span></div>';">
          </div>`;
      }
      return `
        <div class="photo-frame placeholder-frame" data-index="${index}">
          <div class="photo-frame-inner">
            <svg class="photo-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4" ry="4"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
            <span>Add Photo</span>
          </div>
        </div>`;
    };

    // Dynamic Balanced Bento Rhythm: Hero -> Paired -> Hero -> Paired...
    let sequenceHtml = '';
    let i = 0;
    let heroTurn = true;
    let photoIndex = 1;

    while (i < photoUrls.length) {
      if (heroTurn || i === photoUrls.length - 1) {
        // Full-height Hero Card
        sequenceHtml += `
          <div class="photo-col-hero">
            ${renderCard(photoUrls[i], photoIndex)}
          </div>`;
        i += 1;
        photoIndex += 1;
        heroTurn = false;
      } else {
        // 2-Stacked Paired Column
        sequenceHtml += `
          <div class="photo-col-paired">
            ${renderCard(photoUrls[i], photoIndex)}
            ${renderCard(photoUrls[i + 1], photoIndex + 1)}
          </div>`;
        i += 2;
        photoIndex += 2;
        heroTurn = true;
      }
    }

    // Duplicate once for infinite seamless scrolling
    track.innerHTML = sequenceHtml + sequenceHtml;
  };

  const loadEventsPhotosFromSheet = () => {
    const parseFallbackJson = () => {
      fetch('events_urls.json')
        .then(res => res.json())
        .then(urls => {
          if (Array.isArray(urls) && urls.length > 0) {
            const valid = urls.map(u => {
              const m = u.match(/d\/([a-zA-Z0-9_-]+)/);
              return m && m[1] ? 'https://lh3.googleusercontent.com/d/' + m[1] : u;
            });
            renderEventsGallery(valid);
          }
        })
        .catch(e => console.warn('Fallback events JSON not loaded:', e));
    };

    if (typeof Papa === 'undefined') {
      parseFallbackJson();
      return;
    }

    Papa.parse(EVENTS_CSV_URL, {
      download: true,
      header: false,
      complete: function(results) {
        const rows = results.data;
        if (!rows || rows.length === 0) {
          parseFallbackJson();
          return;
        }
        const validUrls = [];
        rows.forEach(row => {
          const rawUrl = row[0];
          if (!rawUrl || typeof rawUrl !== 'string') return;
          const match = rawUrl.match(/d\/([a-zA-Z0-9_-]+)/);
          if (match && match[1]) {
            validUrls.push('https://lh3.googleusercontent.com/d/' + match[1]);
          }
        });
        if (validUrls.length > 0) {
          renderEventsGallery(validUrls);
        } else {
          parseFallbackJson();
        }
      },
      error: function(err) {
        console.warn('Could not load events sheet CSV, trying fallback:', err);
        parseFallbackJson();
      }
    });
  };

  loadEventsPhotosFromSheet();
  window.renderEventsGallery = renderEventsGallery;

  // --- Interactive Click-and-Drag / Touch-Swipe Marquees (Events & Gallery) ---
  const initDraggableMarquees = () => {
    const wrapOffset = (val, loopW) => {
      if (!loopW || loopW <= 0) return 0;
      let v = val % loopW;
      if (v > 0) v -= loopW;
      return v;
    };

    const bindMarquee = (wrapper) => {
      const track = wrapper.querySelector('.scrolling-track');
      if (!wrapper || !track || wrapper.dataset.marqueeBound === '1') return;
      wrapper.dataset.marqueeBound = '1';

      const inlineAnim = track.style.animationName || '';
      const compAnim = getComputedStyle(track).animationName || '';
      const isRight = wrapper.classList.contains('reverse') || inlineAnim.includes('Right') || compAnim.includes('Right');
      const durSec = parseFloat(track.style.animationDuration || getComputedStyle(track).animationDuration) || 44;

      track.classList.add('is-js-marquee');

      let loopW = 0;
      let offset = 0;
      let initializedPos = false;
      let isDragging = false;
      let hovered = false;
      let dragStartX = 0;
      let dragLastX = 0;
      let dragLastTime = 0;
      let velocityPxPerSec = 0;
      let momentumVx = 0;
      let activePointerId = null;

      const measureLoop = () => {
        const count = track.children.length;
        const half = Math.floor(count / 2);
        let w = 0;
        if (half >= 1 && track.children[half]) {
          w = track.children[half].offsetLeft;
        }
        if (!w || w <= 0) {
          w = track.scrollWidth / 2;
        }
        if (w > 0) {
          loopW = w;
          if (!initializedPos) {
            offset = isRight ? -loopW * 0.5 : 0;
            initializedPos = true;
          } else {
            offset = wrapOffset(offset, loopW);
          }
          track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
        }
      };

      measureLoop();

      // Re-measure when images decode or container resizes (critical for zero-crop aspect sizing)
      if (window.ResizeObserver) {
        new ResizeObserver(() => measureLoop()).observe(track);
      }
      track.addEventListener('load', () => measureLoop(), true);

      // Reset cleanly when dynamic CSVs replace children inside #eventsTrack
      new MutationObserver(() => {
        initializedPos = false;
        measureLoop();
      }).observe(track, { childList: true });

      wrapper.addEventListener('dragstart', (e) => e.preventDefault());

      wrapper.addEventListener('pointerenter', () => { hovered = true; });
      wrapper.addEventListener('pointerleave', () => { hovered = false; });

      wrapper.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        isDragging = true;
        activePointerId = e.pointerId;
        dragStartX = e.clientX;
        dragLastX = e.clientX;
        dragLastTime = performance.now();
        velocityPxPerSec = 0;
        momentumVx = 0;
        wrapper.classList.add('is-dragging');
        if (e.pointerType === 'mouse') e.preventDefault();
        try {
          wrapper.setPointerCapture(e.pointerId);
        } catch (_) {}
      });

      const handleMove = (e) => {
        if (!isDragging || (activePointerId !== null && e.pointerId !== activePointerId)) return;
        const now = performance.now();
        const dxStep = e.clientX - dragLastX;
        const dt = Math.max(8, now - dragLastTime);

        const instVel = (dxStep / dt) * 1000;
        velocityPxPerSec = velocityPxPerSec * 0.55 + Math.max(-2400, Math.min(2400, instVel)) * 0.45;

        dragLastX = e.clientX;
        dragLastTime = now;

        if (!loopW) measureLoop();
        offset = wrapOffset(offset + dxStep, loopW);
        track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
      };

      const endDrag = (e) => {
        if (!isDragging || (activePointerId !== null && e.pointerId !== activePointerId)) return;
        isDragging = false;
        wrapper.classList.remove('is-dragging');
        try {
          wrapper.releasePointerCapture(e.pointerId);
        } catch (_) {}
        activePointerId = null;
        // Carry over inertial flick momentum if user dragged actively
        if (Math.abs(dragLastX - dragStartX) > 4 && Math.abs(velocityPxPerSec) > 35) {
          momentumVx = velocityPxPerSec;
        }
      };

      wrapper.addEventListener('pointermove', handleMove);
      wrapper.addEventListener('pointerup', endDrag);
      wrapper.addEventListener('pointercancel', endDrag);

      let lastFrame = performance.now();
      const stepFrame = (now) => {
        if (!wrapper.isConnected) return;
        const dt = Math.min(0.05, Math.max(0, (now - lastFrame) / 1000));
        lastFrame = now;

        if (!loopW) measureLoop();

        if (!isDragging && loopW > 0) {
          if (Math.abs(momentumVx) > 12) {
            offset = wrapOffset(offset + momentumVx * dt, loopW);
            momentumVx *= Math.pow(0.92, dt * 60);
            track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
          } else if (!hovered && !prefersReducedMotion) {
            const baseSpeed = loopW / durSec;
            const signedSpeed = isRight ? baseSpeed : -baseSpeed;
            offset = wrapOffset(offset + signedSpeed * dt, loopW);
            track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
          }
        }
        requestAnimationFrame(stepFrame);
      };

      requestAnimationFrame(stepFrame);
    };

    const bindAllExisting = () => {
      document.querySelectorAll('.scrolling-wrapper').forEach(bindMarquee);
    };

    bindAllExisting();

    const galleryEl = document.getElementById('dynamic-gallery');
    if (galleryEl) {
      new MutationObserver(() => bindAllExisting()).observe(galleryEl, { childList: true });
    }
  };

  initDraggableMarquees();
});
