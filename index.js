class IndonesiaLanding {
    constructor() {
        this.init();
        this.setupEventListeners();
        this.setupScrollAnimations();
        this.setupParallaxEffect();
        this.setupSmoothScrolling();
        this.setupHeaderScrollEffect();
        this.setupCursorEffects();
    }

    init() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.8s ease-out';
        
        window.addEventListener('load', () => {
            document.body.style.opacity = '1';
        });

        this.createLoadingAnimation();
    }

    createLoadingAnimation() {
        const loader = document.createElement('div');
        loader.className = 'page-loader';
        loader.innerHTML = `
            <div class="loader-content">
                <div class="loader-logo">QWERY</div>
                <div class="loader-progress">
                    <div class="loader-bar"></div>
                </div>
            </div>
        `;
        
        loader.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            transition: opacity 0.8s ease-out;
        `;

        const loaderContent = loader.querySelector('.loader-content');
        loaderContent.style.cssText = `
            text-align: center;
            color: white;
        `;

        const loaderLogo = loader.querySelector('.loader-logo');
        loaderLogo.style.cssText = `
            font-size: 2rem;
            font-weight: bold;
            letter-spacing: 3px;
            margin-bottom: 2rem;
            background: linear-gradient(135deg, #ff6b35 0%, #f7931e 50%, #ffd23f 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        `;

        const loaderProgress = loader.querySelector('.loader-progress');
        loaderProgress.style.cssText = `
            width: 200px;
            height: 4px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 2px;
            overflow: hidden;
        `;

        const loaderBar = loader.querySelector('.loader-bar');
        loaderBar.style.cssText = `
            height: 100%;
            background: linear-gradient(135deg, #ff6b35 0%, #f7931e 50%, #ffd23f 100%);
            border-radius: 2px;
            width: 0%;
            transition: width 0.3s ease-out;
        `;

        document.body.appendChild(loader);

        let progress = 0;
        const progressInterval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(progressInterval);
                setTimeout(() => {
                    loader.style.opacity = '0';
                    setTimeout(() => {
                        document.body.removeChild(loader);
                    }, 800);
                }, 500);
            }
            loaderBar.style.width = progress + '%';
        }, 100);
    }

    setupEventListeners() {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
            });
        });

        const scrollIndicator = document.querySelector('.scroll-indicator');
        if (scrollIndicator) {
            scrollIndicator.addEventListener('click', () => {
                const imageTextSection = document.querySelector('.image-text-section');
                if (imageTextSection) {
                    this.smoothScrollTo(imageTextSection);
                }
            });
        }

        const searchSection = document.querySelector('.search-section');
        if (searchSection) {
            searchSection.addEventListener('click', () => {
                this.openSearchModal();
            });
        }

        document.querySelectorAll('.social-link').forEach(link => {
            link.addEventListener('mouseenter', () => {
                this.animateSocialIcon(link);
            });
        });

        const readMoreLink = document.querySelector('.read-more-link');
        if (readMoreLink) {
            readMoreLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.animateReadMoreLink(readMoreLink);
            });
        }

        const bromoReadMoreLink = document.querySelector('.bromo-read-more');
        if (bromoReadMoreLink) {
            bromoReadMoreLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.animateReadMoreLink(bromoReadMoreLink);
            });
        }

        const cultureReadMoreLink = document.querySelector('.culture-read-more');
        if (cultureReadMoreLink) {
            cultureReadMoreLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.animateReadMoreLink(cultureReadMoreLink);
            });
        }

        this.setupFooterInteractions();

        this.setupBurgerMenu();

        const logo = document.querySelector('.logo h1');
        if (logo) {
            logo.addEventListener('click', () => {
                this.animateLogo(logo);
            });
        }
    }

    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.section, .image-text-section, .bromo-section, .culture-section').forEach(section => {
            section.classList.add('animate-on-scroll');
            observer.observe(section);
        });

        const style = document.createElement('style');
        style.textContent = `
            .animate-on-scroll {
                opacity: 0;
                transform: translateY(50px);
                transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            }
            
            .animate-on-scroll.animate-in {
                opacity: 1;
                transform: translateY(0);
            }
            
            .image-text-section .image-side {
                opacity: 0;
                transform: translateX(-50px);
                transition: all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            }
            
            .image-text-section .text-side {
                opacity: 0;
                transform: translateX(50px);
                transition: all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            }
            
            .image-text-section.animate-in .image-side {
                opacity: 1;
                transform: translateX(0);
            }
            
            .image-text-section.animate-in .text-side {
                opacity: 1;
                transform: translateX(0);
            }
            
            .image-text-section .text-content > * {
                opacity: 0;
                transform: translateY(30px);
                transition: all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            }
            
            .image-text-section.animate-in .text-content > * {
                opacity: 1;
                transform: translateY(0);
            }
            
            .image-text-section.animate-in .text-content .category-line {
                transition-delay: 0.2s;
            }
            
            .image-text-section.animate-in .text-content .category-text {
                transition-delay: 0.3s;
            }
            
            .image-text-section.animate-in .text-content .section-title {
                transition-delay: 0.4s;
            }
            
            .image-text-section.animate-in .text-content .section-description {
                transition-delay: 0.5s;
            }
            
            .image-text-section.animate-in .text-content .read-more-link {
                transition-delay: 0.6s;
            }
            
            .bromo-section .bromo-content > * {
                opacity: 0;
                transform: translateY(40px);
                transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            }
            
            .bromo-section.animate-in .bromo-content > * {
                opacity: 1;
                transform: translateY(0);
            }
            
            .bromo-section.animate-in .bromo-title-section {
                transition-delay: 0.2s;
            }
            
            .bromo-section.animate-in .bromo-headline {
                transition-delay: 0.4s;
            }
            
            .bromo-section.animate-in .bromo-description {
                transition-delay: 0.6s;
            }
            
            .bromo-section.animate-in .bromo-read-more {
                transition-delay: 0.8s;
            }
            
            .culture-section .culture-text-side {
                opacity: 0;
                transform: translateX(-50px);
                transition: all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            }
            
            .culture-section .culture-image-side {
                opacity: 0;
                transform: translateX(50px);
                transition: all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            }
            
            .culture-section.animate-in .culture-text-side {
                opacity: 1;
                transform: translateX(0);
            }
            
            .culture-section.animate-in .culture-image-side {
                opacity: 1;
                transform: translateX(0);
            }
            
            .culture-section .culture-text-content > * {
                opacity: 0;
                transform: translateY(30px);
                transition: all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            }
            
            .culture-section.animate-in .culture-text-content > * {
                opacity: 1;
                transform: translateY(0);
            }
            
            .culture-section.animate-in .culture-text-content .culture-category-line {
                transition-delay: 0.2s;
            }
            
            .culture-section.animate-in .culture-text-content .culture-category-text {
                transition-delay: 0.3s;
            }
            
            .culture-section.animate-in .culture-text-content .culture-title {
                transition-delay: 0.4s;
            }
            
            .culture-section.animate-in .culture-text-content .culture-description {
                transition-delay: 0.5s;
            }
            
            .culture-section.animate-in .culture-text-content .culture-read-more {
                transition-delay: 0.6s;
            }
        `;
        document.head.appendChild(style);
    }

    setupParallaxEffect() {
        const heroBackground = document.querySelector('.hero-background');
        if (!heroBackground) return;

        let ticking = false;

        const updateParallax = () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            heroBackground.style.transform = `translateY(${rate}px)`;
            ticking = false;
        };

        const requestTick = () => {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        };

        window.addEventListener('scroll', requestTick);
    }

    setupSmoothScrolling() {
        this.smoothScrollTo = (target) => {
            const startPosition = window.pageYOffset;
            const distance = targetPosition - startPosition;
            const duration = 1000;
            let start = null;

            const easeInOutCubic = (t) => {
                return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
            };

            const animation = (currentTime) => {
                if (start === null) start = currentTime;
                const timeElapsed = currentTime - start;
                const progress = Math.min(timeElapsed / duration, 1);
                const ease = easeInOutCubic(progress);
                
                window.scrollTo(0, startPosition + distance * ease);
                
                if (timeElapsed < duration) {
                    requestAnimationFrame(animation);
                }
            };

            requestAnimationFrame(animation);
        };
    }

    setupHeaderScrollEffect() {
        const header = document.querySelector('.header');
        let lastScrollY = window.scrollY;
        let ticking = false;

        const updateHeader = () => {
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > 100) {
                header.style.background = 'rgba(26, 26, 26, 0.98)';
                header.style.backdropFilter = 'blur(25px)';
                header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
            } else {
                header.style.background = 'rgba(26, 26, 26, 0.95)';
                header.style.backdropFilter = 'blur(20px)';
                header.style.boxShadow = 'none';
            }

            if (currentScrollY > lastScrollY && currentScrollY > 200) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }

            lastScrollY = currentScrollY;
            ticking = false;
        };

        const requestTick = () => {
            if (!ticking) {
                requestAnimationFrame(updateHeader);
                ticking = true;
            }
        };

        window.addEventListener('scroll', requestTick);
    }

    setupCursorEffects() {
    }

    openSearchModal() {
        // Create search modal
        const modal = document.createElement('div');
        modal.className = 'search-modal';
        modal.innerHTML = `
            <div class="search-modal-content">
                <div class="search-modal-header">
                    <h3>Search Indonesia</h3>
                    <button class="search-modal-close">&times;</button>
                </div>
                <div class="search-modal-body">
                    <input type="text" placeholder="Search destinations, culture, experiences..." class="search-input">
                    <div class="search-suggestions">
                        <div class="suggestion-item">Bali</div>
                        <div class="suggestion-item">Java</div>
                        <div class="suggestion-item">Sumatra</div>
                        <div class="suggestion-item">Culture</div>
                        <div class="suggestion-item">Nature</div>
                    </div>
                </div>
            </div>
        `;

        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            backdrop-filter: blur(10px);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;

        const modalContent = modal.querySelector('.search-modal-content');
        modalContent.style.cssText = `
            background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
            border-radius: 16px;
            padding: 2rem;
            width: 90%;
            max-width: 600px;
            border: 1px solid rgba(255, 255, 255, 0.1);
            transform: scale(0.9);
            transition: transform 0.3s ease;
        `;

        const searchInput = modal.querySelector('.search-input');
        searchInput.style.cssText = `
            width: 100%;
            padding: 1rem;
            background: rgba(255, 255, 255, 0.1);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 8px;
            color: white;
            font-size: 1rem;
            margin-bottom: 1rem;
        `;

        document.body.appendChild(modal);
        
        setTimeout(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'scale(1)';
        }, 10);

        // Focus on input
        setTimeout(() => {
            searchInput.focus();
        }, 300);

        // Close modal
        const closeModal = () => {
            modal.style.opacity = '0';
            modalContent.style.transform = 'scale(0.9)';
            setTimeout(() => {
                document.body.removeChild(modal);
            }, 300);
        };

        modal.querySelector('.search-modal-close').addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeModal();
        });
    }

    animateSocialIcon(link) {
        const icon = link.querySelector('i');
        icon.style.transform = 'rotate(360deg) scale(1.2)';
        icon.style.transition = 'transform 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        
        setTimeout(() => {
            icon.style.transform = 'rotate(0deg) scale(1)';
        }, 600);
    }

    animateLogo(logo) {
        logo.style.transform = 'scale(1.1) rotate(5deg)';
        logo.style.transition = 'transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        
        setTimeout(() => {
            logo.style.transform = 'scale(1) rotate(0deg)';
        }, 300);
    }

    animateReadMoreLink(link) {
        const icon = link.querySelector('i');
        
        // Create ripple effect
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            background: rgba(255, 167, 38, 0.3);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        link.style.position = 'relative';
        link.appendChild(ripple);
        
        // Animate icon
        if (icon) {
            icon.style.transform = 'translateX(8px) scale(1.2)';
            icon.style.transition = 'transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            
            setTimeout(() => {
                icon.style.transform = 'translateX(0) scale(1)';
            }, 300);
        }
        
        // Remove ripple after animation
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
        
        // Add ripple animation CSS
        if (!document.querySelector('#ripple-animation')) {
            const style = document.createElement('style');
            style.id = 'ripple-animation';
            style.textContent = `
                @keyframes ripple {
                    0% {
                        width: 0;
                        height: 0;
                        opacity: 1;
                    }
                    100% {
                        width: 100px;
                        height: 100px;
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    setupFooterInteractions() {
        // Newsletter form submission
        const newsletterForm = document.querySelector('.newsletter-form');
        const emailInput = document.querySelector('.email-input');
        const newsletterButton = document.querySelector('.newsletter-button');
        
        if (newsletterForm && emailInput && newsletterButton) {
            newsletterButton.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleNewsletterSubmission(emailInput);
            });
            
            emailInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.handleNewsletterSubmission(emailInput);
                }
            });
        }

        // CTA button animation
        const ctaButton = document.querySelector('.cta-button');
        if (ctaButton) {
            ctaButton.addEventListener('click', (e) => {
                e.preventDefault();
                this.animateCTAButton(ctaButton);
            });
        }

        // Footer social links animation
        const footerSocialLinks = document.querySelectorAll('.footer-social .social-link');
        footerSocialLinks.forEach(link => {
            link.addEventListener('mouseenter', () => {
                this.animateSocialIcon(link);
            });
        });
    }

    handleNewsletterSubmission(emailInput) {
        const email = emailInput.value.trim();
        
        if (!email) {
            this.showEmailError(emailInput, 'Please enter your email address');
            return;
        }
        
        if (!this.isValidEmail(email)) {
            this.showEmailError(emailInput, 'Please enter a valid email address');
            return;
        }
        
        // Simulate newsletter subscription
        this.showEmailSuccess(emailInput);
        emailInput.value = '';
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    showEmailError(emailInput, message) {
        emailInput.style.borderBottomColor = '#ff4444';
        
        // Create error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'email-error';
        errorDiv.textContent = message;
        errorDiv.style.cssText = `
            color: #ff4444;
            font-size: 0.8rem;
            margin-top: 0.5rem;
            animation: fadeInUp 0.3s ease;
        `;
        
        const form = emailInput.closest('.newsletter-form');
        form.appendChild(errorDiv);
        
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.parentNode.removeChild(errorDiv);
            }
            emailInput.style.borderBottomColor = '';
        }, 3000);
    }

    showEmailSuccess(emailInput) {
        emailInput.style.borderBottomColor = '#4CAF50';
        
        // Create success message
        const successDiv = document.createElement('div');
        successDiv.className = 'email-success';
        successDiv.textContent = 'Thank you for subscribing!';
        successDiv.style.cssText = `
            color: #4CAF50;
            font-size: 0.8rem;
            margin-top: 0.5rem;
            animation: fadeInUp 0.3s ease;
        `;
        
        const form = emailInput.closest('.newsletter-form');
        form.appendChild(successDiv);
        
        setTimeout(() => {
            if (successDiv.parentNode) {
                successDiv.parentNode.removeChild(successDiv);
            }
            emailInput.style.borderBottomColor = '';
        }, 3000);
    }

    animateCTAButton(button) {
        button.style.transform = 'scale(0.95)';
        button.style.transition = 'transform 0.1s ease';
        
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 100);
        
        // Create ripple effect
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        button.style.position = 'relative';
        button.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    }

    setupBurgerMenu() {
        const burgerMenu = document.querySelector('.burger-menu');
        const mobileMenu = document.querySelector('.mobile-menu');
        const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
        const mobileSearch = document.querySelector('.mobile-search');

        if (burgerMenu && mobileMenu) {
            burgerMenu.addEventListener('click', () => {
                burgerMenu.classList.toggle('active');
                mobileMenu.classList.toggle('active');
                
                if (mobileMenu.classList.contains('active')) {
                    document.body.style.overflow = 'hidden';
                } else {
                    document.body.style.overflow = '';
                }
            });

            mobileNavLinks.forEach(link => {
                link.addEventListener('click', () => {
                    burgerMenu.classList.remove('active');
                    mobileMenu.classList.remove('active');
                    document.body.style.overflow = '';
                });
            });

            if (mobileSearch) {
                mobileSearch.addEventListener('click', () => {
                    this.openSearchModal();
                });
            }

            mobileMenu.addEventListener('click', (e) => {
                if (e.target === mobileMenu) {
                    burgerMenu.classList.remove('active');
                    mobileMenu.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
                    burgerMenu.classList.remove('active');
                    mobileMenu.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        }
    }
}

// Initialize the landing page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new IndonesiaLanding();
});

// Add some utility functions
const utils = {
    // Debounce function for performance optimization
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Throttle function for scroll events
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
};

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { IndonesiaLanding, utils };
}
