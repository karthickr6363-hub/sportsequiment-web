document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Configuration
    const themeToggleBtn = document.getElementById('theme-toggle');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

    // Check for saved user preference, if any, on load of the website
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        document.body.setAttribute('data-theme', currentTheme);
    } else if (prefersDarkScheme.matches) {
        document.body.setAttribute('data-theme', 'dark');
    }

    // 2. Dynamic Navbar & Footer Injection (if placeholders exist)
    const navbarPlaceholder = document.getElementById('navbar-placeholder');
    if (navbarPlaceholder) {
        navbarPlaceholder.innerHTML = getNavbarHTML();
        initNavbarInteractions();
    }

    const footerPlaceholder = document.getElementById('footer-placeholder');
    if (footerPlaceholder) {
        footerPlaceholder.innerHTML = getFooterHTML();
    }

    // 3. Initialize Animations
    initScrollAnimations();
});

// Helper: Navbar HTML Structure
function getNavbarHTML() {
    const isDashboard = window.location.pathname.includes('dashboard');

    return `
    <nav class="navbar">
        <div class="container nav-container">
            <a href="index.html" class="logo">
                <span style="font-size: 1.8rem;">⚡</span>
                SportsGear
            </a>
            
            <div class="mobile-toggle" id="mobile-toggle">
                <i class="fas fa-bars"></i>
            </div>

            <ul class="nav-links" id="nav-links">
                <li><a href="index.html" class="nav-link">Home</a></li>
                <li><a href="home2.html" class="nav-link">Home 2</a></li>
                <li class="nav-item-dropdown">
                    <a href="shop.html" class="nav-link dropdown-toggle">Shop <i class="fas fa-chevron-down" style="font-size: 0.8rem;"></i></a>
                    <ul class="dropdown-menu">
                        <li><a href="shop.html" class="dropdown-item">All Products</a></li>
                        <li><a href="shop.html?cat=football" class="dropdown-item">Football</a></li>
                        <li><a href="shop.html?cat=cricket" class="dropdown-item">Cricket</a></li>
                        <li><a href="shop.html?cat=basketball" class="dropdown-item">Basketball</a></li>
                        <li><a href="shop.html?cat=gym" class="dropdown-item">Gym & Fitness</a></li>
                    </ul>
                </li>
                <li><a href="brands.html" class="nav-link">Brands</a></li>
                <li><a href="deals.html" class="nav-link">Deals</a></li>
                <li><a href="blog.html" class="nav-link">Blog</a></li>
                <li><a href="contact.html" class="nav-link">Contact</a></li>
                <li><a href="admin_dashboard.html" class="nav-link">Admin</a></li>
                
                <!-- Right Side Actions -->
                <li style="margin-left: auto; display: flex; gap: 1rem; align-items: center;">
                    <button id="theme-toggle-nav" class="btn-outline" style="padding: 0.5rem; border-radius: 50%; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;">
                        <i class="fas fa-moon"></i>
                    </button>
                    <a href="cart.html" class="nav-link"><i class="fas fa-shopping-cart"></i></a>
                    <a href="login.html" class="btn btn-primary" style="padding: 0.5rem 1.25rem; height: auto;">Login</a>
                </li>
            </ul>
        </div>
    </nav>
    `;
}

// Helper: Footer HTML Structure
function getFooterHTML() {
    return `
    <footer class="footer">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-brand">
                    <a href="index.html" class="logo">
                        <span style="font-size: 1.8rem;">⚡</span>
                        SportsGear
                    </a>
                    <p>Gear Up for Greatness. Premium sports equipment for every athlete.</p>
                    <div class="social-icons">
                        <a href="#" class="social-icon"><i class="fab fa-facebook-f"></i></a>
                        <a href="#" class="social-icon"><i class="fab fa-twitter"></i></a>
                        <a href="#" class="social-icon"><i class="fab fa-instagram"></i></a>
                        <a href="#" class="social-icon"><i class="fab fa-linkedin-in"></i></a>
                    </div>
                </div>
                
                <div>
                    <h4 class="footer-heading">Shop</h4>
                    <ul class="footer-links">
                        <li><a href="shop.html">All Products</a></li>
                        <li><a href="categories.html">Categories</a></li>
                        <li><a href="brands.html">Brands</a></li>
                        <li><a href="deals.html">Deals & Offers</a></li>
                    </ul>
                </div>
                
                <div>
                    <h4 class="footer-heading">Company</h4>
                    <ul class="footer-links">
                        <li><a href="about.html">About Us</a></li>
                        <li><a href="blog.html">Blog</a></li>
                        <li><a href="contact.html">Contact Us</a></li>
                        <li><a href="about.html">Careers</a></li>
                    </ul>
                </div>
                
                <div>
                    <h4 class="footer-heading">Support</h4>
                    <ul class="footer-links">
                        <li><a href="dashboard.html">My Account</a></li>
                        <li><a href="dashboard.html">Track Order</a></li>
                        <li><a href="returns.html">Returns & Refunds</a></li>
                        <li><a href="privacy.html">Privacy Policy</a></li>
                    </ul>
                </div>
            </div>
            
            <div class="copyright">
                &copy; ${new Date().getFullYear()} SportsGear. All rights reserved.
            </div>
        </div>
    </footer>
    `;
}

// Initialize Navbar Interactions
function initNavbarInteractions() {
    // Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Mobile Dropdown Toggle
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            if (window.innerWidth <= 1024) {
                e.preventDefault();
                const parent = toggle.closest('.nav-item-dropdown');
                parent.classList.toggle('active');
            }
        });
    });

    // Active Link Highlighting
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const links = document.querySelectorAll('.nav-link, .dropdown-item');

    links.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');

            // Highlight parent if in dropdown
            const parentDropdown = link.closest('.nav-item-dropdown');
            if (parentDropdown) {
                parentDropdown.querySelector('.nav-link').classList.add('active');
            }
        }
    });

    // Theme Toggle Logic
    const themeBtn = document.getElementById('theme-toggle-nav');
    if (themeBtn) {
        updateThemeIcon(themeBtn);
        themeBtn.addEventListener('click', () => {
            const currentTheme = document.body.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

            document.body.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(themeBtn);
        });
    }
}

function updateThemeIcon(btn) {
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    const icon = btn.querySelector('i');
    if (isDark) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const elements = document.querySelectorAll('.fade-in');
    elements.forEach(el => observer.observe(el));
}
