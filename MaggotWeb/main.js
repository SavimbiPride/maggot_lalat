/* ============================================================
   MAIN.JS — Rumah Hijau Website Logic
   ============================================================ */

// ── Page Navigation ──────────────────────────────────────────
function showPage(pageName) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Show target page
  const target = document.getElementById('page-' + pageName);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Update nav links
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const activeNav = document.getElementById('nav-' + pageName);
  if (activeNav) activeNav.classList.add('active');

  // Close mobile menu if open
  const navLinks = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  navLinks.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');

  // Trigger animations for visible page
  triggerAnimations();
}

// ── Hamburger Menu ───────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

// ── Navbar Scroll Effect ─────────────────────────────────────
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (window.scrollY > 30) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}, { passive: true });

// ── Gallery Filter ───────────────────────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');
    const items  = document.querySelectorAll('.gallery-item');

    items.forEach(item => {
      if (filter === 'all' || item.getAttribute('data-cat') === filter) {
        item.style.display = 'block';
        item.style.animation = 'fadeInUp 0.4s ease both';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// ── Lightbox ─────────────────────────────────────────────────
function openLightbox(el) {
  const img   = el.querySelector('img');
  const title = el.querySelector('.gallery-overlay-text h4');
  const date  = el.querySelector('.gallery-overlay-text p');

  document.getElementById('lightboxImg').src = img.src.replace('w=600', 'w=1200');
  document.getElementById('lightboxImg').alt = img.alt;
  document.getElementById('lightboxTitle').textContent = title ? title.textContent : '';
  document.getElementById('lightboxDate').textContent  = date  ? date.textContent  : '';

  const lb = document.getElementById('lightbox');
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

// Close lightbox on backdrop click
document.getElementById('lightbox').addEventListener('click', function(e) {
  if (e.target === this) closeLightbox();
});

// Close on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});

// ── FAQ Accordion ─────────────────────────────────────────────
function toggleFaq(btn) {
  const item     = btn.closest('.faq-item');
  const isOpen   = item.classList.contains('open');
  const expanded = !isOpen;

  // Close all
  document.querySelectorAll('.faq-item').forEach(i => {
    i.classList.remove('open');
    i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
  });

  // Open clicked (if it was closed)
  if (expanded) {
    item.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
  }
}

// ── Contact Form ──────────────────────────────────────────────
function handleFormSubmit(e) {
  e.preventDefault();

  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  const btn     = document.getElementById('submitBtn');

  // Basic validation
  const nama  = document.getElementById('nama').value.trim();
  const email = document.getElementById('email').value.trim();
  const pesan = document.getElementById('pesan').value.trim();

  if (!nama || !email || !pesan) {
    showToast('⚠️ Mohon isi semua field wajib (*)');
    return;
  }

  if (!isValidEmail(email)) {
    showToast('⚠️ Format email tidak valid');
    return;
  }

  // Simulate submission
  btn.disabled = true;
  btn.textContent = '⏳ Mengirim...';

  setTimeout(() => {
    form.style.display = 'none';
    success.style.display = 'block';
    showToast('✅ Pesan berhasil dikirim!');
  }, 1400);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ── Toast Notification ────────────────────────────────────────
function showToast(msg) {
  // Remove existing toast
  const existing = document.getElementById('toastNotif');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'toastNotif';
  toast.setAttribute('role', 'alert');
  toast.setAttribute('aria-live', 'assertive');
  toast.style.cssText = `
    position: fixed;
    bottom: 100px;
    right: 24px;
    background: #1f2937;
    color: white;
    padding: .9rem 1.5rem;
    border-radius: 12px;
    font-size: .9rem;
    font-weight: 600;
    font-family: 'Plus Jakarta Sans', sans-serif;
    z-index: 9999;
    box-shadow: 0 8px 32px rgba(0,0,0,.25);
    animation: fadeInUp .4s ease both;
    border-left: 4px solid #22c55e;
  `;
  toast.textContent = msg;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'fadeInUp .3s ease reverse';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ── Counter Animation ─────────────────────────────────────────
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.getAttribute('data-count'));
    const suffix = el.textContent.replace(/\d+/, '').trim();
    const duration = 1800;
    const step  = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current) + suffix;
      if (current >= target) clearInterval(timer);
    }, 16);
  });
}

// ── Intersection Observer for Scroll Animations ───────────────
function triggerAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        entry.target.style.opacity = '1';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.page.active .animate-fadeInUp, .page.active .animate-fadeInLeft, .page.active .animate-fadeInRight').forEach(el => {
    el.style.animationPlayState = 'paused';
    el.style.opacity = '0';
    observer.observe(el);
  });
}

// ── Rating Bar Animation ──────────────────────────────────────
function animateRatingBars() {
  document.querySelectorAll('.rating-bar-fill').forEach(bar => {
    const width = bar.style.width;
    bar.style.width = '0';
    setTimeout(() => {
      bar.style.transition = 'width 1s ease';
      bar.style.width = width;
    }, 200);
  });
}

// ── Init ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Animate hero counters on load
  setTimeout(animateCounters, 600);

  // Trigger page animations
  triggerAnimations();

  // Set first FAQ open
  const firstFaq = document.querySelector('.faq-item');
  if (firstFaq) {
    firstFaq.classList.add('open');
    firstFaq.querySelector('.faq-question').setAttribute('aria-expanded', 'true');
  }

  // Animate rating bars when dokumen page is shown
  const docObserver = new MutationObserver(() => {
    const docPage = document.getElementById('page-dokumen');
    if (docPage && docPage.classList.contains('active')) {
      setTimeout(animateRatingBars, 300);
    }
  });

  document.querySelectorAll('.page').forEach(p => {
    docObserver.observe(p, { attributes: true, attributeFilter: ['class'] });
  });

  // Smooth image loading
  document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    img.style.opacity = '0';
    img.style.transition = 'opacity 0.4s ease';
    img.addEventListener('load', () => {
      img.style.opacity = '1';
    });
    if (img.complete) img.style.opacity = '1';
  });
});
