// ============================================
// CYBERSECURITY DIGITAL PORTFOLIO
// Interactive JavaScript for smooth UX
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // THEME TOGGLE FUNCTIONALITY
    // ============================================
    const themeToggle = document.getElementById('theme-toggle');
    const themeToggleMobile = document.getElementById('theme-toggle-mobile');
    const html = document.documentElement;

    const profilePhoto = document.getElementById('profile-photo');
    const profileFallback = document.getElementById('profile-fallback');

    if (profilePhoto && profileFallback) {
        const showProfileFallback = () => {
            profilePhoto.hidden = true;
            profileFallback.hidden = false;
        };

        profilePhoto.addEventListener('error', showProfileFallback);
        if (profilePhoto.complete && profilePhoto.naturalWidth === 0) {
            showProfileFallback();
        }
    }

    const statNumbers = document.querySelectorAll('.hero-stat-number[data-count]');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    statNumbers.forEach(stat => {
        const target = Number(stat.dataset.count);
        if (!Number.isFinite(target) || prefersReducedMotion) return;

        const duration = 1000;
        const startTime = performance.now();
        stat.textContent = '0';

        function updateCount(currentTime) {
            const progress = Math.min((currentTime - startTime) / duration, 1);
            stat.textContent = String(Math.floor(target * progress));

            if (progress < 1) {
                requestAnimationFrame(updateCount);
            }
        }

        requestAnimationFrame(updateCount);
    });
    
    // Check for saved theme preference or default to dark
    function getThemePreference() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            return savedTheme;
        }
        // Default to dark theme
        return 'dark';
    }
    
    // Set initial theme
    function setTheme(theme) {
        if (theme === 'dark') {
            html.classList.add('dark');
        } else {
            html.classList.remove('dark');
        }

        localStorage.setItem('theme', theme);
    }
    
    // Initialize theme on page load
    setTheme(getThemePreference());
    
    // Toggle theme function
    function toggleTheme() {
        const currentTheme = html.classList.contains('dark') ? 'dark' : 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        
        // Add animation effect
        document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
    }
    
    // Event listeners for theme toggle buttons
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    if (themeToggleMobile) {
        themeToggleMobile.addEventListener('click', toggleTheme);
    }
    
    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            setTheme(e.matches ? 'dark' : 'light');
        }
    });
    
    // ============================================
    // MOBILE MENU TOGGLE
    // ============================================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            
            // Animate button icon
            const icon = mobileMenuBtn.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Close mobile menu when clicking on a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.add('hidden');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }
    
    // ============================================
    // SMOOTH SCROLL FOR NAVIGATION LINKS
    // ============================================
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for navbar height
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Update active link
                updateActiveLink(targetId);
            }
        });
    });
    
    // ============================================
    // ACTIVE NAVIGATION LINK ON SCROLL
    // ============================================
    function updateActiveLink(targetId) {
        const allNavLinks = document.querySelectorAll('.nav-link');
        allNavLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === targetId) {
                link.classList.add('active');
            }
        });
    }
    
    // Intersection Observer for active navigation highlighting
    const sections = document.querySelectorAll('section[id]');
    
    const observerOptions = {
        root: null,
        rootMargin: '-100px 0px -80% 0px',
        threshold: 0
    };
    
    const sectionObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                updateActiveLink(`#${id}`);
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
    
    // ============================================
    // NAVBAR SCROLL EFFECT
    // ============================================
    const navbar = document.getElementById('navbar');
    const scrollToTopBtn = document.getElementById('scrollToTop');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add shadow on scroll
        if (scrollTop > 20) {
            navbar.classList.add('shadow-xl');
        } else {
            navbar.classList.remove('shadow-xl');
        }
        
        // Show/hide scroll to top button
        if (scrollToTopBtn) {
            if (scrollTop > 300) {
                scrollToTopBtn.classList.remove('opacity-0', 'invisible');
                scrollToTopBtn.classList.add('opacity-100', 'visible');
            } else {
                scrollToTopBtn.classList.add('opacity-0', 'invisible');
                scrollToTopBtn.classList.remove('opacity-100', 'visible');
            }
        }
        
        // Optional: Hide navbar on scroll down, show on scroll up
        /*
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        */
        
        lastScrollTop = scrollTop;
    });
    
    // Scroll to top button click handler
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ============================================
    // SCROLL REVEAL ANIMATIONS
    // ============================================
    const observerOptionsReveal = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const revealObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptionsReveal);
    
    // Observe cards and sections for reveal animation
    const revealElements = document.querySelectorAll('.card');
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    const contactCopyButtons = document.querySelectorAll('.contact-copy-button');
    contactCopyButtons.forEach(button => {
        button.addEventListener('click', async () => {
            const copied = await copyToClipboard(button.dataset.copyValue);
            if (!copied) return;

            button.dataset.originalHtml ||= button.innerHTML;
            button.dataset.originalLabel ||= button.getAttribute('aria-label');
            window.clearTimeout(Number(button.dataset.resetTimeout));
            button.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i><span>Copied!</span>';
            button.setAttribute('aria-label', `Copied ${button.dataset.copyDescription}`);
            button.dataset.resetTimeout = String(window.setTimeout(() => {
                button.innerHTML = button.dataset.originalHtml;
                button.setAttribute('aria-label', button.dataset.originalLabel);
                delete button.dataset.resetTimeout;
            }, 1500));
        });
    });
    
    // ============================================
    // TYPING EFFECT FOR HERO SECTION (Optional)
    // ============================================
    function typingEffect(element, text, speed = 100) {
        let i = 0;
        element.textContent = '';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }
    
    // Uncomment to enable typing effect
    // const heroTitle = document.querySelector('#home h1');
    // if (heroTitle) {
    //     const titleText = heroTitle.textContent;
    //     typingEffect(heroTitle, titleText, 80);
    // }
    
    // ============================================
    // SCROLL TO TOP BUTTON (Optional Enhancement)
    // ============================================
    function createScrollToTopButton() {
        const button = document.createElement('button');
        button.innerHTML = '<i class="fas fa-arrow-up"></i>';
        button.className = 'fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-full shadow-lg hidden items-center justify-center text-dark font-bold z-40 hover:scale-110 transition-all duration-300';
        button.setAttribute('aria-label', 'Scroll to top');
        button.id = 'scroll-to-top';
        
        document.body.appendChild(button);
        
        // Show/hide button based on scroll position
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                button.classList.remove('hidden');
                button.classList.add('flex');
            } else {
                button.classList.add('hidden');
                button.classList.remove('flex');
            }
        });
        
        // Scroll to top on click
        button.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Initialize scroll to top button
    createScrollToTopButton();
    
    const skillTabs = Array.from(document.querySelectorAll('.skills-tab'));
    const skillPanels = Array.from(document.querySelectorAll('.skills-panel'));

    if (skillTabs.length && skillPanels.length) {
        function activateSkillTab(selectedTab, moveFocus = false) {
            skillTabs.forEach(tab => {
                const isSelected = tab === selectedTab;
                tab.setAttribute('aria-selected', String(isSelected));
                tab.tabIndex = isSelected ? 0 : -1;

                const panel = document.getElementById(tab.getAttribute('aria-controls'));
                if (panel) {
                    panel.hidden = !isSelected;
                }
            });

            if (moveFocus) {
                selectedTab.focus();
            }
        }

        skillTabs.forEach(tab => {
            tab.addEventListener('click', () => activateSkillTab(tab));
            tab.addEventListener('keydown', event => {
                const currentIndex = skillTabs.indexOf(tab);
                let nextIndex = currentIndex;

                if (event.key === 'ArrowRight') {
                    nextIndex = (currentIndex + 1) % skillTabs.length;
                } else if (event.key === 'ArrowLeft') {
                    nextIndex = (currentIndex - 1 + skillTabs.length) % skillTabs.length;
                } else if (event.key === 'Home') {
                    nextIndex = 0;
                } else if (event.key === 'End') {
                    nextIndex = skillTabs.length - 1;
                } else {
                    return;
                }

                event.preventDefault();
                activateSkillTab(skillTabs[nextIndex], true);
            });
        });
    }
    
    // ============================================
    // PARTICLES BACKGROUND (Optional - Lightweight)
    // ============================================
    function createParticles() {
        const hero = document.getElementById('home');
        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'absolute inset-0 overflow-hidden pointer-events-none';
        particlesContainer.style.opacity = '0.3';
        
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.className = 'absolute w-1 h-1 bg-primary rounded-full';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animation = `float ${3 + Math.random() * 4}s ease-in-out infinite`;
            particle.style.animationDelay = Math.random() * 2 + 's';
            particlesContainer.appendChild(particle);
        }
        
        hero.appendChild(particlesContainer);
    }
    
    // Add floating animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% {
                transform: translateY(0) translateX(0);
                opacity: 0;
            }
            50% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100px) translateX(${Math.random() * 100 - 50}px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Initialize particles
    createParticles();
    
    // ============================================
    // FORM VALIDATION (if contact form added later)
    // ============================================
    function validateForm(formId) {
        const form = document.getElementById(formId);
        if (!form) return;
        
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const inputs = form.querySelectorAll('input, textarea');
            let isValid = true;
            
            inputs.forEach(input => {
                if (input.hasAttribute('required') && !input.value.trim()) {
                    isValid = false;
                    input.classList.add('border-red-500');
                } else {
                    input.classList.remove('border-red-500');
                }
            });
            
            if (isValid) {
                // Handle form submission
                console.log('Form is valid');
                // Add your form submission logic here
            }
        });
    }
    
    // ============================================
    // PERFORMANCE OPTIMIZATION
    // ============================================
    // Lazy load images if added
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        const lazyImages = document.querySelectorAll('img.lazy');
        lazyImages.forEach(img => imageObserver.observe(img));
    }
    
    // ============================================
    // CONSOLE MESSAGE (Easter Egg)
    // ============================================
    console.log('%c🛡️ Cybersecurity Portfolio', 'color: #00ff9d; font-size: 24px; font-weight: bold;');
    console.log('%cLooking for something? Check out the source code on GitHub!', 'color: #00d4ff; font-size: 14px;');
    console.log('%chttps://github.com/CyberPriyanshu', 'color: #00ff9d; font-size: 12px;');
    
    // ============================================
    // ANALYTICS (Add your analytics code here)
    // ============================================
    // Example: Google Analytics, Plausible, etc.
    
    console.log('✅ Portfolio initialized successfully!');
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Debounce function for performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Copy text using the Clipboard API with a legacy fallback.
async function copyToClipboard(text) {
    if (navigator.clipboard?.writeText) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch {
            // Fall through to the legacy copy method.
        }
    }

    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.setAttribute('readonly', '');
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.select();

    let copied = false;
    try {
        copied = document.execCommand('copy');
    } catch {
        copied = false;
    } finally {
        textArea.remove();
    }
    return copied;
}

// Format date function
function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(date).toLocaleDateString('en-US', options);
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}
