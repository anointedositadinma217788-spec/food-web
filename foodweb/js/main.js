// ========== NAVBAR SCROLL ==========
const navbar = document.querySelector('.navbar');
const scrollTop = document.querySelector('.scroll-top');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  scrollTop.classList.toggle('visible', window.scrollY > 400);
});

// ========== HAMBURGER ==========
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger?.classList.remove('active');
    navLinks?.classList.remove('active');
  });
});

// ========== SCROLL TO TOP ==========
scrollTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ========== SCROLL REVEAL ==========
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
  revealObserver.observe(el);
});

// ========== STAGGERED REVEAL ==========
const staggerObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 100);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.stagger').forEach(el => staggerObserver.observe(el));

// ========== ADD TO CART TOAST ==========
function showToast(message = 'Added to cart!') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `✅ ${message}`;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 500);
  }, 2500);
}

document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const card = btn.closest('.food-card');
    const name = card?.querySelector('h3')?.textContent || 'Item';
    showToast(`${name} added to cart!`);

    btn.style.transform = 'rotate(360deg) scale(1.3)';
    setTimeout(() => btn.style.transform = '', 400);
  });
});

// ========== MENU FILTER ==========
const categoryBtns = document.querySelectorAll('.category-btn');
const menuItems = document.querySelectorAll('.menu-item');

categoryBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    categoryBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const category = btn.dataset.category;

    menuItems.forEach((item, i) => {
      const show = category === 'all' || item.dataset.category === category;
      item.style.transition = 'all 0.4s ease';
      item.style.opacity = show ? '1' : '0';
      item.style.transform = show ? 'scale(1)' : 'scale(0.8)';
      item.style.display = show ? 'flex' : 'none';

      if (show) {
        item.style.transitionDelay = `${i * 0.05}s`;
      }
    });
  });
});

// ========== GALLERY LIGHTBOX ==========
const lightbox = document.querySelector('.lightbox');
const lightboxContent = document.querySelector('.lightbox-content');

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const imgSrc = item.dataset.img || item.querySelector('img')?.src;
    if (lightboxContent && imgSrc) {
      lightboxContent.innerHTML = `<img src="${imgSrc}" alt="Gallery Image">`;
    }
    lightbox?.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

document.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

function closeLightbox() {
  lightbox?.classList.remove('active');
  document.body.style.overflow = '';
}

// ========== PARTICLES ==========
function createParticles() {
  const container = document.querySelector('.particles');
  if (!container) return;

  const emojis = ['🍕', '🍔', '🌮', '🍟', '🧁', '🍩', '🍪', '🥗', '🍰', '🍣'];

  for (let i = 0; i < 15; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 15 + 's';
    particle.style.animationDuration = (10 + Math.random() * 20) + 's';
    container.appendChild(particle);
  }
}
createParticles();

// ========== COUNTER ANIMATION ==========
function animateCounters() {
  document.querySelectorAll('.stat-number').forEach(counter => {
    const target = parseInt(counter.dataset.target);
    if (!target) return;

    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.floor(target * eased) + (counter.dataset.suffix || '');
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelector('.stats-row')?.let ||
  document.querySelectorAll('.stat-number').forEach(el => statsObserver.observe(el.closest('.stats-row') || el));

// ========== FORM HANDLING ==========
document.querySelector('.contact-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('Message sent! We\'ll get back to you soon! 🎉');
  e.target.reset();
});

// ========== DELIVERY ORDER ==========
document.querySelectorAll('.order-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    showToast('Order placed! Preparing your food! 🚚');
  });
});

// ========== PAGE LOAD ANIMATION ==========
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  requestAnimationFrame(() => document.body.style.opacity = '1');
});

// ========== MOUSE PARALLAX ON HERO ==========
const hero = document.querySelector('.hero');
const floatingFoods = document.querySelectorAll('.floating-food');

hero?.addEventListener('mousemove', (e) => {
  const rect = hero.getBoundingClientRect();
  const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
  const y = (e.clientY - rect.top - rect.height / 2) / rect.height;

  floatingFoods.forEach((food, i) => {
    const depth = (i + 1) * 0.5;
    food.style.transform = `translate(${x * 20 * depth}px, ${y * 20 * depth}px)`;
  });
});
