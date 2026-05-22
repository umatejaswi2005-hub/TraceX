document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (icon) {
                if (navLinks.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    }

    // Sticky Navbar
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach(el => observer.observe(el));

    // Form Submission (Basic feedback)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            // We don't prevent default here if it's supposed to hit the backend API,
            // but for frontend demonstration we could add loading states.
            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) {
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Please wait...';
                submitBtn.disabled = true;
                
                // If it's the booking form, we might want to handle it via JS to show the success message
                if (form.id === 'bookingForm') {
                    e.preventDefault();
                    setTimeout(() => {
                        form.innerHTML = `
                            <div class="text-center" style="padding: 2rem;">
                                <div style="font-size: 3rem; color: var(--color-accent); margin-bottom: 1rem;">
                                    <i class="fas fa-check-circle"></i>
                                </div>
                                <h3>Thank you for booking a mentorship session with TraceX.</h3>
                                <p>Our team will connect with you shortly to confirm your appointment details and mentor availability.</p>
                                <a href="/" class="btn btn-primary mt-xl">Return Home</a>
                            </div>
                        `;
                    }, 1000);
                }
            }
        });
    });

    // Dynamic Navbar based on auth state
    async function updateNavbar() {
        try {
            const res = await fetch('/api/user');
            if (res.ok) {
                const user = await res.json();
                if (user.authenticated) {
                    const navLinks = document.querySelector('.nav-links');
                    if (navLinks) {
                        // Check if My Account already exists
                        if (!navLinks.innerHTML.includes('/account')) {
                            const accountLi = document.createElement('li');
                            accountLi.innerHTML = `<a href="/account" class="nav-link">My Account</a>`;
                            navLinks.appendChild(accountLi);
                        }

                        // If admin, show Admin Panel tab
                        if (user.role === 'admin' && !navLinks.innerHTML.includes('/admin/dashboard')) {
                            const adminLi = document.createElement('li');
                            adminLi.innerHTML = `<a href="/admin/dashboard" class="nav-link" style="color: var(--color-accent); font-weight: 600;"><i class="fas fa-user-shield"></i> Admin Panel</a>`;
                            navLinks.appendChild(adminLi);
                        }

                        // Add Logout button if not present
                        const navActions = document.querySelector('.nav-actions');
                        if (navActions && !navActions.innerHTML.includes('/logout')) {
                            // Remove any existing Login button if it was hardcoded
                            const loginBtn = navActions.querySelector('a[href="/login"]');
                            if (loginBtn) loginBtn.remove();
                            
                            navActions.insertAdjacentHTML('beforeend', `
                                <a href="/logout" class="btn btn-secondary" style="margin-left: 10px;">Logout</a>
                            `);
                        }
                    }
                } else {
                    const navActions = document.querySelector('.nav-actions');
                    if (navActions && !navActions.innerHTML.includes('/login') && !window.location.pathname.includes('/login')) {
                        navActions.insertAdjacentHTML('beforeend', `
                            <a href="/login" class="btn btn-secondary" style="margin-left: 10px;">Login</a>
                        `);
                    }
                }
            }
        } catch (err) {
            console.error('Navbar auth check failed:', err);
        }
    }
    updateNavbar();
});
