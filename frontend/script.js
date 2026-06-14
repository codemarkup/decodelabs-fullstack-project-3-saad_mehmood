
'use strict';

const navbar      = document.getElementById('navbar');
const hamburger   = document.getElementById('hamburger');
const mobileMenu  = document.getElementById('mobile-menu');
const navLinks    = document.querySelectorAll('.nav-link, .mobile-link');
const revealEls   = document.querySelectorAll('.reveal');
const statNums    = document.querySelectorAll('.stat-number');
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');
const formSubmit  = document.getElementById('form-submit');

function handleScroll() {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNav();
}

window.addEventListener('scroll', handleScroll, { passive: true });


hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  mobileMenu.classList.toggle('open', isOpen);
  mobileMenu.setAttribute('aria-hidden', !isOpen);
});


mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', closeMobileMenu);
});

function closeMobileMenu() {
  hamburger.classList.remove('open');
  hamburger.setAttribute('aria-expanded', false);
  mobileMenu.classList.remove('open');
  mobileMenu.setAttribute('aria-hidden', true);
}


document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
    closeMobileMenu();
    hamburger.focus();
  }
});



document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return; 

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();

    const navHeight = navbar.offsetHeight;
    const targetY   = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;

    window.scrollTo({ top: targetY, behavior: 'smooth' });

    
    if (mobileMenu.classList.contains('open')) {
      closeMobileMenu();
    }
  });
});


const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
  const scrollY     = window.scrollY;
  const navHeight   = navbar.offsetHeight + 32;
  let   activeId    = null;

  sections.forEach(section => {
    const sectionTop = section.offsetTop - navHeight;
    const sectionH   = section.offsetHeight;
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionH) {
      activeId = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === `#${activeId}`) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}


const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); 
      }
    });
  },
  {
    threshold:  0.12,
    rootMargin: '0px 0px -40px 0px',
  }
);

revealEls.forEach(el => revealObserver.observe(el));


let statsAnimated = false;

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsAnimated) {
        statsAnimated = true;
        animateAllCounters();
        statsObserver.disconnect();
      }
    });
  },
  { threshold: 0.4 }
);

const statsSection = document.getElementById('stats');
if (statsSection) statsObserver.observe(statsSection);

function animateAllCounters() {
  statNums.forEach((el, idx) => {
    const target   = parseFloat(el.dataset.target);
    const suffix   = el.dataset.suffix || '';
    const isFloat  = !Number.isInteger(target);
    const duration = 1800;
    const delay    = idx * 120;

    setTimeout(() => animateCounter(el, target, suffix, duration, isFloat), delay);
  });
}

function animateCounter(el, target, suffix, duration, isFloat) {
  const start    = performance.now();
  const startVal = 0;

  function tick(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = easeOutQuart(progress);
    const current  = startVal + (target - startVal) * eased;

    
    let display;
    if (isFloat) {
      display = current.toFixed(1);
    } else if (target >= 1000) {
      display = Math.floor(current).toLocaleString();
    } else {
      display = Math.floor(current);
    }

    el.textContent = display + suffix;

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      
      el.textContent = isFloat
        ? target.toFixed(1) + suffix
        : (target >= 1000 ? target.toLocaleString() : target) + suffix;
    }
  }

  requestAnimationFrame(tick);
}


function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4);
}



const validationRules = {
  'f-name': {
    validate: v => v.trim().length >= 2,
    message:  'Please enter your first name (at least 2 characters).',
  },
  'f-last': {
    validate: v => v.trim().length >= 2,
    message:  'Please enter your last name (at least 2 characters).',
  },
  'f-email': {
    validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    message:  'Please enter a valid work email address.',
  },
  'f-team': {
    validate: v => v !== '',
    message:  'Please select your team size.',
  },
};


Object.keys(validationRules).forEach(id => {
  const input = document.getElementById(id);
  if (!input) return;

  input.addEventListener('blur', () => validateField(id));
  input.addEventListener('input', () => {
    
    if (input.classList.contains('error')) {
      clearFieldError(id);
    }
  });
});

function validateField(id) {
  const input   = document.getElementById(id);
  const errorEl = document.getElementById(`${id}-error`);
  const rule    = validationRules[id];

  if (!input || !rule) return true;

  const isValid = rule.validate(input.value);

  if (!isValid) {
    input.classList.add('error');
    if (errorEl) errorEl.textContent = rule.message;
    input.setAttribute('aria-invalid', 'true');
    return false;
  } else {
    clearFieldError(id);
    return true;
  }
}

function clearFieldError(id) {
  const input   = document.getElementById(id);
  const errorEl = document.getElementById(`${id}-error`);
  if (input)   { input.classList.remove('error'); input.removeAttribute('aria-invalid'); }
  if (errorEl)   errorEl.textContent = '';
}

function validateAll() {
  const fields  = Object.keys(validationRules);
  const results = fields.map(id => validateField(id));
  return results.every(Boolean);
}


if (contactForm) {
  contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    const isValid = validateAll();
    if (!isValid) {
      
      const firstError = contactForm.querySelector('.error');
      if (firstError) firstError.focus();
      return;
    }

    
    formSubmit.disabled   = true;
    formSubmit.textContent = 'Creating workspace…';

    const formData = {
      name: (document.getElementById('f-name').value + ' ' + document.getElementById('f-last').value).trim(),
      email: document.getElementById('f-email').value,
      subject: document.getElementById('f-team').value,
      message: document.getElementById('f-message').value || ''
    };

    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        
        contactForm.querySelectorAll('.form-group, .form-row, .btn, .form-footnote')
          .forEach(el => { el.style.display = 'none'; });

        formSuccess.removeAttribute('hidden');
        formSuccess.focus();
      } else {
        
        console.error('Submission failed:', data.errors || data.message);
        alert('Submission failed: ' + (data.message || 'Please check your inputs.'));
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('A network error occurred. Please try again later.');
    } finally {
      formSubmit.disabled   = false;
      formSubmit.textContent = 'Create my free workspace';
    }
  });
}



document.querySelectorAll('.btn-primary').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const rect  = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position:absolute;
      width:6px;height:6px;
      background:rgba(255,255,255,.45);
      border-radius:50%;
      pointer-events:none;
      left:${e.clientX - rect.left - 3}px;
      top:${e.clientY - rect.top - 3}px;
      transform:scale(0);
      transition:transform .5s ease, opacity .5s ease;
      opacity:1;
    `;
    
    const pos = getComputedStyle(btn).position;
    if (pos === 'static') btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.appendChild(ripple);

    requestAnimationFrame(() => {
      ripple.style.transform = `scale(${Math.max(btn.offsetWidth, btn.offsetHeight) * 0.5})`;
      ripple.style.opacity   = '0';
    });

    ripple.addEventListener('transitionend', () => ripple.remove());
  });
});



handleScroll();
