(function() {
  'use strict';

  // ─── NAV ACTIVE STATE: highlight current-page link ───
  // Runs ASAP so the class is on before paint. Inquire is a CTA —
  // never marked active even when you're on it.
  (function markActiveNav() {
    var path = window.location.pathname.replace(/\/$/, '') || '/';
    var allLinks = document.querySelectorAll('.nav-links a, .nav-mobile .mobile-link');
    for (var i = 0; i < allLinks.length; i++) {
      var link = allLinks[i];
      var href = link.getAttribute('href');
      if (!href) continue;
      // Skip the Inquire CTA — it's a button, not an active-state target
      if (link.classList.contains('nav-cta') || link.classList.contains('mobile-link-cta')) continue;
      // Exact match OR same path minus trailing slash
      var target = href.replace(/\/$/, '') || '/';
      if (target === path) link.classList.add('is-active');
    }
  })();

  // ─── TOAST: editorial confirmation notification ───
  // Usage: window.djToast({ message, label?, type?, duration? })
  //   type: 'success' (default) | 'error'
  //   duration: ms before auto-dismiss (default 4200, 0 = persistent)
  function ensureToastStack() {
    var stack = document.getElementById('djToastStack');
    if (stack) return stack;
    stack = document.createElement('div');
    stack.id = 'djToastStack';
    stack.className = 'dj-toast-stack';
    stack.setAttribute('role', 'status');
    stack.setAttribute('aria-live', 'polite');
    document.body.appendChild(stack);
    return stack;
  }

  window.djToast = function(opts) {
    opts = opts || {};
    var message = opts.message || '';
    var label = opts.label || (opts.type === 'error' ? 'Something went wrong' : 'Received');
    var type = opts.type === 'error' ? 'error' : 'success';
    var duration = (typeof opts.duration === 'number') ? opts.duration : 4200;

    var stack = ensureToastStack();
    var toast = document.createElement('div');
    toast.className = 'dj-toast' + (type === 'error' ? ' dj-toast--error' : '');
    toast.setAttribute('role', type === 'error' ? 'alert' : 'status');

    var icon = document.createElement('span');
    icon.className = 'dj-toast__icon';
    icon.textContent = type === 'error' ? '!' : '\u2713';
    icon.setAttribute('aria-hidden', 'true');

    var body = document.createElement('div');
    body.className = 'dj-toast__body';
    var labelEl = document.createElement('span');
    labelEl.className = 'dj-toast__label';
    labelEl.textContent = label;
    var msgEl = document.createElement('p');
    msgEl.className = 'dj-toast__message';
    msgEl.textContent = message;
    body.appendChild(labelEl);
    body.appendChild(msgEl);

    var close = document.createElement('button');
    close.className = 'dj-toast__close';
    close.setAttribute('type', 'button');
    close.setAttribute('aria-label', 'Dismiss notification');
    close.innerHTML = '&times;';

    toast.appendChild(icon);
    toast.appendChild(body);
    toast.appendChild(close);
    stack.appendChild(toast);

    // trigger entrance after layout (setTimeout is more reliable than RAF
    // for backgrounded tabs, e.g. during automated browser testing)
    void toast.offsetWidth; // force layout so the initial state paints
    setTimeout(function() { toast.classList.add('dj-toast--visible'); }, 20);

    var dismissed = false;
    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      toast.classList.remove('dj-toast--visible');
      toast.classList.add('dj-toast--leaving');
      setTimeout(function() {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 600);
    }
    close.addEventListener('click', dismiss);
    if (duration > 0) setTimeout(dismiss, duration);
    return dismiss;
  };

  // ─── PAGE TRANSITION: mark page as ready (fades body in) ───
  function markPageReady() {
    document.body.classList.add('page-ready');
  }
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    setTimeout(markPageReady, 30);
  } else {
    document.addEventListener('DOMContentLoaded', function() {
      setTimeout(markPageReady, 30);
    });
  }

  // ─── NAVIGATION HELPER: fade out body, then navigate ───
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.djNavigate = function(url) {
    if (prefersReducedMotion) {
      window.location.href = url;
      return;
    }
    document.body.classList.add('page-leaving');
    setTimeout(function() { window.location.href = url; }, 380);
  };

  // ─── PAGE TRANSITION: intercept internal nav → fade out → navigate ───
  // Bubble phase + defaultPrevented check, so specific handlers (booking/order) win.
  document.addEventListener('click', function(e) {
    if (e.defaultPrevented) return;
    if (e.button !== 0) return; // only left-click
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // let modifier-clicks open new tab
    var link = e.target.closest('a[href]');
    if (!link) return;
    var href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) return;
    try {
      var url = new URL(link.href, window.location.origin);
      if (url.origin !== window.location.origin) return;
      // Same-page hash → let browser handle smooth scroll
      if (url.pathname === window.location.pathname) return;
      if (link.hasAttribute('download')) return;
      if (link.hasAttribute('target') && link.getAttribute('target') !== '_self') return;
      if (link.hasAttribute('data-no-transition')) return;
    } catch(err) { return; }
    e.preventDefault();
    window.djNavigate(link.href);
  });

  // ─── SAFETY NET: the site still works without its animation library ───
  //
  // GSAP is fetched from a CDN. This block used to `return` when it was
  // missing, which abandoned the rest of this file — the shop modals, the
  // checkout, the newsletter form. One bad minute at the CDN and the studio
  // silently stopped taking orders, with no error a visitor could see.
  //
  // Animations are the only thing that genuinely needs GSAP, so when it is
  // absent we stand in no-op equivalents and carry on. Everything that takes
  // money keeps working; the page simply doesn't move.
  var djHasGsap = (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined');

  if (!djHasGsap) {
    console.warn('[dj] animation library unavailable — running without motion.');
    // Chainable, so gsap.timeline().to(...).from(...) keeps working.
    var djNoopTween = {};
    var djNoopTimeline = {
      to: function () { return djNoopTimeline; },
      from: function () { return djNoopTimeline; },
      fromTo: function () { return djNoopTimeline; },
      set: function () { return djNoopTimeline; },
      add: function () { return djNoopTimeline; },
      call: function () { return djNoopTimeline; },
      kill: function () { return djNoopTimeline; },
      play: function () { return djNoopTimeline; },
      pause: function () { return djNoopTimeline; },
      progress: function () { return djNoopTimeline; },
      eventCallback: function () { return djNoopTimeline; }
    };
    window.gsap = {
      registerPlugin: function () {},
      to: function () { return djNoopTween; },
      from: function () { return djNoopTween; },
      fromTo: function () { return djNoopTween; },
      set: function () { return djNoopTween; },
      timeline: function () { return djNoopTimeline; },
      killTweensOf: function () {},
      utils: {
        toArray: function (x) {
          if (typeof x === 'string') return Array.prototype.slice.call(document.querySelectorAll(x));
          if (!x) return [];
          return Array.isArray(x) ? x : Array.prototype.slice.call(x.length != null ? x : [x]);
        },
        clamp: function (min, max, v) { return Math.min(Math.max(v, min), max); },
        mapRange: function (a, b, c, d, v) { return c + ((v - a) / (b - a)) * (d - c); },
        random: function (min, max) { return min + Math.random() * (max - min); }
      }
    };
    window.ScrollTrigger = {
      create: function () { return { kill: function () {} }; },
      refresh: function () {},
      batch: function () {},
      getAll: function () { return []; },
      update: function () {}
    };
  }

  if (djHasGsap) {
    gsap.registerPlugin(ScrollTrigger);
    // Only claim the page can animate when it actually can. This class makes
    // CSS hide every .fade-up until GSAP reveals it — setting it without a
    // real GSAP would leave the whole page blank.
    document.documentElement.classList.add('js-animations-ready');

    // Registered HERE, immediately, rather than 280 lines further down where
    // it used to live. The line above hides every .fade-up on the page;
    // anything that threw between hiding them and registering the reveal left
    // the whole page blank with no error a visitor could see. There is no gap
    // between the two any more.
    gsap.utils.toArray('.fade-up').forEach(function (el) {
      gsap.to(el, {
        opacity: 1, y: 0, duration: 0.8, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });
  }

  // ─── REVEAL FAILSAFE ───
  // Belt as well as braces: nothing on this site may require an animation in
  // order to be readable. If an element has been on screen for a moment and is
  // still invisible — ScrollTrigger misfired, a tween never ran, the page was
  // restored from the back-forward cache mid-animation — show it.
  //
  // It cannot fight a working animation: the tween lasts 0.8s and this looks
  // after 1.4s, by which time a healthy element is already opaque.
  (function djRevealFailsafe() {
    var els = document.querySelectorAll('.fade-up');
    if (!els.length) return;

    function rescue(el) {
      var op = parseFloat(getComputedStyle(el).opacity);
      if (!(op < 0.05)) return;
      el.style.opacity = '1';
      el.style.transform = 'none';
    }

    if (!('IntersectionObserver' in window)) {
      setTimeout(function () {
        Array.prototype.forEach.call(els, rescue);
      }, 2000);
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        io.unobserve(el);
        setTimeout(function () { rescue(el); }, 1400);
      });
    }, { rootMargin: '0px 0px -5% 0px' });

    Array.prototype.forEach.call(els, function (el) { io.observe(el); });
  })();

  // ─── NAV SCROLL ───
  var nav = document.getElementById('mainNav');
  if (nav) {
    window.addEventListener('scroll', function() {
      nav.classList.toggle('scrolled', window.scrollY > 60);
    });
  }

  // ─── HAMBURGER ───
  var hamburger = document.getElementById('navHamburger');
  var mobileMenu = document.getElementById('navMobile');
  if (hamburger && mobileMenu) {
    // The menu clears the header by --dj-nav-h. Measure it rather than
    // hard-coding: the nav is taller on the pages that carry the full logo.
    function syncNavHeight() {
      var bar = document.querySelector('.nav');
      if (bar) {
        document.documentElement.style.setProperty(
          '--dj-nav-h', Math.round(bar.getBoundingClientRect().height) + 'px'
        );
      }
    }
    syncNavHeight();
    window.addEventListener('resize', syncNavHeight);

    hamburger.addEventListener('click', function() {
      syncNavHeight();
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });
    document.querySelectorAll('.mobile-link').forEach(function(link) {
      link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
    hamburger.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hamburger.click(); }
    });
  }

  // ─── SEASONAL STILL HERO (scroll-driven slow zoom) ───
  //     Replaced the 122-frame canvas sequence on the homepage: one seasonal
  //     image, scaled gently on scroll. Same cinematic read, ~34MB lighter.
  (function() {
    var still = document.getElementById('heroStill');
    if (!still) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(still, { scale: 1.06 }, {
      scale: 1.18,
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3
      }
    });
  })();

  // ─── SCROLL-DRIVEN VIDEO HERO (Canvas Frame Engine) ───
  (function() {
    var canvas = document.getElementById('heroCanvas');
    if (!canvas) return; // Hero only exists on homepage
    var ctx = canvas.getContext('2d');
    var frameCount = 122;
    var currentFrame = 0;
    var frames = [];
    var loaded = 0;

    function framePath(i) {
      return 'assets/frames/frame_' + String(i).padStart(4, '0') + '.jpg';
    }

    function resize() {
      canvas.width = canvas.offsetWidth * (window.devicePixelRatio > 1 ? 2 : 1);
      canvas.height = canvas.offsetHeight * (window.devicePixelRatio > 1 ? 2 : 1);
      drawFrame(currentFrame);
    }

    function drawFrame(idx) {
      if (!frames[idx] || !frames[idx].complete) return;
      var img = frames[idx];
      var cw = canvas.width, ch = canvas.height;
      var scale = Math.max(cw / img.width, ch / img.height);
      var w = img.width * scale, h = img.height * scale;
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    }

    // Preload first frame immediately for instant hero display
    var firstImg = new Image();
    firstImg.src = framePath(1);
    firstImg.onload = function() {
      frames[0] = firstImg;
      loaded++;
      resize();
      drawFrame(0);
    };
    frames.push(firstImg);

    // Preload remaining frames
    for (var i = 2; i <= frameCount; i++) {
      (function(idx) {
        var img = new Image();
        img.src = framePath(idx);
        img.onload = function() { loaded++; };
        frames.push(img);
      })(i);
    }

    window.addEventListener('resize', resize);

    // ScrollTrigger drives the frame index
    gsap.to({ frame: 0 }, {
      frame: frameCount - 1,
      snap: 'frame',
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.2
      },
      onUpdate: function() {
        var f = Math.round(this.targets()[0].frame);
        if (f !== currentFrame) {
          currentFrame = f;
          drawFrame(f);
        }
      }
    });

    // Fallback: keep trying to draw first frame until it renders
    var firstFrameInterval = setInterval(function() {
      if (frames[0] && frames[0].complete) {
        resize();
        drawFrame(0);
        clearInterval(firstFrameInterval);
      }
    }, 50);
  })();

  // ─── BOOKING MESH GRADIENT (Canvas) ───
  function initMesh(canvas, colors, speed, bgColor) {
    var ctx = canvas.getContext('2d');
    var blobs = colors.map(function(c) {
      return { x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * speed, vy: (Math.random() - 0.5) * speed, r: 0.3 + Math.random() * 0.25, color: c };
    });
    function resize() { canvas.width = canvas.offsetWidth * 2; canvas.height = canvas.offsetHeight * 2; }
    resize();
    window.addEventListener('resize', resize);
    function draw() {
      var w = canvas.width, h = canvas.height;
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, w, h);
      blobs.forEach(function(b) {
        b.x += b.vx / w;
        b.y += b.vy / h;
        if (b.x < -0.2 || b.x > 1.2) b.vx *= -1;
        if (b.y < -0.2 || b.y > 1.2) b.vy *= -1;
        var grd = ctx.createRadialGradient(b.x * w, b.y * h, 0, b.x * w, b.y * h, b.r * Math.max(w, h));
        grd.addColorStop(0, b.color);
        grd.addColorStop(1, 'transparent');
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = 'source-over';
      });
      requestAnimationFrame(draw);
    }
    draw();
  }

  // Booking mesh — DISABLED via CSS (display:none) to eliminate the
  // light-square glow artifact. Guard here too: if canvas has zero
  // dimensions (hidden), skip init entirely so the IIFE doesn't crash.
  var bookingMeshEl = document.getElementById('bookingMesh');
  if (bookingMeshEl && bookingMeshEl.offsetWidth > 0 && bookingMeshEl.offsetHeight > 0) {
    initMesh(
      bookingMeshEl,
      ['rgba(242,242,235,0.06)', 'rgba(124,140,171,0.08)', 'rgba(135,115,76,0.05)', 'rgba(242,242,235,0.04)'],
      0.15,
      '#2C3E50'
    );
  }

  // ─── HERO ENTRANCE ANIMATIONS ───
  if (document.querySelector('.hero h1')) {
    gsap.from('.hero h1', { opacity: 0, y: 30, duration: 1, delay: 0.5, ease: 'power2.out' });
    gsap.from('.hero-sub', { opacity: 0, y: 20, duration: 0.8, delay: 1.0, ease: 'power2.out' });
    gsap.from('.hero-cta-row', { opacity: 0, y: 20, duration: 0.8, delay: 1.2, ease: 'power2.out' });
    gsap.from('#scrollIndicator', { opacity: 0, duration: 0.6, delay: 1.5, ease: 'power2.out' });
  }

  // ─── TEXT MASK REVEAL ───
  var maskSection = document.querySelector('.mask-section');
  if (maskSection) {
    gsap.to('.mask-reveal', {
      clipPath: 'inset(0% 0 0 0)',
      ease: 'none',
      scrollTrigger: { trigger: maskSection, start: 'top top', end: '60% bottom', scrub: 0.3 }
    });
    gsap.to('.mask-subtext', {
      opacity: 1, y: 0,
      scrollTrigger: { trigger: maskSection, start: '55% top', end: '70% top', scrub: true }
    });
  }

  // ─── STICKY STACK (Experiences) ───
  var workshopCards = document.querySelectorAll('.workshop-card');
  var previewStates = document.querySelectorAll('.stack-preview-state');
  workshopCards.forEach(function(card) {
    ScrollTrigger.create({
      trigger: card,
      start: 'top 60%',
      end: 'bottom 40%',
      onEnter: function() { activateWorkshop(card.dataset.feature); },
      onEnterBack: function() { activateWorkshop(card.dataset.feature); }
    });
  });
  function activateWorkshop(num) {
    workshopCards.forEach(function(c) { c.classList.toggle('active', c.dataset.feature === num); });
    previewStates.forEach(function(s) { s.classList.toggle('active', s.dataset.state === num); });
  }

  // ─── (Curtain effect removed — What to Expect is now a clean grid) ───

  // ─── KINETIC MARQUEE ───
  document.querySelectorAll('.marquee-row, .hero-marquee-row, .testimonial-row').forEach(function(row) {
    var content = row.querySelector('.marquee-content, .testimonial-content');
    if (!content) return;
    // Clone enough times to ensure seamless looping on any screen width
    var copies = 3;
    for (var c = 0; c < copies; c++) {
      row.appendChild(content.cloneNode(true));
    }
  });

  var scrollVelocity = 0;
  ScrollTrigger.create({
    onUpdate: function(self) { scrollVelocity = Math.abs(self.getVelocity()); }
  });

  document.querySelectorAll('.marquee-row, .hero-marquee-row, .testimonial-row').forEach(function(row) {
    var content = row.querySelector('.marquee-content, .testimonial-content');
    if (!content) return;
    var direction = row.dataset.direction === 'right' ? 1 : -1;
    var speedMult = parseFloat(row.dataset.speed) || 1;
    var baseSpeed = 60;
    var contentWidth = content.offsetWidth;
    var x = direction === -1 ? 0 : -contentWidth;

    function animate() {
      var speed = (baseSpeed + scrollVelocity * 0.1) * speedMult;
      x += direction * -1 * speed / 60;
      if (direction === -1 && x <= -contentWidth) x += contentWidth;
      if (direction === 1 && x >= 0) x -= contentWidth;
      row.style.transform = 'translateX(' + x + 'px)';
      requestAnimationFrame(animate);
    }
    animate();
  });

  // ─── DESIGN ACCORDION ───
  document.querySelectorAll('.design-acc-trigger').forEach(function(trigger) {
    trigger.addEventListener('click', function() {
      var item = trigger.parentElement;
      var body = item.querySelector('.design-acc-body');
      var isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.design-acc-item').forEach(function(el) {
        el.classList.remove('open');
        el.querySelector('.design-acc-body').style.maxHeight = null;
        el.querySelector('.design-acc-trigger').setAttribute('aria-expanded', 'false');
      });

      // Open clicked (if it was closed)
      if (!isOpen) {
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ─── SCROLL FADE-UPS ─── registered at the top, beside the class that hides them.

  // ─── VIOX CRM INTEGRATION ───
  // Same-origin endpoints that carry no credential. This file is served to
  // every visitor, so anything written here is public by definition — the API
  // key lives server-side (SITE_API_KEY) and never reaches the browser.
  var CRM = {
    apiUrl: '/api/public'
  };

  // Newsletter form → CRM
  var nlForm = document.getElementById('newsletterForm');
  if (nlForm) {
    nlForm.addEventListener('submit', function(e) {
      e.preventDefault();
      var email = document.getElementById('newsletterEmail').value;
      var btn = document.getElementById('newsletterBtn');
      btn.textContent = 'Sending...';
      btn.disabled = true;
      fetch(CRM.apiUrl + '/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email })
      }).then(function(res) {
        if (!res.ok) throw new Error('Failed');
        btn.textContent = 'Thank you';
        document.getElementById('newsletterEmail').disabled = true;
        if (window.djToast) window.djToast({
          label: 'You\u2019re on the list',
          message: 'We\u2019ll be in touch when the next collection blooms.'
        });
      }).catch(function() {
        btn.textContent = 'Subscribe';
        btn.disabled = false;
        if (window.djToast) window.djToast({
          type: 'error',
          label: 'Hmm \u2014 try again',
          message: 'We couldn\u2019t reach the studio. Please retry in a moment or email hello@dreamersjoystudio.com.'
        });
      });
    });
  }

  // Booking inquiry form → CRM
  var bkForm = document.getElementById('bookingForm');
  if (bkForm) {
    bkForm.addEventListener('submit', function(e) {
      e.preventDefault();
      var btn = document.getElementById('bookingSubmitBtn');
      var wrap = document.getElementById('bookingFormWrap');
      btn.textContent = 'Sending...';
      btn.disabled = true;

      var firstName = document.getElementById('bkFirstName').value;
      var lastName = document.getElementById('bkLastName').value;
      var email = document.getElementById('bkEmail').value;
      var phone = document.getElementById('bkPhone').value;
      var interest = document.getElementById('bkInterest').value;
      var budget = document.getElementById('bkBudget') ? document.getElementById('bkBudget').value : '';
      var eventDate = document.getElementById('bkDate') ? document.getElementById('bkDate').value : '';
      var message = document.getElementById('bkMessage').value;

      var desc = 'Interest: ' + interest;
      if (budget) desc += ' | Budget: ' + budget;
      if (eventDate) desc += ' | Date: ' + eventDate;
      if (message) desc += ' | ' + message;

      fetch(CRM.apiUrl + '/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: firstName,
          lastName: lastName,
          email: email,
          phone: phone,
          description: desc,
          source: 'web_form'
        })
      }).then(function(res) {
        if (!res.ok) throw new Error('Failed');
        wrap.innerHTML = '<div class="form-success"><h3>Thank You, ' + firstName + '</h3><p>We received your inquiry and will be in touch soon.</p></div>';
        if (window.djToast) window.djToast({
          label: 'Inquiry received',
          message: 'Thank you, ' + firstName + '. We\u2019ll be in touch within two business days.',
          duration: 5200
        });
      }).catch(function() {
        btn.textContent = 'Send Inquiry';
        btn.disabled = false;
        if (window.djToast) window.djToast({
          type: 'error',
          label: 'Inquiry didn\u2019t send',
          message: 'Please try again, or email hello@dreamersjoystudio.com directly.',
          duration: 5200
        });
      });
    });
  }

  // CTA buttons → pre-select interest and scroll to form
  function scrollToBooking(interest) {
    var select = document.getElementById('bkInterest');
    if (select && interest) {
      select.value = interest;
    }
    var booking = document.getElementById('booking');
    if (booking) {
      booking.scrollIntoView({ behavior: 'smooth' });
      setTimeout(function() {
        var firstInput = document.getElementById('bkFirstName');
        if (firstInput) firstInput.focus();
      }, 800);
    }
  }

  // Inquiry CTAs: if inquiry form is on this page → scroll & pre-fill, else → navigate to /inquire
  document.querySelectorAll('a[href="#booking"], a[href="/inquire"]').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      var hasForm = document.getElementById('booking');
      var text = btn.textContent.trim();
      var interestMap = {
        'Request Custom': 'Custom Floral Design',
        'Join the Bloom Circle': 'Floral Subscription',
        'Custom Order': 'Custom Floral Design',
        'Inquire to begin': 'Custom Floral Design',
        'Inquire for a tailored subscription experience': 'Floral Subscription'
      };
      var interest = interestMap[text] || '';
      if (hasForm) {
        e.preventDefault();
        scrollToBooking(interest);
      } else {
        e.preventDefault();
        var url = '/inquire' + (interest ? '?interest=' + encodeURIComponent(interest) : '');
        window.djNavigate ? window.djNavigate(url) : (window.location.href = url);
      }
    });
  });

  // Pre-fill inquiry form from ?interest= on /inquire page (also legacy /booking /contact)
  if (window.location.pathname === '/inquire' || window.location.pathname === '/booking' || window.location.pathname.indexOf('contact') > -1) {
    var p = new URLSearchParams(window.location.search);
    var i = p.get('interest');
    if (i) {
      setTimeout(function() {
        var sel = document.getElementById('bkInterest');
        if (sel) sel.value = i;
      }, 200);
    }
  }

  // Order links → navigate to order page (with transition)
  document.querySelectorAll('a[href="#order"]').forEach(function(btn) {
    if (btn.hasAttribute('data-no-intercept')) return;
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      window.djNavigate ? window.djNavigate('/order') : (window.location.href = '/order');
    });
  });

  // ─── SHOP LIGHTBOX ───

  // ─── THE VALENTINE EDIT ───
  // Opens and closes on dates held in src/lib/valentine.ts and served from
  // /api/public/valentine. The menu link, the home page band and the order form
  // all follow that one answer, so nobody has to be at a desk when it opens.
  //
  // The dates below are only a rough guard so that the other ten months of the
  // year do not spend a request asking. They are not the opening hours.
  var djIsValentine = document.body.getAttribute('data-page') === 'valentine-edit';
  var djValentinePromise = null;
  function djLoadValentine() {
    if (!djValentinePromise) {
      djValentinePromise = fetch('/api/public/valentine')
        .then(function (res) { return res.ok ? res.json() : null; })
        .catch(function (err) {
          console.error('[valentine] could not read the collection status:', err);
          return null;
        });
    }
    return djValentinePromise;
  }

  (function () {
    var now = Date.now();
    var inSeason = now > Date.parse('2027-01-06T00:00:00Z') && now < Date.parse('2027-02-07T00:00:00Z');
    if (!djIsValentine && !inSeason) return;
    djLoadValentine().then(function (v) {
      if (!v) return;
      var note = document.getElementById('valentineStatus');
      if (note) {
        note.textContent =
          v.status === 'open' ? 'Orders are open until Friday, February 5 at 1 PM'
          : v.status === 'before' ? 'Orders open Thursday, January 7'
          : 'Orders are now closed. Thank you.';
      }
      if (v.status !== 'open') return;
      var band = document.getElementById('valentineBand');
      if (band) band.hidden = false;
      document.querySelectorAll('.nav-links a[href="/winter-edit"], .nav-mobile a[href="/winter-edit"]').forEach(function (link) {
        var mobile = link.classList.contains('mobile-link');
        var item = (mobile ? link : link.parentNode).cloneNode(true);
        var a = mobile ? item : item.querySelector('a');
        a.setAttribute('href', '/valentine-edit');
        a.textContent = 'Valentine\u2019s';
        a.classList.toggle('is-active', djIsValentine);
        var from = mobile ? link : link.parentNode;
        from.parentNode.insertBefore(item, from);
        if (!mobile) from.parentNode.classList.add('has-valentine');
      });
    });
  })();

  // ─── THE SPRING EDIT ───
  // Opens on the date held in src/lib/spring.ts and served from
  // /api/public/spring. When it opens, its link joins the menu next to Winter
  // and its band appears on the home page. When winter ends, its link takes
  // Winter's place and the winter section on the home page steps aside.
  //
  // The date below only stops the site asking months early.
  var djIsSpring = document.body.getAttribute('data-page') === 'spring-edit';
  var djSpringClosed = '';
  var djSpringPromise = null;
  if (djIsSpring || Date.now() > Date.parse('2027-03-14T00:00:00Z')) {
    djSpringPromise = fetch('/api/public/spring')
      .then(function (res) { return res.ok ? res.json() : null; })
      .catch(function (err) {
        console.error('[spring] could not read the collection status:', err);
        return null;
      });
    djSpringPromise.then(function (s) {
      if (!s) return;
      if (s.status !== 'open') {
        djSpringClosed = 'Orders open Monday, March 15';
        var note = document.getElementById('springStatus');
        if (note) { note.textContent = djSpringClosed; note.hidden = false; }
        return;
      }
      var band = document.getElementById('springBand');
      if (band) band.hidden = false;
      var winter = document.getElementById('winterSpotlight');
      if (winter && s.winterOver) winter.hidden = true;
      document.querySelectorAll('.nav-links a[href="/winter-edit"], .nav-mobile a[href="/winter-edit"], footer a[href="/winter-edit"]').forEach(function (link) {
        var inFooter = !!link.closest('footer');
        var bare = link.classList.contains('mobile-link');
        if (!s.winterOver) {
          var from = bare ? link : link.parentNode;
          var item = from.cloneNode(true);
          from.parentNode.insertBefore(item, from);
          if (!bare && !inFooter) from.parentNode.classList.add('has-valentine');
          link = bare ? item : item.querySelector('a');
        }
        link.setAttribute('href', '/spring-edit');
        link.textContent = 'Spring Edit';
        if (!inFooter) link.classList.toggle('is-active', djIsSpring);
      });
    });
  }

  // ─── ENCLOSURE CARD PICKER ───
  // Every arrangement goes out with a handwritten card, so the card has to be
  // chosen before payment — the checkout API rejects an order without one.
  //
  // Injected rather than copied into each page's markup: the shop lightbox
  // and the Mother's Day quick-view both take money, and shipping the picker
  // in only one of them is exactly how the Fall Edit ended up with a checkout
  // that failed server-side validation.
  //
  // The list is served from /api/public/occasion-cards so it cannot drift from
  // the one checkout validates against. But an empty dropdown means an empty
  // till — nobody can buy anything — so a failed fetch falls back to this copy
  // rather than taking the shop down. The ids are stable and the server is
  // still the authority; a stale fallback can only ever be rejected, never
  // silently accepted.
  var DJ_FALLBACK_CARDS = [
    { id: 'happy-birthday', label: 'Happy Birthday' },
    { id: 'happy-anniversary', label: 'Happy Anniversary' },
    { id: 'thinking-of-you', label: 'Thinking of You' },
    { id: 'i-love-you', label: 'I Love You' },
    { id: 'get-well-soon', label: 'Get Well Soon' },
    { id: 'congratulations', label: 'Congratulations' },
    { id: 'thank-you', label: 'Thank You' },
    { id: 'with-sympathy', label: 'With Sympathy' },
    { id: 'welcome-baby', label: 'Welcome, Baby' },
    { id: 'happy-mothers-day', label: 'Happy Mother\u2019s Day' },
    { id: 'happy-fathers-day', label: 'Happy Father\u2019s Day' },
    { id: 'happy-valentines', label: 'Happy Valentine\u2019s Day' },
    { id: 'happy-holidays', label: 'Happy Holidays' },
    { id: 'welcome-home', label: 'Welcome Home' },
    { id: 'just-because', label: 'Just Because' },
    { id: 'blank', label: 'No printed occasion \u2014 blank card' }
  ];

  var DJ_FALLBACK_VALENTINE_CARDS = [
    { id: 'happy-valentines', label: 'Happy Valentine\u2019s Day' },
    { id: 'i-love-you', label: 'I Love You' },
    { id: 'xoxo', label: 'XOXO' },
    { id: 'thinking-of-you', label: 'Thinking of You' },
    { id: 'i-appreciate-you', label: 'I Appreciate You' }
  ];
  var DJ_FALLBACK_WINDOWS = [
    { id: 'sat-am', day: 'Saturday, February 13', time: '10 AM to 1 PM' },
    { id: 'sat-pm', day: 'Saturday, February 13', time: '2 to 5 PM' },
    { id: 'sun-am', day: 'Sunday, February 14', time: '10 AM to 1 PM' },
    { id: 'sun-pm', day: 'Sunday, February 14', time: '2 to 5 PM' }
  ];

  var djCardsPromise = null;
  function djLoadCards() {
    if (!djCardsPromise) {
      djCardsPromise = (djIsValentine
        ? djLoadValentine()
        : fetch('/api/public/occasion-cards').then(function (res) { return res.ok ? res.json() : null; }))
        .then(function (data) {
          var cards = data && data.cards;
          if (cards && cards.length) return cards;
          return djIsValentine ? DJ_FALLBACK_VALENTINE_CARDS : DJ_FALLBACK_CARDS;
        })
        .catch(function (err) {
          console.error('[cards] card list unreachable, using the built-in list:', err);
          return DJ_FALLBACK_CARDS;
        });
    }
    return djCardsPromise;
  }

  /**
   * Put a card picker directly above `actionsEl`, or reuse one already in the
   * markup. Returns { select, message } — both may be null if the DOM is not
   * what we expect, and every caller treats that as "cannot sell".
   */
  function djAttachCardPicker(actionsEl, idPrefix) {
    if (!actionsEl || !actionsEl.parentNode) return { select: null, message: null };

    // Adopt a picker already in the page, and delete any duplicates. A page and
    // a script can arrive from different deploys while a CDN catches up, and the
    // failure that caused — two blocks, the populated one hidden behind an empty
    // one whose dropdown held nothing but the placeholder — must not be
    // reachable. The legacy class is matched too, so an older page still heals.
    var found = actionsEl.parentNode.querySelectorAll(
      '[data-dj-cardpick], .shop-lightbox__enclosure, .shop-lightbox__card-note'
    );
    var existing = null;
    for (var i = 0; i < found.length; i++) {
      var node = found[i];
      if (node.className === 'shop-lightbox__card-note') continue;
      if (!existing) { existing = node; continue; }
      if (node.parentNode) node.parentNode.removeChild(node);
    }

    if (!existing) {
      existing = document.createElement('div');
      existing.className = 'shop-lightbox__enclosure';

      var label = document.createElement('p');
      label.className = 'shop-lightbox__sizes-label';
      label.textContent = 'Your handwritten card';

      var sel = document.createElement('select');
      sel.id = idPrefix + 'CardSelect';
      sel.setAttribute('aria-label', 'Choose your card');
      sel.setAttribute('required', 'required');
      var placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.textContent = 'Choose your card';
      sel.appendChild(placeholder);

      var msgLabel = document.createElement('label');
      msgLabel.className = 'shop-lightbox__msg-label';
      msgLabel.setAttribute('for', idPrefix + 'Message');
      msgLabel.textContent = 'Your message';

      var msg = document.createElement('textarea');
      msg.id = idPrefix + 'Message';
      msg.rows = 3;
      msg.maxLength = 240;
      msg.placeholder = 'We’ll write this inside, by hand. Leave it blank for just the card.';

      var note = document.createElement('p');
      note.className = 'shop-lightbox__enclosure-note';
      note.textContent = 'Every arrangement goes out with a card, handwritten by us.';

      // Postcode, not a mileage band. Nobody knows how far they are from
      // Wyckoff; everybody knows their own postcode, and it lets the checkout
      // show one delivery price instead of three guesses.
      var zipLabel = document.createElement('label');
      zipLabel.className = 'shop-lightbox__zip-label';
      zipLabel.setAttribute('for', idPrefix + 'Zip');
      zipLabel.textContent = 'Delivering to which ZIP?';

      var zip = document.createElement('input');
      zip.type = 'text';
      zip.id = idPrefix + 'Zip';
      zip.maxLength = 10;
      zip.setAttribute('inputmode', 'numeric');
      zip.setAttribute('autocomplete', 'postal-code');
      zip.placeholder = '07481';

      var zipNote = document.createElement('p');
      zipNote.className = 'shop-lightbox__zip-note';
      zipNote.id = idPrefix + 'ZipNote';
      zipNote.textContent = djIsValentine
        ? 'Hand delivery is $25, in and around Bergen County.'
        : 'So we can show you the right delivery price.';

      var terms = document.createElement('p');
      terms.className = 'shop-lightbox__terms';
      terms.innerHTML =
        'Made by hand and never identical. We build with what is in season, and ' +
        'substitute like for like in value and tone when a flower is unavailable. ' +
        'Vessel sizes are approximate. <a href="/terms">Read our order terms</a>.';

      existing.appendChild(label);
      existing.appendChild(sel);
      existing.appendChild(msgLabel);
      existing.appendChild(msg);
      existing.appendChild(note);
      existing.appendChild(zipLabel);
      existing.appendChild(zip);
      existing.appendChild(zipNote);
      existing.appendChild(terms);
      actionsEl.parentNode.insertBefore(existing, actionsEl);
    }

    // Stamped so a later pass recognises it regardless of class name.
    existing.setAttribute('data-dj-cardpick', '');

    var select = existing.querySelector('select');
    var message = existing.querySelector('textarea');
    var postcode = existing.querySelector('input[type="text"]');
    var postcodeNote = existing.querySelector('.shop-lightbox__zip-note');

    if (select && !select.getAttribute('data-populated')) {
      select.setAttribute('data-populated', 'true');
      select.setAttribute('data-empty', 'true');
      djLoadCards().then(function (cards) {
        cards.forEach(function (c) {
          var opt = document.createElement('option');
          opt.value = c.id;
          opt.textContent = c.label;
          select.appendChild(opt);
        });
      });
    }

    return { select: select, message: message, zip: postcode, zipNote: postcodeNote };
  }

  // Card click → modal with product details + size selector + Stripe Checkout
  var lightbox = document.getElementById('shopLightbox');
  if (lightbox) {
    var lbImg = document.getElementById('shopLightboxImg');
    var lbCollection = document.getElementById('shopLightboxCollection');
    var lbTitle = document.getElementById('shopLightboxTitle');
    var lbDesc = document.getElementById('shopLightboxDesc');
    var lbSizeList = document.getElementById('shopLightboxSizeList');
    var lbCta = document.getElementById('shopLightboxCta');
    var lbHint = document.getElementById('shopLightboxHint');
    var lbInquire = document.getElementById('shopLightboxInquire');
    var lastTrigger = null;
    var lbSelectedId = null;

    // Name and description: under the picture on a computer, at the head of
    // the form on a phone.
    var lbSheet = lightbox.querySelector('.shop-lightbox__card');
    var lbBody = lightbox.querySelector('.shop-lightbox__body');
    var lbWords = document.createElement('div');
    lbWords.className = 'shop-lightbox__words';
    [lbCollection, lbTitle, lbDesc].forEach(function (el) { lbWords.appendChild(el); });
    var lbNarrow = window.matchMedia('(max-width: 760px)');
    function placeWords() {
      if (lbNarrow.matches) lbBody.insertBefore(lbWords, lbBody.firstChild);
      else lbImg.parentNode.appendChild(lbWords);
    }
    placeWords();
    if (lbNarrow.addEventListener) lbNarrow.addEventListener('change', placeWords);

    // Show each picture whole, whatever its proportions.
    function showPicture(src) {
      lbImg.style.backgroundImage = 'url("' + src + '")';
      var probe = new Image();
      function fit() {
        if (!probe.naturalWidth || lbImg.getAttribute('data-src') !== src) return;
        lbImg.style.setProperty('--shot', probe.naturalWidth + ' / ' + probe.naturalHeight);
        lbSheet.style.setProperty('--shot-col', probe.naturalWidth / probe.naturalHeight > 1.2 ? '1.12fr' : '0.86fr');
      }
      lbImg.setAttribute('data-src', src);
      probe.onload = fit;
      probe.src = src;
      if (probe.complete) fit();
    }
    var lbPicker = djAttachCardPicker(lbCta.parentNode, 'shopLightbox');
    var lbCardSelect = lbPicker.select;
    var lbMessage = lbPicker.message;
    var lbZip = lbPicker.zip;
    var lbZipNote = lbPicker.zipNote;
    if (lbCardSelect) {
      lbCardSelect.addEventListener('change', function () {
        lbCardSelect.setAttribute('data-empty', lbCardSelect.value ? 'false' : 'true');
        refreshCta();
      });
    }

    // The Valentine Edit only: which of the four delivery windows. Sits under
    // the size, and has to be answered before the button opens.
    var lbSlot = null;
    var lbSlotList = null;
    var lbClosed = '';
    function selectSlot(id) {
      lbSlot = id;
      lbSlotList.querySelectorAll('button').forEach(function (b) {
        var on = b.getAttribute('data-slot') === id;
        b.classList.toggle('is-selected', on);
        b.setAttribute('aria-checked', on ? 'true' : 'false');
      });
      refreshCta();
    }
    if (djIsValentine && lbCardSelect) {
      var slotLabel = document.createElement('p');
      slotLabel.className = 'shop-lightbox__sizes-label';
      slotLabel.textContent = 'Delivery day and time';
      lbSlotList = document.createElement('div');
      lbSlotList.className = 'shop-lightbox__slots';
      lbSlotList.setAttribute('role', 'radiogroup');
      lbSlotList.setAttribute('aria-label', 'Delivery day and time');
      var enclosure = lbCardSelect.parentNode;
      enclosure.insertBefore(lbSlotList, enclosure.firstChild);
      enclosure.insertBefore(slotLabel, lbSlotList);
      djLoadValentine().then(function (v) {
        ((v && v.windows) || DJ_FALLBACK_WINDOWS).forEach(function (w) {
          var b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('role', 'radio');
          b.setAttribute('aria-checked', 'false');
          b.setAttribute('data-slot', w.id);
          b.innerHTML = '<span></span><small></small>';
          b.firstChild.textContent = w.day;
          b.lastChild.textContent = w.time;
          b.addEventListener('click', function () { selectSlot(w.id); });
          lbSlotList.appendChild(b);
        });
        if (v && v.status === 'before') lbClosed = 'Orders open Thursday, January 7';
        if (v && v.status === 'closed') lbClosed = 'Orders are now closed';
        refreshCta();
      });
      if (lbZip) lbZip.addEventListener('input', refreshCta);
    }

    if (djIsSpring) {
      djSpringPromise.then(function () {
        lbClosed = djSpringClosed;
        refreshCta();
      });
    }

    // What the chosen size reads as, so the hint can go back to it once the
    // card question is answered rather than leaving a stale instruction under
    // a button that is plainly already enabled.
    var lbSizeSummary = '';

    /** The button opens only when there is both a size and a card. */
    function refreshCta() {
      var haveCard = !lbCardSelect || !!lbCardSelect.value;
      var haveSlot = !lbSlotList || !!lbSlot;
      var haveZip = !lbSlotList || !lbZip || /^\d{5}/.test(lbZip.value.trim());
      lbCta.disabled = !(lbSelectedId && haveCard && haveSlot && haveZip) || !!lbClosed;
      if (lbClosed) {
        lbHint.textContent = lbClosed;
      } else if (!lbSelectedId) {
        lbHint.textContent = 'Select a size to continue';
      } else if (!haveSlot) {
        lbHint.textContent = 'Choose a delivery day and time to continue';
      } else if (!haveCard) {
        lbHint.textContent = 'Choose a card to continue';
      } else if (!haveZip) {
        lbHint.textContent = 'Enter the delivery ZIP to continue';
      } else {
        lbHint.textContent = lbSizeSummary;
      }
    }

    function openLightbox(card) {
      lastTrigger = card;
      lbSelectedId = null;
      lbSizeSummary = '';
      if (lbCardSelect) {
        lbCardSelect.value = '';
        lbCardSelect.setAttribute('data-empty', 'true');
      }
      if (lbMessage) lbMessage.value = '';
      if (lbZip) lbZip.value = '';
      if (lbZipNote && !djIsValentine) lbZipNote.textContent = 'So we can show you the right delivery price.';
      if (lbSlotList) selectSlot(null);
      showPicture(card.getAttribute('data-image'));
      lbCollection.textContent = card.getAttribute('data-collection') || '';
      // Display the palette/collection name as the modal title (size choices below)
      var name = card.getAttribute('data-name') || '';
      // Strip "The <Size> Arrangement — " prefix so title reads as just the palette
      lbTitle.textContent = name.replace(/^The\s+\w+\s+Arrangement\s*[—-]\s*/, '') || name;
      lbDesc.textContent = card.getAttribute('data-desc') || '';

      // Render size options
      var sizes = [];
      try { sizes = JSON.parse(card.getAttribute('data-sizes') || '[]'); } catch (e) { sizes = []; }
      lbSizeList.innerHTML = '';
      // If single-size (bouquet), auto-select it
      var currentId = card.getAttribute('data-arrangement');
      sizes.forEach(function(s) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'shop-lightbox__size-option';
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', 'false');
        btn.setAttribute('data-size-id', s.id);
        btn.innerHTML = '<span class="size-label">' + s.label + '</span>' +
          (s.dim ? '<span class="size-dim">' + s.dim + '</span>' : '') +
          '<span class="size-price">' + s.price + '</span>';
        btn.addEventListener('click', function() {
          lbSizeList.querySelectorAll('.shop-lightbox__size-option').forEach(function(o) {
            o.classList.remove('is-selected');
            o.setAttribute('aria-checked', 'false');
          });
          btn.classList.add('is-selected');
          btn.setAttribute('aria-checked', 'true');
          lbSelectedId = s.id;
          lbSizeSummary = s.label + ' selected \u2014 ' + s.price + (s.dim ? ' \u00b7 ' + s.dim : '');
          refreshCta();
        });
        lbSizeList.appendChild(btn);
        // Pre-select the card's own size (so clicking "Signature" card opens with Signature highlighted)
        if (s.id === currentId) {
          setTimeout(function() { btn.click(); }, 0);
        }
      });
      // If only one size (bouquet), auto-select
      if (sizes.length === 1) {
        setTimeout(function() {
          var only = lbSizeList.querySelector('.shop-lightbox__size-option');
          if (only) only.click();
        }, 0);
      }
      if (sizes.length === 0) {
        // Fallback: no size metadata, use the arrangement id directly
        lbSelectedId = currentId;
        lbSizeSummary = '';
        refreshCta();
      }

      var interest = encodeURIComponent('Custom Floral Design');
      lbInquire.setAttribute('href', '/inquire?interest=' + interest);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      [lbSheet, lbBody, lbImg.parentNode].forEach(function (el) { el.scrollTop = 0; });
    }
    function closeLightbox() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastTrigger) { try { lastTrigger.focus(); } catch(e) {} }
    }
    // Add to Cart → create Stripe Checkout session → redirect
    lbCta.addEventListener('click', function() {
      if (!lbSelectedId) return;
      if (lbCardSelect && !lbCardSelect.value) {
        lbHint.textContent = 'Choose a card to continue';
        lbCardSelect.focus();
        return;
      }
      lbCta.disabled = true;
      lbCta.textContent = 'Redirecting to checkout...';
      fetch('/api/v1/checkout/create-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          arrangement_id: lbSelectedId,
          quantity: 1,
          card_occasion: lbCardSelect ? lbCardSelect.value : '',
          card_message: lbMessage ? lbMessage.value.slice(0, 240) : '',
          delivery_zip: lbZip ? lbZip.value.trim() : '',
          delivery_window: lbSlot || '',
        }),
      })
        .then(function(res) {
          if (res.ok) return res.json();
          // Some refusals carry a sentence written for the customer, such as a
          // ZIP we do not reach. Everything else keeps the general apology.
          return res.json().catch(function () { return {}; }).then(function (body) {
            var err = new Error('checkout failed');
            if (body.show) err.forCustomer = body.error;
            throw err;
          });
        })
        .then(function(data) {
          if (data.url) { window.location.href = data.url; }
          else { throw new Error('no checkout url'); }
        })
        .catch(function(err) {
          console.error('[shop-lightbox] checkout failed:', err);
          lbCta.disabled = false;
          lbCta.textContent = 'Add to Cart';
          if (err.forCustomer) { lbHint.textContent = err.forCustomer; return; }
          if (window.djToast) {
            window.djToast({
              type: 'error',
              label: 'Checkout unavailable',
              message: 'We couldn\u2019t reach the payment server. Please try again or email hello@dreamersjoystudio.com.',
              duration: 6000,
            });
          }
        });
    });

    // Open on card click — but ignore clicks on inner buttons/links
    document.querySelectorAll('.shop-card').forEach(function(card) {
      card.addEventListener('click', function(e) {
        var interactive = e.target.closest('button, a');
        if (interactive) return; // let explicit Order/Inquire button handle it
        openLightbox(card);
      });
      card.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(card);
        }
      });
    });

    // ─── The inline ORDER buttons on each card ───
    // These live in here on purpose. They used to be wired up further down the
    // file, outside this block, behind a `typeof openLightbox === 'function'`
    // guard — and because `openLightbox` is declared inside this block, that
    // guard was never true in strict mode. The button silently did nothing,
    // while clicking the card's image worked. Same handler, correct scope.
    document.querySelectorAll('[data-shop-order]').forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        var card = btn.closest('.shop-card');
        if (card) openLightbox(card);
      });
    });

    // Close triggers
    lightbox.querySelectorAll('[data-shop-close]').forEach(function(el) {
      el.addEventListener('click', closeLightbox);
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
    });
  }


  // ─── GALLERY LIGHTBOX ───
  var galleryLb = document.getElementById('galleryLightbox');
  if (galleryLb) {
    var glImg = document.getElementById('galleryLightboxImg');
    var glCat = document.getElementById('galleryLightboxCat');
    var glLabel = document.getElementById('galleryLightboxLabel');
    var glLastTrigger = null;

    function openGalleryLb(card) {
      glLastTrigger = card;
      var img = card.getAttribute('data-gallery-image');
      var cat = card.getAttribute('data-gallery-cat') || '';
      var label = card.getAttribute('data-gallery-label') || '';
      glImg.style.backgroundImage = 'url("' + img + '")';
      glCat.textContent = cat;
      glLabel.textContent = label;
      galleryLb.classList.add('is-open');
      galleryLb.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    function closeGalleryLb() {
      galleryLb.classList.remove('is-open');
      galleryLb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (glLastTrigger) { try { glLastTrigger.focus(); } catch(e) {} }
    }

    document.querySelectorAll('.gallery-card').forEach(function(card) {
      card.addEventListener('click', function() { openGalleryLb(card); });
      card.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openGalleryLb(card);
        }
      });
    });
    galleryLb.querySelectorAll('[data-gallery-close]').forEach(function(el) {
      el.addEventListener('click', closeGalleryLb);
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && galleryLb.classList.contains('is-open')) closeGalleryLb();
    });
  }

  // ─── MOTHER'S DAY QUICK VIEW MODAL ───
  // Click a palette card → modal with larger image + size selector + Add to Cart.
  // Add to Cart routes to /order?arrangement=<selected-id> which auto-selects
  // the right arrangement in the order flow.
  var mdQv = document.getElementById('mdQuickview');
  if (mdQv) {
    var mdQvImg = document.getElementById('mdQvImg');
    var mdQvTitle = document.getElementById('mdQvTitle');
    var mdQvDesc = document.getElementById('mdQvDesc');
    var mdQvSizeList = document.getElementById('mdQvSizeList');
    var mdQvCta = document.getElementById('mdQvCta');
    var mdQvHint = document.getElementById('mdQvHint');
    var mdQvLastTrigger = null;
    var mdQvSelectedId = null;

    function openMdQv(card) {
      mdQvLastTrigger = card;
      mdQvSelectedId = null;
      mdQvImg.style.backgroundImage = 'url("' + card.getAttribute('data-image') + '")';
      mdQvTitle.textContent = card.getAttribute('data-name') || '';
      mdQvDesc.textContent = card.getAttribute('data-desc') || '';
      // Parse size options and build buttons
      var sizes = [];
      try { sizes = JSON.parse(card.getAttribute('data-sizes') || '[]'); } catch (e) { sizes = []; }
      mdQvSizeList.innerHTML = '';
      sizes.forEach(function(s) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'md-quickview__size-option';
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', 'false');
        btn.setAttribute('data-size-id', s.id);
        btn.innerHTML = '<span class="size-label">' + s.label + '</span>' +
          (s.dim ? '<span class="size-dim">' + s.dim + '</span>' : '') +
          '<span class="size-price">' + s.price + '</span>';
        btn.addEventListener('click', function() {
          // Deselect siblings
          mdQvSizeList.querySelectorAll('.md-quickview__size-option').forEach(function(o) {
            o.classList.remove('is-selected');
            o.setAttribute('aria-checked', 'false');
          });
          btn.classList.add('is-selected');
          btn.setAttribute('aria-checked', 'true');
          mdQvSelectedId = s.id;
          // A size alone is no longer enough — the card gates it too.
          mdQvCta.disabled = !(mdQvCardSelect && mdQvCardSelect.value);
          mdQvHint.textContent = (mdQvCardSelect && !mdQvCardSelect.value)
            ? 'Choose a card to continue'
            : s.label + ' selected \u2014 ' + s.price + (s.dim ? ' \u00b7 ' + s.dim : '');
        });
        mdQvSizeList.appendChild(btn);
      });
      mdQvCta.disabled = true;
      mdQvHint.textContent = 'Select a size to continue';
      mdQv.classList.add('is-open');
      mdQv.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    function closeMdQv() {
      mdQv.classList.remove('is-open');
      mdQv.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (mdQvLastTrigger) { try { mdQvLastTrigger.focus(); } catch(e) {} }
    }

    // Open on palette card click / keyboard activation
    document.querySelectorAll('.md-quickview-trigger').forEach(function(card) {
      card.addEventListener('click', function() { openMdQv(card); });
      card.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openMdQv(card); }
      });
    });

    // Close triggers
    mdQv.querySelectorAll('[data-mdqv-close]').forEach(function(el) {
      el.addEventListener('click', closeMdQv);
    });
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && mdQv.classList.contains('is-open')) closeMdQv();
    });

    // Same picker, same rule: no card, no checkout.
    var mdQvPicker = djAttachCardPicker(mdQvCta.parentNode, 'mdQv');
    var mdQvCardSelect = mdQvPicker.select;
    var mdQvMessage = mdQvPicker.message;
    var mdQvZip = mdQvPicker.zip;
    if (mdQvCardSelect) {
      mdQvCardSelect.addEventListener('change', function() {
        mdQvCardSelect.setAttribute('data-empty', mdQvCardSelect.value ? 'false' : 'true');
        mdQvCta.disabled = !(mdQvSelectedId && mdQvCardSelect.value);
      });
    }

    // CTA → create Stripe Checkout session and redirect to Stripe-hosted checkout
    mdQvCta.addEventListener('click', function() {
      if (!mdQvSelectedId) return;
      if (mdQvCardSelect && !mdQvCardSelect.value) {
        mdQvCardSelect.focus();
        return;
      }
      mdQvCta.disabled = true;
      mdQvCta.textContent = 'Redirecting to checkout...';
      fetch('/api/v1/checkout/create-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          arrangement_id: mdQvSelectedId,
          quantity: 1,
          card_occasion: mdQvCardSelect ? mdQvCardSelect.value : '',
          card_message: mdQvMessage ? mdQvMessage.value.slice(0, 240) : '',
          delivery_zip: mdQvZip ? mdQvZip.value.trim() : '',
        }),
      })
        .then(function(res) {
          if (!res.ok) throw new Error('Checkout session failed');
          return res.json();
        })
        .then(function(data) {
          if (data.url) {
            window.location.href = data.url;
          } else {
            throw new Error('No checkout URL in response');
          }
        })
        .catch(function(err) {
          console.error('[md-quickview] Checkout failed:', err);
          mdQvCta.disabled = false;
          mdQvCta.textContent = 'Add to Cart';
          if (window.djToast) {
            window.djToast({
              type: 'error',
              label: 'Checkout unavailable',
              message: 'We couldn\u2019t reach the payment server. Please try again or email hello@dreamersjoystudio.com.',
              duration: 6000,
            });
          }
        });
    });
  }

  // Flip card Inquire links → navigate to /inquire with private experience pre-selected
  document.querySelectorAll('.flip-link').forEach(function(link) {
    link.style.cursor = 'pointer';
    link.addEventListener('click', function() {
      var hasForm = document.getElementById('booking');
      if (hasForm) {
        scrollToBooking('Private Experience');
      } else {
        var url = '/inquire?interest=' + encodeURIComponent('Private Experience');
        window.djNavigate ? window.djNavigate(url) : (window.location.href = url);
      }
    });
  });

})();