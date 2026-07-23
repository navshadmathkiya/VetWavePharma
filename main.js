// ===============================
// MOBILE MENU TOGGLE
// ===============================
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navbar = document.querySelector('.navbar');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navbar.classList.toggle('mobile-active');
            this.classList.toggle('active');
        });
    }
});

// ===============================
// CONTACT FORM VALIDATION & SUBMISSION
// ===============================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const formData = {
            firstName: document.getElementById('firstName').value.trim(),
            lastName: document.getElementById('lastName').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            company: document.getElementById('company').value.trim(),
            inquiryType: document.getElementById('inquiryType').value,
            message: document.getElementById('message').value.trim(),
            newsletter: document.getElementById('newsletter').checked,
            terms: document.getElementById('terms').checked
        };
        
        // Validation
        if (!formData.terms) {
            showFormMessage('Please accept the terms and conditions', 'error');
            return;
        }
        
        if (!validateEmail(formData.email)) {
            showFormMessage('Please enter a valid email address', 'error');
            return;
        }
        
        if (!validatePhone(formData.phone)) {
            showFormMessage('Please enter a valid phone number', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(function() {
            // In real implementation, send data to server using fetch/axios
            // For now, just show success message
            
            console.log('Form Data:', formData);
            
            // Show success message
            showFormMessage('Thank you! Your message has been sent successfully. We will get back to you within 24 hours.', 'success');
            
            // Reset form
            contactForm.reset();
            
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Email Marketing Integration Point
            if (formData.newsletter) {
                // In real implementation, add email to newsletter list
                console.log('Email subscribed to newsletter:', formData.email);
            }
            
            // Google Analytics Event Tracking (if GA is configured)
            if (typeof gtag !== 'undefined') {
                gtag('event', 'form_submission', {
                    'event_category': 'Contact',
                    'event_label': formData.inquiryType,
                    'value': 1
                });
            }
            
        }, 1500);
    });
}

// ===============================
// FORM VALIDATION HELPERS
// ===============================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\d\s\+\-\(\)]+$/;
    return phone.length >= 10 && re.test(phone);
}

function showFormMessage(message, type) {
    const formMessage = document.getElementById('formMessage');
    if (formMessage) {
        formMessage.textContent = message;
        formMessage.className = 'form-message ' + type;
        
        // Auto-hide after 5 seconds
        setTimeout(function() {
            formMessage.className = 'form-message';
        }, 5000);
        
        // Scroll to message
        formMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// ===============================
// PRODUCT FILTER (Products Page)
// ===============================
const filterButtons = document.querySelectorAll('.filter-btn');

if (filterButtons.length > 0) {
    filterButtons.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(function(b) {
                b.classList.remove('active');
            });
            this.classList.add('active');
            
            // Filter products
            const productItems = document.querySelectorAll('.product-item');
            
            productItems.forEach(function(item) {
                if (filter === 'all') {
                    item.style.display = 'block';
                } else {
                    const category = item.getAttribute('data-category');
                    if (category === filter) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                }
            });
            
            // Scroll to products
            const productsSection = document.querySelector('.products-section');
            if (productsSection) {
                productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// ===============================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ===============================
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Skip if href is just "#"
        if (href === '#') {
            e.preventDefault();
            return;
        }
        
        const target = document.querySelector(href);
        
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===============================
// HEADER SCROLL EFFECT
// ===============================
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        header.classList.remove('scroll-up');
        return;
    }
    
    if (currentScroll > lastScroll && !header.classList.contains('scroll-down')) {
        // Scrolling down
        header.classList.remove('scroll-up');
        header.classList.add('scroll-down');
    } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
        // Scrolling up
        header.classList.remove('scroll-down');
        header.classList.add('scroll-up');
    }
    
    lastScroll = currentScroll;
});

// ===============================
// STATS COUNTER ANIMATION (Optional)
// ===============================
function animateCounter(element, target, duration) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(function() {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

// Trigger counter animation when stats section is visible
const statsSection = document.querySelector('.stats');
if (statsSection) {
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const statNumbers = document.querySelectorAll('.stat-number');
                statNumbers.forEach(function(stat) {
                    const target = parseInt(stat.textContent);
                    if (!isNaN(target)) {
                        animateCounter(stat, target, 2000);
                    }
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(statsSection);
}

// ===============================
// FORM FIELD INTERACTIONS
// ===============================
const formInputs = document.querySelectorAll('.form-group input, .form-group textarea, .form-group select');

formInputs.forEach(function(input) {
    // Add filled class when input has value
    input.addEventListener('blur', function() {
        if (this.value.trim() !== '') {
            this.classList.add('filled');
        } else {
            this.classList.remove('filled');
        }
    });
    
    // Check on page load
    if (input.value.trim() !== '') {
        input.classList.add('filled');
    }
});

// ===============================
// CONSOLE MESSAGE
// ===============================
console.log('%c VetWave Pharma ', 'background: #0f4c3a; color: #7ed957; font-size: 20px; padding: 10px;');
console.log('%c Quality Animal Healthcare Solutions ', 'background: #7ed957; color: #0f4c3a; font-size: 14px; padding: 5px;');
console.log('Website developed for educational purposes - Digital Marketing Practical Project');

// ===============================
// EXPORT FOR TESTING (Optional)
// ===============================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validateEmail,
        validatePhone
    };
}


// ===============================
// NEWSLETTER FORM SUBMISSION
// ===============================
const newsletterForm = document.getElementById('newsletterForm');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('newsEmail').value.trim();
        const interests = [];
        
        // Get selected interests
        document.querySelectorAll('input[name="interests"]:checked').forEach(function(checkbox) {
            interests.push(checkbox.value);
        });
        
        // Validate email
        if (!validateEmail(email)) {
            showNewsMessage('Please enter a valid email address', 'error');
            return;
        }
        
        // Show loading
        const submitBtn = newsletterForm.querySelector('.btn');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Subscribing...';
        submitBtn.disabled = true;
        
        // Simulate subscription
        setTimeout(function() {
            console.log('Newsletter Subscription:', {
                email: email,
                interests: interests,
                timestamp: new Date().toISOString()
            });
            
            // Show success message
            showNewsMessage('🎉 Success! Check your email to confirm subscription.', 'success');
            
            // Reset form
            newsletterForm.reset();
            
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Google Analytics Event (if configured)
            if (typeof gtag !== 'undefined') {
                gtag('event', 'newsletter_subscription', {
                    'event_category': 'Email Marketing',
                    'event_label': 'Blog Page Newsletter',
                    'value': 1
                });
            }
            
        }, 1500);
    });
}

function showNewsMessage(message, type) {
    const formMessage = document.getElementById('newsFormMessage');
    if (formMessage) {
        formMessage.textContent = message;
        formMessage.className = 'form-message ' + type;
        
        // Auto-hide after 5 seconds
        setTimeout(function() {
            formMessage.className = 'form-message';
        }, 5000);
    }
}

// ===============================
// EMAIL CTA FORM SUBMISSION
// ===============================
const emailCtaForm = document.getElementById('emailCtaForm');

if (emailCtaForm) {
    emailCtaForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = this.querySelector('input[type="email"]').value.trim();
        
        if (!validateEmail(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        const submitBtn = this.querySelector('.btn-dark');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Subscribing...';
        submitBtn.disabled = true;
        
        setTimeout(function() {
            alert('Thank you for subscribing! Check your email for confirmation.');
            emailCtaForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

// ===============================
// BLOG CATEGORY FILTER
// ===============================
const categoryFilters = document.querySelectorAll('.category-filter');

if (categoryFilters.length > 0) {
    categoryFilters.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Update active button
            categoryFilters.forEach(function(b) {
                b.classList.remove('active');
            });
            this.classList.add('active');
            
            // Filter blog cards
            const blogCards = document.querySelectorAll('.blog-card');
            
            blogCards.forEach(function(card) {
                if (category === 'all') {
                    card.style.display = 'block';
                } else {
                    const cardCategory = card.getAttribute('data-category');
                    if (cardCategory === category) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
            
            // Scroll to blog grid
            const blogGrid = document.querySelector('.blog-grid-section');
            if (blogGrid) {
                blogGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

