/**
 * Nayandhana Gangadharan - Brand Portfolio Interactions
 * Highly polished, optimized interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Vector Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // DOM Elements
  const navbarWrapper = document.querySelector('.navbar-wrapper');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');
  const menuToggle = document.getElementById('menuToggle');
  const navLinksContainer = document.getElementById('navLinksContainer');
  const cursorGlow = document.getElementById('cursorGlow');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const formSubmitBtn = document.getElementById('formSubmitBtn');

  /* ==========================================================================
     1. NAVIGATION SCROLL STATES & MOBILE MENU
     ========================================================================== */
  
  // Handle shrinking navbar on scroll
  const handleNavbarScroll = () => {
    if (window.scrollY > 50) {
      navbarWrapper.classList.add('scrolled');
    } else {
      navbarWrapper.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleNavbarScroll);
  handleNavbarScroll(); // Initial check

  // Mobile menu toggle
  if (menuToggle && navLinksContainer) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navLinksContainer.classList.toggle('open');
      const icon = menuToggle.querySelector('i');
      if (icon) {
        const isOpen = navLinksContainer.classList.contains('open');
        icon.setAttribute('data-lucide', isOpen ? 'x' : 'menu');
        lucide.createIcons(); // Re-render the toggled icon
      }
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navLinksContainer.contains(e.target) && !menuToggle.contains(e.target)) {
        if (navLinksContainer.classList.contains('open')) {
          navLinksContainer.classList.remove('open');
          const icon = menuToggle.querySelector('i');
          if (icon) {
            icon.setAttribute('data-lucide', 'menu');
            lucide.createIcons();
          }
        }
      }
    });
  }

  // Global smooth scroll transition helper
  window.scrollToSection = (sectionId) => {
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
      const navOffset = window.scrollY > 50 ? 70 : 80;
      const targetPosition = targetSection.offsetTop - navOffset;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
      closeMobileMenu();
    }
  };

  // Close mobile navigation drawer helper
  window.closeMobileMenu = () => {
    if (navLinksContainer && navLinksContainer.classList.contains('open')) {
      navLinksContainer.classList.remove('open');
      const icon = menuToggle.querySelector('i');
      if (icon) {
        icon.setAttribute('data-lucide', 'menu');
        lucide.createIcons();
      }
    }
  };

  // Highlight active link based on scroll section coordinates
  const highlightActiveLink = () => {
    let scrollPosition = window.scrollY + 120; // offset parameter

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };
  window.addEventListener('scroll', highlightActiveLink);
  highlightActiveLink();

  /* ==========================================================================
     2. GLOBAL CURSOR GLOW FOLLOW EFFECT
     ========================================================================== */
  if (cursorGlow) {
    let cursorX = 0;
    let cursorY = 0;
    let currentX = 0;
    let currentY = 0;

    // Detect mouse positioning coordinates
    document.addEventListener('mousemove', (e) => {
      cursorX = e.clientX;
      cursorY = e.clientY;
      cursorGlow.style.opacity = '1';
    });

    // Handle cursor moving off layout
    document.addEventListener('mouseleave', () => {
      cursorGlow.style.opacity = '0';
    });

    // Smooth easing interpolation for glow coordinates (Lerp)
    const updateGlowPosition = () => {
      const dx = cursorX - currentX;
      const dy = cursorY - currentY;
      
      currentX += dx * 0.1; // 10% interpolation factor
      currentY += dy * 0.1;

      cursorGlow.style.transform = `translate3d(${currentX - 250}px, ${currentY - 250}px, 0)`;
      requestAnimationFrame(updateGlowPosition);
    };
    updateGlowPosition();
  }

  /* ==========================================================================
     3. INTERSECTION OBSERVER FOR SCROLL REVEALS
     ========================================================================== */
  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target); // Animate once
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    root: null, // Viewport relative
    threshold: 0.15, // trigger when 15% visible
    rootMargin: '0px 0px -50px 0px'
  });

  const revealElements = document.querySelectorAll('.scroll-reveal');
  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  /* ==========================================================================
     4. PREMIUM CARD 3D TILT EFFECT
     ========================================================================== */
  const tiltElements = document.querySelectorAll('.hover-tilt');

  tiltElements.forEach(element => {
    element.addEventListener('mousemove', (e) => {
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left; // Mouse relative X coordinate inside card
      const y = e.clientY - rect.top;  // Mouse relative Y coordinate inside card
      
      const width = rect.width;
      const height = rect.height;
      
      // Calculate tilt angles (limit ranges to max 8deg for high-end control)
      const rotateX = ((y / height) - 0.5) * -12; // tilt down on top, tilt up on bottom
      const rotateY = ((x / width) - 0.5) * 12;   // tilt right on right, tilt left on left
      
      element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      element.style.transition = 'transform 0.05s ease-out';
    });

    element.addEventListener('mouseleave', () => {
      element.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      element.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
    });
  });

  /* ==========================================================================
     5. CONTACT FORM MOCK SUBMISSION HANDLER
     ========================================================================== */
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Block double submissions
      formSubmitBtn.disabled = true;
      const btnOriginalHtml = formSubmitBtn.innerHTML;
      formSubmitBtn.innerHTML = `Sending... <i data-lucide="loader" class="btn-icon-right animate-spin"></i>`;
      if (typeof lucide !== 'undefined') lucide.createIcons();

      // Collect data variables
      const nameVal = document.getElementById('formName').value;
      const emailVal = document.getElementById('formEmail').value;
      const subjectVal = document.getElementById('formSubject').value;
      const messageVal = document.getElementById('formMessage').value;

      // Mock processing delay (1.5s)
      setTimeout(() => {
        // Reset states
        formSubmitBtn.disabled = false;
        formSubmitBtn.innerHTML = btnOriginalHtml;
        if (typeof lucide !== 'undefined') lucide.createIcons();

        // Successful validation response
        formStatus.textContent = `Thank you, ${nameVal}! Your message has been sent successfully. I will get back to you shortly.`;
        formStatus.className = 'form-status success';
        
        // Reset fields
        contactForm.reset();

        // Remove feedback status after 5s
        setTimeout(() => {
          formStatus.textContent = '';
          formStatus.className = 'form-status';
        }, 5000);

      }, 1500);
    });
  }

  /* ==========================================================================
     6. PRINT RESUME ROUTINES
     ========================================================================== */
  window.triggerResumePrint = (e) => {
    if (e) e.preventDefault();
    
    // Add brief animation or print log
    console.log("Routing page print optimization state...");
    window.print();
  };
});
