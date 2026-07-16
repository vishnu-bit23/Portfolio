document.addEventListener('DOMContentLoaded', () => {

  /* ==================== MOBILE MENU TOGGLE ==================== */
  const navMenu = document.getElementById('nav-menu');
  const navToggle = document.getElementById('nav-toggle');
  const navClose = document.getElementById('nav-close');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.add('show-menu');
    });
  }

  if (navClose) {
    navClose.addEventListener('click', () => {
      navMenu.classList.remove('show-menu');
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('show-menu');
    });
  });


  /* ==================== PROGRESS BAR & HEADER CHANGE ==================== */
  const scrollIndicator = document.getElementById('scroll-indicator');
  const header = document.querySelector('.header');
  const scrollUp = document.getElementById('scroll-up');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    // 1. Progress Bar
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0) {
      const scrollPercent = (scrollY / totalHeight) * 100;
      scrollIndicator.style.width = `${scrollPercent}%`;
    }

    // 2. Header Blur Class
    if (scrollY >= 50) {
      header.classList.add('header-active');
    } else {
      header.classList.remove('header-active');
    }

    // 3. Scroll Up Floater
    if (scrollY >= 560) {
      scrollUp.classList.add('show-scroll');
    } else {
      scrollUp.classList.remove('show-scroll');
    }
  });


  /* ==================== ACTIVE NAV LINKS LINKER ==================== */
  const sections = document.querySelectorAll('section[id]');
  
  function scrollActiveIndicator() {
    const scrollY = window.scrollY;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 80;
      const sectionId = current.getAttribute('id');
      const activeLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

      if (activeLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          activeLink.classList.add('active-link');
        } else {
          activeLink.classList.remove('active-link');
        }
      }
    });
  }
  window.addEventListener('scroll', scrollActiveIndicator);


  /* ==================== DARK / LIGHT THEME MANAGER ==================== */
  const themeButton = document.getElementById('theme-button');
  const darkThemeClass = 'dark-theme';
  const lightThemeClass = 'light-theme';

  // Check saved theme or system preference
  const selectedTheme = localStorage.getItem('selected-theme');
  const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

  // Initial state setup
  if (selectedTheme === 'light' || (!selectedTheme && systemPrefersLight)) {
    document.body.classList.remove(darkThemeClass);
    document.body.classList.add(lightThemeClass);
  } else {
    document.body.classList.remove(lightThemeClass);
    document.body.classList.add(darkThemeClass);
  }

  // Toggle Theme
  themeButton.addEventListener('click', () => {
    if (document.body.classList.contains(lightThemeClass)) {
      document.body.classList.remove(lightThemeClass);
      document.body.classList.add(darkThemeClass);
      localStorage.setItem('selected-theme', 'dark');
    } else {
      document.body.classList.remove(darkThemeClass);
      document.body.classList.add(lightThemeClass);
      localStorage.setItem('selected-theme', 'light');
    }
  });


  /* ==================== TYPING TEXT EFFECT ==================== */
  const typingTextSpan = document.getElementById('typing-text');
  const occupations = [
    'Full Stack Developer',
    'AI & Data Science Student',
    'Spring Boot Developer',
    'Technology Enthusiast'
  ];
  
  let occupationIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    const currentOccupation = occupations[occupationIndex];
    
    if (isDeleting) {
      charIndex--;
      typingSpeed = 50; // faster backspacing
    } else {
      charIndex++;
      typingSpeed = 100; // normal typing
    }

    typingTextSpan.textContent = currentOccupation.substring(0, charIndex);

    // If fully typed, pause, then start deleting
    if (!isDeleting && charIndex === currentOccupation.length) {
      isDeleting = true;
      typingSpeed = 1800; // pause at full word
    } 
    // If fully deleted, move to next occupation
    else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      occupationIndex = (occupationIndex + 1) % occupations.length;
      typingSpeed = 400; // brief pause before next word
    }

    setTimeout(typeEffect, typingSpeed);
  }

  if (typingTextSpan) {
    typeEffect();
  }


  /* ==================== DYNAMIC SKILLS PROGRESS BARS ==================== */
  const progressBars = document.querySelectorAll('.skill-progress-bar');
  
  // Store target widths from html styles and set width to 0% initially
  progressBars.forEach(bar => {
    const targetWidth = bar.style.width || '80%';
    bar.setAttribute('data-target-width', targetWidth);
    bar.style.width = '0%';
  });

  // Function to animate bars when their section is visible
  function animateSkillBars(cardElement) {
    const barsInCard = cardElement.querySelectorAll('.skill-progress-bar');
    barsInCard.forEach(bar => {
      const target = bar.getAttribute('data-target-width');
      bar.style.width = target;
    });
  }


  /* ==================== SCROLL REVEAL (INTERSECTION OBSERVER) ==================== */
  const revealElements = document.querySelectorAll('.scroll-reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-visible');
        
        // If it's a skill card, trigger its progress bar animation
        if (entry.target.classList.contains('skill-card')) {
          animateSkillBars(entry.target);
        }
        
        // Unobserve after showing to avoid repeat triggers
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12, // element is 12% visible
    rootMargin: '0px 0px -50px 0px' // offset bottom trigger slightly
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });


  /* ==================== INTERACTIVE SKILLS FILTER ==================== */
  const filterButtons = document.querySelectorAll('.skills-filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // 1. Set active class on buttons
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      // 2. Show/Hide Cards
      skillCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.classList.remove('hidden');
          // Re-trigger bar animation if they were filtered back into view
          const bar = card.querySelector('.skill-progress-bar');
          if (bar) {
            const target = bar.getAttribute('data-target-width');
            bar.style.width = target;
          }
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });


  /* ==================== CONTACT FORM VALIDATION & MODAL ==================== */
  const contactForm = document.getElementById('contact-form');
  const contactModal = document.getElementById('contact-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalOkBtn = document.getElementById('modal-ok-btn');

  function openModal() {
    contactModal.classList.add('modal-active');
  }

  function closeModal() {
    contactModal.classList.remove('modal-active');
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Retrieve form values
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();

      // Basic client side email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !subject || !message) {
        alert('Please fill out all fields.');
        return;
      }

      if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
      }

      // Success flow
      openModal();
      contactForm.reset();
    });
  }

  // Close modal listeners
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }
  if (modalOkBtn) {
    modalOkBtn.addEventListener('click', closeModal);
  }
  
  // Close modal if clicked outside
  window.addEventListener('click', (e) => {
    if (e.target === contactModal) {
      closeModal();
    }
  });

});
