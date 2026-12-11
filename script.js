/* ==========================================================================
   BALAJI SABUN UDYOG — Interactive Animations, Image Protection & Form Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Preloader & Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById('preloader');
  const yearNow = document.getElementById('yearNow');
  if (yearNow) yearNow.textContent = new Date().getFullYear();

  const hidePreloader = () => {
    if (preloader && !preloader.classList.contains('hidden')) {
      preloader.classList.add('hidden');
    }
  };

  window.addEventListener('load', () => setTimeout(hidePreloader, 300));
  setTimeout(hidePreloader, 1500);

  /* ------------------------------------------------------------------------
     2. Resilient Image Fallback Handler (Ensures Zero Broken Images)
     ------------------------------------------------------------------------ */
  const fallbackSoapPhoto =
    'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=1200&q=80';

  document.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => {
      if (img.src !== fallbackSoapPhoto) {
        img.src = fallbackSoapPhoto;
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. Sticky Glass Navbar & Active Link Tracking
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const pageSections = document.querySelectorAll('main section[id]');

  const onScrollUpdate = () => {
    if (window.scrollY > 45) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    let currentId = 'home';
    const checkPos = window.scrollY + 190;

    pageSections.forEach((sec) => {
      if (checkPos >= sec.offsetTop && checkPos < sec.offsetTop + sec.offsetHeight) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', onScrollUpdate, { passive: true });
  onScrollUpdate();

  /* ------------------------------------------------------------------------
     4. Responsive Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  const setDrawerState = (open) => {
    mobileDrawer.classList.toggle('open', open);
    menuToggle.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      setDrawerState(!mobileDrawer.classList.contains('open'));
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerState(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
        setDrawerState(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. IntersectionObserver Scroll Reveal & Image Curtain Animations
     ------------------------------------------------------------------------ */
  const animatedEls = document.querySelectorAll('.reveal, .img-curtain');

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    animatedEls.forEach((el) => observer.observe(el));
  } else {
    animatedEls.forEach((el) => el.classList.add('visible'));
  }

  /* ------------------------------------------------------------------------
     6. Subtle Parallax Effect for Lifestyle & Inset Visuals
     ------------------------------------------------------------------------ */
  const parallaxNodes = document.querySelectorAll('[data-parallax]');

  if (!prefersReducedMotion && parallaxNodes.length > 0) {
    let ticking = false;

    const runParallax = () => {
      const vh = window.innerHeight;
      parallaxNodes.forEach((node) => {
        const speed = parseFloat(node.dataset.parallax) || 0;
        const rect = node.getBoundingClientRect();
        const offsetFromCenter = rect.top + rect.height / 2 - vh / 2;
        const shift = Math.max(-42, Math.min(42, -offsetFromCenter * speed));
        node.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      });
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(runParallax);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     7. Interactive Product Quick-View Modal
     ------------------------------------------------------------------------ */
  const productModal = document.getElementById('productModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const pModalImg = document.getElementById('pModalImg');
  const pModalCat = document.getElementById('pModalCat');
  const pModalTitle = document.getElementById('pModalTitle');
  const pModalDesc = document.getElementById('pModalDesc');
  const pModalPoints = document.getElementById('pModalPoints');
  const pModalWa = document.getElementById('pModalWa');
  const pModalFill = document.getElementById('pModalFill');

  const closeModal = () => {
    if (!productModal) return;
    productModal.classList.remove('open');
    productModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.btn-explore-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.name || '';
      const category = btn.dataset.category || '';
      const desc = btn.dataset.desc || '';
      const img = btn.dataset.img || fallbackSoapPhoto;
      const points = (btn.dataset.points || '').split('|').filter(Boolean);

      pModalTitle.textContent = name;
      pModalCat.innerHTML = category;
      pModalDesc.textContent = desc;
      pModalImg.src = img;
      pModalImg.alt = name;

      pModalPoints.innerHTML = points.map((pt) => `<li>${pt}</li>`).join('');

      const waMsg = encodeURIComponent(
        `Hello Balaji Sabun Udyog, I would like to enquire about ${name}.`
      );
      pModalWa.href = `https://wa.me/918949979135?text=${waMsg}`;

      productModal.classList.add('open');
      productModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);

  if (pModalFill) {
    pModalFill.addEventListener('click', () => {
      const chosenName = pModalTitle.textContent;
      closeModal();
      const msgBox = document.getElementById('userMessage');
      if (msgBox && !msgBox.value.trim()) {
        msgBox.value = `Hello, I am interested in ${chosenName}. Please share pricing and product details.`;
      }
    });
  }

  if (productModal) {
    productModal.addEventListener('click', (e) => {
      if (e.target === productModal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && productModal.classList.contains('open')) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Contact Form Validation & WhatsApp Hand-off
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  const userName = document.getElementById('userName');
  const userPhone = document.getElementById('userPhone');
  const userMessage = document.getElementById('userMessage');
  const userNameError = document.getElementById('userNameError');
  const userPhoneError = document.getElementById('userPhoneError');
  const userMessageError = document.getElementById('userMessageError');
  const formFeedback = document.getElementById('formFeedback');

  const checkField = (input, errorNode, ruleFn) => {
    const err = ruleFn(input.value.trim());
    errorNode.textContent = err;
    input.classList.toggle('invalid', Boolean(err));
    return !err;
  };

  const validateName = (v) =>
    !v ? 'Please enter your name.' : v.length < 2 ? 'Name must be at least 2 characters.' : '';

  const validatePhone = (v) => {
    if (!v) return 'Please enter your phone number.';
    const digits = v.replace(/\D/g, '');
    return digits.length < 10 || digits.length > 13
      ? 'Please enter a valid 10-digit mobile number.'
      : '';
  };

  const validateMessage = (v) =>
    !v
      ? 'Please enter your message.'
      : v.length < 8
      ? 'Please add a few more details to your message.'
      : '';

  if (contactForm) {
    userName.addEventListener('blur', () => checkField(userName, userNameError, validateName));
    userPhone.addEventListener('blur', () => checkField(userPhone, userPhoneError, validatePhone));
    userMessage.addEventListener('blur', () =>
      checkField(userMessage, userMessageError, validateMessage)
    );

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const okName = checkField(userName, userNameError, validateName);
      const okPhone = checkField(userPhone, userPhoneError, validatePhone);
      const okMsg = checkField(userMessage, userMessageError, validateMessage);

      if (!okName || !okPhone || !okMsg) {
        formFeedback.className = 'form-feedback';
        formFeedback.textContent = '';
        return;
      }

      const nameVal = userName.value.trim();
      const phoneVal = userPhone.value.trim();
      const msgVal = userMessage.value.trim();

      const encoded = encodeURIComponent(
        `Hello Balaji Sabun Udyog,\n\nName: ${nameVal}\nPhone: ${phoneVal}\nMessage: ${msgVal}`
      );

      formFeedback.className = 'form-feedback ok';
      formFeedback.innerHTML = `Thank you, <strong>${nameVal}</strong>. Redirecting to WhatsApp to connect with Aditya Sharma, or call <a href="tel:+918949979135" style="text-decoration:underline;">8949979135</a>.`;

      window.open(`https://wa.me/918949979135?text=${encoded}`, '_blank', 'noopener,noreferrer');
      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     9. Back to Top Smooth Scroll
     ------------------------------------------------------------------------ */
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }
});