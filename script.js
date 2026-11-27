/* ============================================================
   Suria Syaputra Margolang — Portfolio Interactions
   ============================================================ */

document.documentElement.classList.add('js');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

/* ---------- Toast ---------- */
const toast = $('#toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

/* ---------- Header & back to top ---------- */
const header = $('#header');
const backToTop = $('#backToTop');

function handleScroll() {
  const scrolled = window.scrollY > 30;
  header.classList.toggle('scrolled', scrolled);
  backToTop.classList.toggle('visible', window.scrollY > 500);
}
window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

/* ---------- Mobile navigation ---------- */
const menuToggle = $('#menuToggle');
const nav = $('#nav');
const navLinks = $$('.nav-link');

function closeMenu() {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Buka menu');
}
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
});
navLinks.forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('click', event => {
  if (!nav.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
});

/* ---------- Active nav on scroll ---------- */
const sections = $$('main section[id]');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
sections.forEach(section => sectionObserver.observe(section));

/* ---------- Scroll reveal ---------- */
const revealTargets = $$('[data-reveal]');
if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  revealTargets.forEach(el => el.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealTargets.forEach(el => revealObserver.observe(el));

  // Stagger children of grids that share the same parent
  $$('.services-grid, .projects-grid, .hero-stats, .about-facts').forEach(group => {
    $$('[data-reveal]', group).forEach((child, index) => {
      child.style.setProperty('--delay', `${Math.min(index, 5) * 80}ms`);
    });
  });
}

/* ---------- Typing effect ---------- */
const typedEl = $('#typed');
const roles = ['Web Developer', 'Frontend Specialist', 'UI Enthusiast', 'Problem Solver', 'Creative Coder'];

if (!prefersReducedMotion && typedEl) {
  let roleIndex = 0;
  let charIndex = roles[0].length;
  let deleting = true;

  function typeLoop() {
    const current = roles[roleIndex];
    if (deleting) {
      charIndex--;
      if (charIndex < 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        charIndex = 0;
      }
    } else {
      charIndex++;
      if (charIndex === current.length) {
        deleting = true;
        return setTimeout(typeLoop, 1800);
      }
    }
    typedEl.textContent = roles[roleIndex].slice(0, charIndex);
    setTimeout(typeLoop, deleting ? 55 : 110);
  }
  setTimeout(typeLoop, 1600);
}

/* ---------- Counters ---------- */
const counters = $$('.counter');
function animateCounter(el) {
  const target = Number(el.dataset.target);
  if (prefersReducedMotion) { el.textContent = target; return; }
  const duration = 1500;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    animateCounter(entry.target);
    observer.unobserve(entry.target);
  });
}, { threshold: 0.6 });
counters.forEach(el => counterObserver.observe(el));

/* ---------- Skill bars ---------- */
const skills = $$('.skill');
const skillObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    $$('.skill', entry.target).forEach((skill, index) => {
      const fill = $('.skill-fill', skill);
      setTimeout(() => { fill.style.width = `${skill.dataset.level}%`; }, index * 90);
    });
    observer.unobserve(entry.target);
  });
}, { threshold: 0.25 });
if ($('#skillBars')) skillObserver.observe($('#skillBars'));

/* ---------- Tech marquee (duplicate for seamless loop) ---------- */
const marqueeTrack = $('#marqueeTrack');
if (marqueeTrack) marqueeTrack.innerHTML += marqueeTrack.innerHTML;

/* ---------- Project filter ---------- */
const filterButtons = $$('.filter-btn');
const projectCards = $$('.project-card');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.toggle('active', btn === button));
    const filter = button.dataset.filter;
    projectCards.forEach(card => {
      const visible = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !visible);
      if (visible) {
        card.style.animation = 'none';
        void card.offsetWidth;
        card.style.animation = 'modalIn .45s var(--ease) both';
        setTimeout(() => { card.style.animation = ''; }, 500);
      }
    });
  });
});

/* ---------- Project modal ---------- */
const modal = $('#projectModal');
const modalPanel = $('.modal-panel', modal);
const modalClose = $('.modal-close', modal);
let lastFocused = null;

function openModal(card) {
  lastFocused = document.activeElement;
  $('#modalTitle').textContent = card.dataset.title;
  $('#modalType').textContent = card.dataset.type;
  $('#modalYear').textContent = card.dataset.year;
  $('#modalRole').textContent = card.dataset.role;
  $('#modalDesc').textContent = card.dataset.desc;
  $('#modalDetail').textContent = card.dataset.detail;
  $('#modalTags').textContent = card.dataset.tags.split(',').join(' · ');

  const modalVisual = $('#modalVisual');
  const modalInitial = $('#modalInitial');
  const modalImage = $('#modalImage');
  const imageSrc = card.dataset.image || '';
  modalInitial.textContent = card.dataset.initial || '';
  modalVisual.className = `modal-visual ${card.dataset.art || ''}`;
  if (imageSrc) {
    modalImage.src = imageSrc;
    modalImage.alt = `Screenshot ${card.dataset.title}`;
    modalImage.hidden = false;
    modalInitial.hidden = true;
  } else {
    modalImage.hidden = true;
    modalImage.removeAttribute('src');
    modalImage.alt = '';
    modalInitial.hidden = false;
  }

  const modalProjectLink = $('#modalProjectLink');
  const projectUrl = card.dataset.url || '';
  if (projectUrl) {
    modalProjectLink.href = projectUrl;
    modalProjectLink.hidden = false;
  } else {
    modalProjectLink.hidden = true;
    modalProjectLink.removeAttribute('href');
  }

  modal.hidden = false;
  document.body.classList.add('modal-open');
  modalPanel.scrollTop = 0;
  modalClose.focus();
}
function closeModal() {
  modal.hidden = true;
  document.body.classList.remove('modal-open');
  if (lastFocused) lastFocused.focus();
}
projectCards.forEach(card => {
  card.addEventListener('click', () => openModal(card));
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openModal(card);
    }
  });
});
$$('[data-close-modal]').forEach(el => el.addEventListener('click', closeModal));
document.addEventListener('keydown', event => {
  if (modal.hidden) return;
  if (event.key === 'Escape') closeModal();
  if (event.key === 'Tab') {
    const focusable = $$('button, a[href], input, textarea', modalPanel);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});

/* ---------- Testimonial slider ---------- */
const slides = $$('.testimonial-card');
const dotsContainer = $('#sliderDots');
let currentSlide = 0;
let sliderTimer;

slides.forEach((_, index) => {
  const dot = document.createElement('button');
  dot.className = `slider-dot${index === 0 ? ' active' : ''}`;
  dot.type = 'button';
  dot.setAttribute('role', 'tab');
  dot.setAttribute('aria-label', `Testimoni ${index + 1}`);
  dot.setAttribute('aria-selected', String(index === 0));
  dot.addEventListener('click', () => { goToSlide(index); restartSlider(); });
  dotsContainer.appendChild(dot);
});
const dots = $$('.slider-dot', dotsContainer);

function goToSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle('is-active', i === currentSlide));
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
    dot.setAttribute('aria-selected', String(i === currentSlide));
  });
}
function restartSlider() {
  clearInterval(sliderTimer);
  if (!prefersReducedMotion) sliderTimer = setInterval(() => goToSlide(currentSlide + 1), 6500);
}
$('#prevSlide').addEventListener('click', () => { goToSlide(currentSlide - 1); restartSlider(); });
$('#nextSlide').addEventListener('click', () => { goToSlide(currentSlide + 1); restartSlider(); });

const slider = $('.testimonial-slider');
slider.addEventListener('mouseenter', () => clearInterval(sliderTimer));
slider.addEventListener('mouseleave', restartSlider);
slider.addEventListener('focusin', () => clearInterval(sliderTimer));
slider.addEventListener('focusout', restartSlider);
restartSlider();

/* ---------- Contact form ---------- */
const form = $('#contactForm');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setError(input, message) {
  const group = input.closest('.form-group');
  group.classList.toggle('invalid', Boolean(message));
  $('.error', group).textContent = message || '';
}

$$('input, textarea', form).forEach(field => {
  field.addEventListener('input', () => {
    if (field.closest('.form-group').classList.contains('invalid')) setError(field, '');
  });
});

form.addEventListener('submit', event => {
  event.preventDefault();
  let valid = true;
  const data = {};

  $$('input, textarea', form).forEach(field => {
    const value = field.value.trim();
    data[field.name] = value;
    let error = '';
    if (!value) error = 'Field ini wajib diisi.';
    else if (field.type === 'email' && !emailPattern.test(value)) error = 'Alamat email tidak valid.';
    else if (field.id === 'message' && value.length < 10) error = 'Pesan minimal 10 karakter.';
    setError(field, error);
    if (error) valid = false;
  });

  if (!valid) {
    showToast('Mohon lengkapi field yang masih kosong.');
    $('.invalid input, .invalid textarea', form)?.focus();
    return;
  }

  const subject = encodeURIComponent(`Portfolio — ${data.subject}`);
  const body = encodeURIComponent(
    `Halo Suria,\n\nSaya ${data.name} (${data.email}) ingin mendiskusikan hal berikut:\n\n${data.message}\n\n—\nDikirim dari portofolio Anda.`
  );
  showToast('Membuka aplikasi email Anda...');
  window.location.href = `mailto:syaputrasuria@gmail.com?subject=${subject}&body=${body}`;
});

/* ---------- Copy email ---------- */
$$('.copy-btn').forEach(button => {
  button.addEventListener('click', async () => {
    const text = button.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Alamat email berhasil disalin!');
    } catch {
      const helper = document.createElement('textarea');
      helper.value = text;
      document.body.appendChild(helper);
      helper.select();
      try { document.execCommand('copy'); showToast('Alamat email berhasil disalin!'); }
      catch { showToast(`Silakan salin manual: ${text}`); }
      helper.remove();
    }
  });
});

/* ---------- Cursor glow ---------- */
if (window.matchMedia('(pointer: fine)').matches && !prefersReducedMotion) {
  const glow = $('.cursor-glow');
  let x = 0, y = 0, scheduled = false;
  window.addEventListener('pointermove', event => {
    x = event.clientX;
    y = event.clientY;
    glow.style.opacity = '1';
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      glow.style.left = `${x}px`;
      glow.style.top = `${y}px`;
      scheduled = false;
    });
  }, { passive: true });
  document.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });
}

/* ---------- Footer year ---------- */
$('#year').textContent = new Date().getFullYear();
