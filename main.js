// ===== Header scroll effect =====
const header = document.getElementById('header');

function handleScroll() {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleScroll, { passive: true });

// ===== Mobile navigation toggle =====
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', function () {
  navToggle.classList.toggle('active');
  navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
navMenu.querySelectorAll('.nav__link').forEach(function (link) {
  link.addEventListener('click', function () {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// ===== Active nav link on scroll =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link:not(.nav__link--cta)');

function updateActiveLink() {
  var scrollY = window.scrollY + 100;

  sections.forEach(function (section) {
    var sectionTop = section.offsetTop;
    var sectionHeight = section.offsetHeight;
    var sectionId = section.getAttribute('id');

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach(function (link) {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + sectionId) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });

// ===== Scroll reveal animation =====
function revealOnScroll() {
  var elements = document.querySelectorAll('.service-card, .team-card, .testimonial-card, .about__feature, .contact__card');
  var windowHeight = window.innerHeight;

  elements.forEach(function (el) {
    var rect = el.getBoundingClientRect();
    if (rect.top < windowHeight - 80) {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }
  });
}

// Set initial state for reveal elements
document.addEventListener('DOMContentLoaded', function () {
  var elements = document.querySelectorAll('.service-card, .team-card, .testimonial-card, .about__feature, .contact__card');
  elements.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  // Trigger once on load
  setTimeout(revealOnScroll, 100);
});

window.addEventListener('scroll', revealOnScroll, { passive: true });

// ===== Form handling =====
var form = document.getElementById('appointmentForm');
if (form) {
  // Set minimum date to today
  var dateInput = document.getElementById('date');
  if (dateInput) {
    var today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  form.addEventListener('submit', function (e) {
    // Netlify handles the form submission via data-netlify attribute
    // This provides a simple success feedback
    var submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;
    }
  });
}

// ===== Smooth scroll for Safari =====
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    var targetId = this.getAttribute('href');
    if (targetId === '#') return;

    var target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      var headerHeight = header.offsetHeight;
      var targetPosition = target.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});
