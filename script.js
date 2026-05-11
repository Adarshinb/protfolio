// script.js - Premium Interactive Portfolio

// ========== LOADING SCREEN ==========
window.addEventListener('load', () => {
  const loadingScreen = document.getElementById('loadingScreen');
  setTimeout(() => {
    loadingScreen.style.opacity = '0';
    setTimeout(() => {
      loadingScreen.style.display = 'none';
    }, 800);
  }, 1500);
});

// ========== GSAP REGISTRATION ==========
gsap.registerPlugin(ScrollTrigger);

// ========== TYPING ANIMATION ==========
const roles = [
  "Full Stack Developer",
  "MERN Stack Trainer",
  "React.js Expert",
  "AI Enthusiast",
  "Python/Django Dev"
];
let roleIndex = 0, charIndex = 0;
const typedSpan = document.getElementById("typed");
let isDeleting = false;

function typeEffect() {
  const currentRole = roles[roleIndex];
  
  if (!isDeleting && charIndex <= currentRole.length) {
    typedSpan.textContent = currentRole.substring(0, charIndex);
    charIndex++;
    setTimeout(typeEffect, 100);
  } else if (isDeleting && charIndex >= 0) {
    typedSpan.textContent = currentRole.substring(0, charIndex);
    charIndex--;
    setTimeout(typeEffect, 50);
  } else if (!isDeleting && charIndex > currentRole.length) {
    isDeleting = true;
    setTimeout(typeEffect, 2000);
  } else if (isDeleting && charIndex < 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeEffect, 300);
  }
}

typeEffect();

// ========== CUSTOM CURSOR ==========
const cursor = document.querySelector('.custom-cursor');
const cursorTrail = document.querySelector('.cursor-trail');

if (window.innerWidth > 1000) {
  document.addEventListener('mousemove', (e) => {
    cursor.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
    cursorTrail.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
  });

  // Hover effect on interactive elements
  const interactiveElements = document.querySelectorAll('a, .btn-primary, .btn-outline, .skill-tile, .premium-project');
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = `scale(1.5)`;
      cursorTrail.style.transform = `scale(1.2)`;
      cursorTrail.style.borderColor = '#c084fc';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = `scale(1)`;
      cursorTrail.style.transform = `scale(1)`;
      cursorTrail.style.borderColor = 'rgba(0, 240, 255, 0.4)';
    });
  });
}

// ========== PARTICLE SYSTEM ==========
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.radius = Math.random() * 2.5;
    this.alpha = Math.random() * 0.5;
    this.vx = (Math.random() - 0.5) * 0.3;
    this.vy = (Math.random() - 0.5) * 0.2;
  }
  
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0, 240, 255, ${this.alpha})`;
    ctx.fill();
  }
  
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0) this.x = canvas.width;
    if (this.x > canvas.width) this.x = 0;
    if (this.y < 0) this.y = canvas.height;
    if (this.y > canvas.height) this.y = 0;
  }
}

for (let i = 0; i < 120; i++) {
  particles.push(new Particle());
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateParticles);
}

animateParticles();

// ========== GSAP SCROLL ANIMATIONS ==========
// Hero section animations
gsap.from('.hero-left', {
  scrollTrigger: {
    trigger: '#home',
    start: 'top 80%',
    toggleActions: 'play none none reverse'
  },
  x: -80,
  opacity: 0,
  duration: 1,
  ease: 'power3.out'
});

gsap.from('.hero-visual', {
  scrollTrigger: {
    trigger: '#home',
    start: 'top 80%',
    toggleActions: 'play none none reverse'
  },
  x: 80,
  opacity: 0,
  duration: 1,
  ease: 'power3.out'
});

// Animate sections on scroll
const sections = ['#about', '#skills', '#projects', '#contact'];
sections.forEach(section => {
  gsap.from(`${section} .glass-panel, ${section} .about-text, ${section} .stats-asym`, {
    scrollTrigger: {
      trigger: section,
      start: 'top 75%',
      toggleActions: 'play none none reverse'
    },
    y: 50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power2.out'
  });
});

// Staggered skill tiles
gsap.from('.skill-tile', {
  scrollTrigger: {
    trigger: '#skills',
    start: 'top 80%',
    toggleActions: 'play none none reverse'
  },
  scale: 0.8,
  opacity: 0,
  stagger: 0.05,
  duration: 0.6,
  ease: 'back.out(0.6)'
});

// Staggered project cards
gsap.from('.premium-project', {
  scrollTrigger: {
    trigger: '#projects',
    start: 'top 75%',
    toggleActions: 'play none none reverse'
  },
  y: 60,
  opacity: 0,
  stagger: 0.15,
  duration: 0.8,
  ease: 'power3.out'
});

// Timeline items animation
gsap.from('.timeline-item', {
  scrollTrigger: {
    trigger: '.timeline-container',
    start: 'top 70%',
    toggleActions: 'play none none reverse'
  },
  x: -40,
  opacity: 0,
  stagger: 0.2,
  duration: 0.7,
  ease: 'power2.out'
});

// Testimonials animation
gsap.from('.testimonial-card', {
  scrollTrigger: {
    trigger: '.testimonials-container',
    start: 'top 70%',
    toggleActions: 'play none none reverse'
  },
  y: 40,
  opacity: 0,
  stagger: 0.15,
  duration: 0.7,
  ease: 'power2.out'
});

// ========== 3D TILT EFFECT ON FLOATING CARD ==========
const floatingCard = document.querySelector('.floating-card-inner');
if (floatingCard && window.innerWidth > 1000) {
  floatingCard.parentElement.addEventListener('mousemove', (e) => {
    const rect = floatingCard.parentElement.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(floatingCard, {
      rotationY: x * 12,
      rotationX: y * -8,
      duration: 0.6,
      ease: 'power2.out'
    });
  });
  
  floatingCard.parentElement.addEventListener('mouseleave', () => {
    gsap.to(floatingCard, {
      rotationY: 3,
      rotationX: 0,
      duration: 0.8,
      ease: 'elastic.out(1, 0.5)'
    });
  });
}

// ========== STAT COUNTER ANIMATION ==========
const statNumbers = document.querySelectorAll('.stat-number[data-count]');

const animateNumber = (element) => {
  const target = parseInt(element.getAttribute('data-count'));
  let current = 0;
  const increment = target / 50;
  const updateNumber = () => {
    current += increment;
    if (current < target) {
      element.textContent = Math.floor(current);
      requestAnimationFrame(updateNumber);
    } else {
      element.textContent = target;
    }
  };
  updateNumber();
};

const observerOptions = {
  threshold: 0.5,
  rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const numberEl = entry.target;
      if (numberEl.getAttribute('data-count')) {
        animateNumber(numberEl);
      }
      observer.unobserve(numberEl);
    }
  });
}, observerOptions);

statNumbers.forEach(stat => observer.observe(stat));

// ========== GITHUB API INTEGRATION ==========
async function fetchGitHubStats() {
  try {
    const response = await fetch('https://api.github.com/users/Adarshinb');
    if (response.ok) {
      const data = await response.json();
      document.getElementById('repoCount').innerText = data.public_repos || '15';
      document.getElementById('followers').innerText = data.followers || '12';
    } else {
      document.getElementById('repoCount').innerText = '18';
      document.getElementById('followers').innerText = '15';
    }
  } catch (error) {
    console.log('GitHub API fallback');
    document.getElementById('repoCount').innerText = '20+';
    document.getElementById('followers').innerText = '18';
  }
}

fetchGitHubStats();

// ========== MOBILE MENU ==========
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    mobileMenu.classList.add('active');
  });
}

if (mobileClose) {
  mobileClose.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
  });
}

document.querySelectorAll('#mobileMenu a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
  });
});

// ========== SMOOTH SCROLLING ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// ========== PARALLAX SCROLL EFFECT ==========
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual) {
    heroVisual.style.transform = `translateY(${scrolled * 0.1}px)`;
  }
});

// ========== HOVER EFFECT ON PROJECT CARDS ==========
const projectCards = document.querySelectorAll('.premium-project');
projectCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    gsap.to(card, {
      scale: 1.02,
      duration: 0.3,
      ease: 'power2.out'
    });
  });
  card.addEventListener('mouseleave', () => {
    gsap.to(card, {
      scale: 1,
      duration: 0.3,
      ease: 'power2.out'
    });
  });
});

// ========== SKILL TILE INTERACTIONS ==========
const skillTiles = document.querySelectorAll('.skill-tile');
skillTiles.forEach(tile => {
  tile.addEventListener('mouseenter', () => {
    const icon = tile.querySelector('i');
    if (icon) {
      gsap.to(icon, {
        scale: 1.2,
        duration: 0.2,
        ease: 'back.out(1)'
      });
    }
  });
  tile.addEventListener('mouseleave', () => {
    const icon = tile.querySelector('i');
    if (icon) {
      gsap.to(icon, {
        scale: 1,
        duration: 0.2
      });
    }
  });
});

// ========== DYNAMIC YEAR IN FOOTER ==========
const footerText = document.querySelector('.footer-text');
if (footerText) {
  const year = new Date().getFullYear();
  footerText.innerHTML = `© ${year} Adarshin B Suresh • Full Stack Developer & MERN Trainer • Futuristic Craftsmanship`;
}

// ========== LANGUAGE BARS ANIMATION ==========
const langBars = document.querySelectorAll('.lang-bar');
langBars.forEach(bar => {
  const width = bar.style.width;
  bar.style.width = '0%';
  
  const observerLang = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          bar.style.width = width;
          bar.style.transition = 'width 1s ease-out';
        }, 200);
        observerLang.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });
  
  observerLang.observe(bar);
});

// ========== PREVENT RIGHT CLICK (Optional - for professionalism) ==========
// Uncomment if needed
// document.addEventListener('contextmenu', (e) => e.preventDefault());

console.log('🚀 Portfolio loaded — Crafted by Adarshin B Suresh');