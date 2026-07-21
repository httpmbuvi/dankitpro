document.addEventListener('DOMContentLoaded', () => {
    
    // Login Form Logic
    const loginForm = document.getElementById('loginForm');
    if(loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const msg = document.getElementById('loginMessage');
            
            // Temporary Frontend Validation before API exists
            if(email === 'superadmin@danki.com' || email === 'admin@danki.com') {
                if(password.length >= 6) {
                    // Simulate API call
                    const btn = loginForm.querySelector('button');
                    const originalText = btn.innerHTML;
                    btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Authenticating...';
                    
                    setTimeout(() => {
                        window.location.href = 'dashboard.html';
                    }, 1000);
                } else {
                    msg.textContent = 'Invalid credentials.';
                    msg.style.display = 'block';
                }
            } else {
                msg.textContent = 'Access Denied. Unauthorized user.';
                msg.style.display = 'block';
            }
        });
    }

    // Logout Logic
    const logoutBtn = document.getElementById('logoutBtn');
    if(logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            window.location.href = 'login.html';
        });
    }

    // Active Link Logic
    const currentPath = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if(href === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Inject Global Favicon
    const rawFavicon = localStorage.getItem('danki_site_favicon');
    if (rawFavicon) {
        let link = document.querySelector("link[rel~='icon']");
        if (!link) {
            link = document.createElement('link');
            link.rel = 'icon';
            document.head.appendChild(link);
        }
        link.href = rawFavicon;
    }

    // Inject Global Logo
    const rawLogo = localStorage.getItem('danki_site_logo');
    const logoTitle = document.querySelector('.logo-title');
    if (rawLogo) {
        if (logoTitle) {
            logoTitle.innerHTML = `<img src="${rawLogo}" alt="Site Logo" class="animated-logo" style="height: 32px; width: auto; object-fit: contain;">`;
        }
        
        const logoStyle = document.createElement('style');
        logoStyle.textContent = `
            .animated-logo {
                transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275), filter 0.5s ease;
            }
            .animated-logo:hover {
                transform: scale(1.1) rotate(5deg);
                filter: drop-shadow(0 4px 15px rgba(99, 102, 241, 0.6));
            }
        `;
        document.head.appendChild(logoStyle);
    } else {
        const customText = localStorage.getItem('danki_site_logo_text') || 'Dankit Pro';
        const isAnimated = localStorage.getItem('danki_site_logo_animated') !== 'false';
        
        if (logoTitle) {
            if (isAnimated) {
                logoTitle.innerHTML = `<span class="golden-text-logo" style="font-size: 1.2rem;">${customText}</span>`;
            } else {
                const words = customText.split(' ');
                const firstWord = words[0];
                const restWords = words.slice(1).join(' ');
                logoTitle.innerHTML = `<span style="font-weight: 800; font-size: 1.2rem; letter-spacing: 1px;"><span style="color: var(--primary-color)">${firstWord}</span> ${restWords}</span>`;
            }
        }
    }

});
