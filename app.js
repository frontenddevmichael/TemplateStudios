<<<<<<< HEAD
/* =========================
   PREMIUM APPLE-STYLE ANIMATIONS
========================= */
// Add this script before closing body tag
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.nav');
    const heroHeight = document.querySelector('.hero').offsetHeight;

    if (window.scrollY > heroHeight - 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});
// Page Loader Class
class PageLoader {
    constructor() {
        this.loader = document.getElementById('pageLoader');
        this.isLoaded = false;
    }

    init() {
        // Show loader immediately
        this.show();

        // Hide loader when page fully loads
        if (document.readyState === 'loading') {
            window.addEventListener('load', () => this.hide());
        } else {
            // Already loaded
            setTimeout(() => this.hide(), 1000);
        }
    }

    show() {
        if (this.loader) {
            this.loader.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        }
    }

    hide() {
        if (this.loader && !this.isLoaded) {
            this.isLoaded = true;
            this.loader.classList.add('hidden');
            document.body.style.overflow = '';

            // Remove loader after fade-out transition
            setTimeout(() => {
                if (this.loader && this.loader.parentNode) {
                    this.loader.remove();
                }
            }, 500);
        }
    }
}

/* =========================
   PREMIUM ANIMATIONS
========================= */
class PremiumAnimations {
    constructor() {
        this.init();
        this.setupObservers();
        this.bindEvents();
    }

    init() {
        this.setInitialStates();
        this.animateHero();
        this.setupNavigation();
        this.setupSmoothScroll();
        this.setupParallax();
    }

    setInitialStates() {
        const elementsToHide = [
            '.About .abouttxt',
            '.About .aboutimg',
            '.Skills h1',
            '.skill',
            '.Contact h1',
            '.Contact > p',
            '.form',
            '.connect',
            '.getinTouch',
            '.socials'
        ];

        elementsToHide.forEach(selector => {
            document.querySelectorAll(selector).forEach(el => {
                if (el) el.classList.add('fade-in-element');
            });
        });

        const aboutTxt = document.querySelector('.About .abouttxt');
        if (aboutTxt) aboutTxt.classList.add('about-content');

        const aboutImg = document.querySelector('.About .aboutimg');
        if (aboutImg) aboutImg.classList.add('about-image');

        document.querySelectorAll('.skill').forEach(skill => {
            skill.classList.add('skill-card');
        });

        document.querySelectorAll('.form > *').forEach((el, index) => {
            el.classList.add('form-element');
            el.style.transitionDelay = `${index * 0.1}s`;
        });

        const contactForm = document.querySelector('.form');
        if (contactForm) contactForm.classList.add('contact-form');

        const footer = document.querySelector('.footer');
        if (footer) footer.classList.add('fade-in-element');
    }

    animateHero() {
        const navBar = document.querySelector('.nav');
        if (navBar) {
            navBar.style.opacity = '0';
            navBar.style.transform = 'translateX(-50%) translateY(-20px)';
            setTimeout(() => {
                navBar.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
                navBar.style.opacity = '1';
                navBar.style.transform = 'translateX(-50%) translateY(0)';
            }, 300);
        }

        const heroTitle = document.querySelector('.herotxt h1');
        const heroSubtitle = document.querySelector('.herotxt h2');
        const heroButtons = document.querySelector('.herobtns');
        const heroScroll = document.querySelector('.scrollanimation');
        const loader = document.querySelector('.loader');

        if (heroTitle) this.animateTextReveal(heroTitle, 0.1);
        if (heroSubtitle) heroSubtitle.classList.add('hero-subtitle');
        if (heroButtons) heroButtons.classList.add('hero-buttons');
        if (heroScroll) heroScroll.classList.add('hero-scroll');
        if (loader) loader.classList.add('loader-container');
    }

    animateTextReveal(element, staggerDelay = 0.05) {
        const words = element.innerText.split(' ');
        element.innerHTML = '';
        element.classList.add('hero-line');
        words.forEach((word, index) => {
            const span = document.createElement('span');
            span.innerText = word + (index < words.length - 1 ? ' ' : '');
            span.style.animationDelay = `${index * staggerDelay}s`;
            element.appendChild(span);
        });
    }

    setupObservers() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -10% 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) this.animateElement(entry.target);
            });
        }, observerOptions);

        const elementsToObserve = document.querySelectorAll(
            '.fade-in-element, .skill-card, .contact-form, .footer'
        );

        elementsToObserve.forEach(el => {
            if (el) observer.observe(el);
        });
    }

    animateElement(element) {
        if (element.classList.contains('skill-card')) {
            const skillCards = document.querySelectorAll('.skill');
            const currentIndex = Array.from(skillCards).indexOf(element);
            setTimeout(() => {
                element.classList.add('animate', 'animated');
            }, currentIndex * 150);
        } else if (element.classList.contains('about-content')) {
            element.classList.add('slide-in');
            setTimeout(() => {
                const aboutImage = document.querySelector('.about-image');
                if (aboutImage) aboutImage.classList.add('slide-in');
            }, 300);
        } else if (element.classList.contains('contact-form') || element.classList.contains('form')) {
            element.classList.add('animated');
            const formElements = element.querySelectorAll('.form-element');
            formElements.forEach((el, index) => {
                setTimeout(() => el.classList.add('show'), index * 100);
            });
            setTimeout(() => {
                const getInTouch = document.querySelector('.getinTouch');
                const socials = document.querySelector('.socials');
                if (getInTouch) {
                    getInTouch.classList.add('animated');
                    getInTouch.style.opacity = '1';
                    getInTouch.style.transform = 'translateY(0)';
                }
                setTimeout(() => {
                    if (socials) {
                        socials.classList.add('animated');
                        socials.style.opacity = '1';
                        socials.style.transform = 'translateY(0)';
                    }
                }, 200);
            }, formElements.length * 100 + 200);
        } else {
            element.classList.add('animated');
        }
    }

    setupNavigation() {
        const nav = document.querySelector('.nav');
        if (!nav) return;

        let lastScrollY = window.scrollY;
        let isScrolling = false;

        document.querySelectorAll('.navLinks a').forEach(link => {
            link.classList.add('nav-link');
        });

        window.addEventListener('scroll', () => {
            if (!isScrolling) {
                requestAnimationFrame(() => {
                    if (window.scrollY > 100) nav.classList.add("scrolled");
                    else nav.classList.remove("scrolled");
                    lastScrollY = window.scrollY;
                    isScrolling = false;
                });
            }
            isScrolling = true;
        });
    }

    setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    const offset = target.getBoundingClientRect().top + window.scrollY - 100;
                    window.scrollTo({ top: offset, behavior: 'smooth' });
                }
            });
        });
    }

    setupParallax() {
        let ticking = false;
        const updateParallax = () => {
            const scrolled = window.scrollY;
            const rate = scrolled * -0.5;

            const loader = document.querySelector('.loader');
            const blob = document.querySelector('.blob');

            if (loader) {
                const baseTransform = window.innerWidth <= 768 ? 'translate(-50%, -50%)' : 'translate(0, 0)';
                loader.style.transform = `${baseTransform} translateY(${rate * 0.3}px)`;
            }

            if (blob) blob.style.transform = `translateY(${rate * 0.2}px)`;

            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        });
    }

    bindEvents() {
        // Button animations
        document.querySelectorAll('.primary, .secondary').forEach(button => {
            button.addEventListener('mouseenter', () => {
                if (window.innerWidth > 768) button.style.transform = 'translateY(-2px) scale(1.02)';
            });
            button.addEventListener('mouseleave', () => button.style.transform = 'translateY(0) scale(1)');
            button.addEventListener('mousedown', () => button.style.transform = 'translateY(0) scale(0.98)');
            button.addEventListener('mouseup', () => {
                if (window.innerWidth > 768) button.style.transform = 'translateY(-2px) scale(1.02)';
            });
        });

        // Skill card hover
        document.querySelectorAll('.skill').forEach(skill => {
            skill.addEventListener('mouseenter', () => {
                if (window.innerWidth > 768) {
                    skill.style.transform = 'translateY(-8px) scale(1.03)';
                    skill.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.3)';
                }
            });
            skill.addEventListener('mouseleave', () => {
                skill.style.transform = 'translateY(0) scale(1)';
                skill.style.boxShadow = '0px 0px 15px 10px #1e1e1e20';
            });
        });

        // Form focus
        document.querySelectorAll('.form input, .form textarea').forEach(field => {
            field.addEventListener('focus', e => e.target.parentElement && (e.target.parentElement.style.transform = 'translateY(-2px)'));
            field.addEventListener('blur', e => e.target.parentElement && (e.target.parentElement.style.transform = 'translateY(0)'));
        });

        // Social links
        document.querySelectorAll('.social-link').forEach(link => {
            link.addEventListener('mouseenter', () => link.style.transform = 'translateY(-3px) scale(1.15) rotate(5deg)');
            link.addEventListener('mouseleave', () => link.style.transform = 'translateY(0) scale(1) rotate(0deg)');
        });

        // Contact item hover
        document.querySelectorAll('.contact-item').forEach(item => {
            item.addEventListener('mouseenter', () => item.style.transform = 'translateX(5px)');
            item.addEventListener('mouseleave', () => item.style.transform = 'translateX(0)');
        });
    }
}

/* =========================
   UTILITY FUNCTIONS
========================= */

function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => { timeout = null; if (!immediate) func(...args); };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func(...args);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

const animatedElements = document.querySelectorAll('.skill-card, .contact-form, .footer');

function isInViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.top <= (window.innerHeight || document.documentElement.clientHeight) && rect.bottom >= 0;
}

function animateOnScroll() {
    animatedElements.forEach(el => { if (el && isInViewport(el)) el.classList.add('animated'); });
}

/* =========================
   INITIALIZE EVERYTHING
========================= */

document.addEventListener('DOMContentLoaded', () => {
    new PageLoader().init();
    new PremiumAnimations();

    // Trigger scroll animations on load
    setTimeout(() => animateOnScroll(), 100);

    // Animate nav links entrance
    const nav = document.querySelector(".navLinks");
    setTimeout(() => { if (nav) nav.classList.add("show"); }, 100);
});

// Handle page visibility
document.addEventListener('visibilitychange', () => {
    document.body.style.animationPlayState = document.hidden ? 'paused' : 'running';
});

// Preload critical animations
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    document.body.style.transform = 'translateY(0)';
    animateOnScroll();
});

// Scroll events
window.addEventListener('scroll', throttle(animateOnScroll, 100));



const themeToggle = document.getElementById('themeToggle');

// Check for saved theme preference
const currentTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', currentTheme);

// Function to update button text
function updateButtonText(theme) {
    if (theme === 'dark') {
        themeToggle.textContent = 'Light Mode';
    } else {
        themeToggle.textContent = 'Dark Mode';
    }
}

// Initialize button text
updateButtonText(currentTheme);

// Theme toggle functionality
themeToggle.addEventListener('click', () => {
    // Add switching class for loading animation
    themeToggle.classList.add('switching');
    themeToggle.textContent = 'Switching...';

    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    // Slight delay for smooth transition
    setTimeout(() => {
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateButtonText(newTheme);

        // Remove switching class
        themeToggle.classList.remove('switching');
    }, 300);
});

// Projects section animation observer
const projectsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Animate title
            const title = entry.target.querySelector('h1');
            if (title) title.classList.add('revealed');

            // Animate description
            const description = entry.target.querySelector('p');
            if (description) description.classList.add('animated');

            // Animate project cards with stagger
            const cards = entry.target.querySelectorAll('.project-card');
            cards.forEach((card, index) => {
                setTimeout(() => {
                    card.classList.add('project-animate');
                }, index * 200);
            });
        }
    });
}, { threshold: 0.3 });

// Observe projects section
const projectsSection = document.querySelector('.Projects');
if (projectsSection) {
    projectsObserver.observe(projectsSection);
}

/* =========================
   EMAILJS INTEGRATION
========================= */

class EmailService {
  constructor() {
    // Initialize EmailJS with your Public Key
    // Get your Public Key from: https://dashboard.emailjs.com/admin/integration
    emailjs.init('_7IBOtdyFrE5WJvHR'); // Replace with your actual public key
    
    this.form = document.getElementById('contactForm');
    this.submitBtn = document.getElementById('submitBtn');
    this.formMessage = document.getElementById('formMessage');
    
    this.init();
  }

  init() {
    if (this.form) {
      this.form.addEventListener('submit', (e) => this.handleSubmit(e));
      this.setupFormValidation();
    }
  }

  setupFormValidation() {
    const inputs = this.form.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
      // Remove error on input
      input.addEventListener('input', () => {
        input.classList.remove('error');
        const errorMsg = input.parentElement.querySelector('.error-message');
        if (errorMsg) errorMsg.style.display = 'none';
      });
      
      // Add real-time validation
      input.addEventListener('blur', () => {
        this.validateField(input);
      });
    });
  }

  validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    if (field.required && !value) {
      isValid = false;
      errorMessage = 'This field is required';
    } else if (field.type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid email address';
      }
    } else if (field.name === 'message' && value.length < 10) {
      isValid = false;
      errorMessage = 'Message should be at least 10 characters';
    }
    
    if (!isValid) {
      field.classList.add('error');
      this.showFieldError(field, errorMessage);
    } else {
      field.classList.remove('error');
      this.hideFieldError(field);
    }
    
    return isValid;
  }

  showFieldError(field, message) {
    let errorElement = field.parentElement.querySelector('.error-message');
    if (!errorElement) {
      errorElement = document.createElement('div');
      errorElement.className = 'error-message';
      field.parentElement.appendChild(errorElement);
    }
    errorElement.textContent = message;
    errorElement.style.display = 'block';
  }

  hideFieldError(field) {
    const errorElement = field.parentElement.querySelector('.error-message');
    if (errorElement) {
      errorElement.style.display = 'none';
    }
  }

  validateForm() {
    let isValid = true;
    const inputs = this.form.querySelectorAll('input[required], textarea[required]');
    
    inputs.forEach(input => {
      if (!this.validateField(input)) {
        isValid = false;
      }
    });
    
    return isValid;
  }

  showMessage(type, text) {
    this.formMessage.textContent = text;
    this.formMessage.className = `form-message ${type} show`;
    this.formMessage.style.display = 'block';
    
    // Auto-hide success message after 5 seconds
    if (type === 'success') {
      setTimeout(() => {
        this.formMessage.classList.remove('show');
        setTimeout(() => {
          this.formMessage.style.display = 'none';
        }, 500);
      }, 5000);
    }
    
    // Scroll to message
    this.formMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  setLoading(state) {
    if (state) {
      this.submitBtn.classList.add('loading');
      this.submitBtn.disabled = true;
    } else {
      this.submitBtn.classList.remove('loading');
      this.submitBtn.disabled = false;
    }
  }

  async handleSubmit(e) {
    e.preventDefault();
    
    // Validate form
    if (!this.validateForm()) {
      this.showMessage('error', 'Please fill in all required fields correctly.');
      return;
    }
    
    // Set loading state
    this.setLoading(true);
    
    try {
      // Prepare template parameters
      const templateParams = {
        from_name: this.form.from_name.value,
        reply_to: this.form.reply_to.value,
        message: this.form.message.value,
        to_name: 'Trust Okoduwa',
        date: new Date().toLocaleString()
      };
      
      // Send email using EmailJS
      // Service ID: Get from EmailJS dashboard > Email Services
      // Template ID: Get from EmailJS dashboard > Email Templates
      const response = await emailjs.send(
        'service_sj8o72q',    // Replace with your EmailJS service ID
        'template_0aq959l',   // Replace with your EmailJS template ID
        templateParams
      );
      
      if (response.status === 200) {
        // Show success message
        this.showMessage('success', 'Message sent successfully! I\'ll get back to you soon.');
        
        // Reset form
        this.form.reset();
        
        // Remove validation styles
        this.form.querySelectorAll('input, textarea').forEach(field => {
          field.classList.remove('error', 'valid');
          this.hideFieldError(field);
        });
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error('EmailJS Error:', error);
      this.showMessage('error', 'Oops! Something went wrong. Please try again or contact me directly via email/WhatsApp.');
    } finally {
      this.setLoading(false);
    }
  }
}

/* =========================
   INITIALIZE EMAIL SERVICE
========================= */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize EmailService when DOM is loaded
  setTimeout(() => {
    const emailService = new EmailService();
    
    // Add to window for debugging if needed
    window.emailService = emailService;
    
    console.log('EmailJS service initialized');
  }, 1000);
});
=======
// ========================================
// TRUST OKODUWA - PORTFOLIO JAVASCRIPT
// ========================================

// Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

// Theme toggle event listener
themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// ========================================
// Contact Form Handling
// ========================================
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Disable submit button and show loader
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');

    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-block';

    // Get form data
    const formData = {
        from_name: document.getElementById('name').value,
        reply_to: document.getElementById('email').value,
        message: document.getElementById('message').value,
    };

    try {
        // Send email using EmailJS
        const response = await emailjs.send(
            'service_id', // Replace with your EmailJS service ID
            'template_id', // Replace with your EmailJS template ID
            formData
        );

        // Show success message
        showMessage('Thanks for reaching out! I\'ll get back to you soon.', 'success');
        contactForm.reset();

    } catch (error) {
        console.error('EmailJS Error:', error);
        showMessage('Oops! Something went wrong. Please try again or email me directly.', 'error');
    } finally {
        // Re-enable submit button
        submitBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
    }
});

function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = 'block';

    // Hide message after 5 seconds
    setTimeout(() => {
        formMessage.style.display = 'none';
    }, 5000);
}

// ========================================
// Smooth Scroll for Navigation Links
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const navHeight = document.querySelector('.nav').offsetHeight;
            const targetPosition = target.offsetTop - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// Navbar Scroll Effect
// ========================================
const nav = document.querySelector('.nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Add shadow on scroll
    if (currentScroll > 50) {
        nav.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        nav.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// ========================================
// Intersection Observer for Animations
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// ========================================
// Project Card Hover Effects
// ========================================
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        projectCards.forEach(otherCard => {
            if (otherCard !== card) {
                otherCard.style.opacity = '0.6';
            }
        });
    });

    card.addEventListener('mouseleave', () => {
        projectCards.forEach(otherCard => {
            otherCard.style.opacity = '1';
        });
    });
});

// ========================================
// Mobile Menu Toggle (if needed in future)
// ========================================
// You can add mobile menu functionality here if needed

console.log('Trust Okoduwa Portfolio - Loaded Successfully ✨');
>>>>>>> 89bcb53 (ui refactor)
