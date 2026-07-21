// IndexedDB Utility for Large Files (e.g., HD Videos)
window.DankiDB = {
    dbName: 'danki_db',
    storeName: 'store_videos',
    
    init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, 1);
            request.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains(this.storeName)) {
                    db.createObjectStore(this.storeName);
                }
            };
            request.onsuccess = (e) => resolve(e.target.result);
            request.onerror = (e) => reject(e.target.error);
        });
    },

    async saveVideo(id, fileBlob) {
        const db = await this.init();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(this.storeName, 'readwrite');
            const store = tx.objectStore(this.storeName);
            const req = store.put(fileBlob, id);
            req.onsuccess = () => resolve(id);
            req.onerror = (e) => reject(e.target.error);
        });
    },

    async getVideo(id) {
        const db = await this.init();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(this.storeName, 'readonly');
            const store = tx.objectStore(this.storeName);
            const req = store.get(id);
            req.onsuccess = () => resolve(req.result);
            req.onerror = (e) => reject(e.target.error);
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // WhatsApp Floating Button (Moving)
    const waBtnMoving = document.createElement('a');
    waBtnMoving.href = "https://wa.me/254717118089"; // WhatsApp link
    waBtnMoving.target = "_blank";
    waBtnMoving.id = "whatsapp-floating-btn";
    waBtnMoving.innerHTML = '<i class="fa-brands fa-whatsapp"></i>';
    document.body.appendChild(waBtnMoving);

    // WhatsApp Floating Button (Static)
    const waBtnStatic = document.createElement('a');
    waBtnStatic.href = "https://wa.me/254717118089"; // WhatsApp link
    waBtnStatic.target = "_blank";
    waBtnStatic.id = "whatsapp-static-btn";
    waBtnStatic.innerHTML = '<i class="fa-brands fa-whatsapp"></i>';
    document.body.appendChild(waBtnStatic);

    // Inject custom CSS for WhatsApp Animation
    const waStyle = document.createElement('style');
    waStyle.textContent = `
        #whatsapp-static-btn {
            position: fixed;
            bottom: 24px;
            right: 24px;
            background-color: #25D366;
            color: white;
            border-radius: 50%;
            width: 60px;
            height: 60px;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 32px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            z-index: 9999;
            text-decoration: none;
            transition: transform 0.3s ease;
        }
        #whatsapp-static-btn:hover {
            transform: scale(1.1);
            box-shadow: 0 8px 25px rgba(37, 211, 102, 0.6);
            background-color: #1ebe57;
        }

        #whatsapp-floating-btn {
            position: fixed;
            bottom: 24px;
            right: 100px; /* Offset it slightly from the static one initially */
            background-color: #25D366;
            color: white;
            border-radius: 50%;
            width: 60px;
            height: 60px;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 32px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            z-index: 9999;
            text-decoration: none;
            transition: transform 0.3s ease;
            animation: travelScreen 120s linear infinite;
        }
        
        @keyframes travelScreen {
            0% { transform: translate(0, 0); }
            25% { transform: translate(calc(-100vw + 108px), 0); }
            50% { transform: translate(calc(-100vw + 108px), calc(-100vh + 108px)); }
            75% { transform: translate(0, calc(-100vh + 108px)); }
            100% { transform: translate(0, 0); }
        }

        /* Stop moving when hovered so they can click it! */
        #whatsapp-floating-btn:hover {
            animation-play-state: paused;
            transform: scale(1.1) !important;
            box-shadow: 0 8px 25px rgba(37, 211, 102, 0.6);
            background-color: #1ebe57;
        }
    `;
    document.head.appendChild(waStyle);

    // CMS Content Load (From LocalStorage)
    const updateText = (id, html) => {
        const el = document.getElementById(id);
        if (el && html) el.innerHTML = html;
    };

    const path = window.location.pathname;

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
    const brandEls = document.querySelectorAll('.navbar-brand');
    
    if (rawLogo) {
        brandEls.forEach(el => {
            el.innerHTML = `<img src="${rawLogo}" alt="Site Logo" class="animated-logo" style="height: 40px; width: auto; max-width: 150px; object-fit: contain;">`;
        });
        
        // Add animation CSS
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
        // Fallback to Text Logo
        const customText = localStorage.getItem('danki_site_logo_text') || 'Dankit Pro';
        const isAnimated = localStorage.getItem('danki_site_logo_animated') !== 'false';
        
        brandEls.forEach(el => {
            if (isAnimated) {
                el.innerHTML = `<span class="golden-text-logo">${customText}</span>`;
            } else {
                const words = customText.split(' ');
                const firstWord = words[0];
                const restWords = words.slice(1).join(' ');
                el.innerHTML = `<span style="font-weight: 800; font-size: 1.5rem; letter-spacing: 1px;"><span style="color: var(--primary-color)">${firstWord}</span> ${restWords}</span>`;
            }
        });
    }

    // Inject Company Profile Link Globally
    const navMenu = document.querySelector('#navbarNav ul.navbar-nav');
    if (navMenu) {
        const li = document.createElement('li');
        li.className = 'nav-item ms-lg-3 mt-3 mt-lg-0';
        li.innerHTML = `<a href="index.html#services" target="_blank" class="btn btn-premium btn-sm" style="padding: 8px 16px;"><i class="fa-solid fa-briefcase"></i> Company Profile</a>`;
        navMenu.insertBefore(li, navMenu.lastElementChild);
    }
    
    // Homepage logic
    if(path.endsWith('/') || path.endsWith('index.html')) {
        const rawData = localStorage.getItem('danki_homepage_data');
        if(rawData) {
            const data = JSON.parse(rawData);
            updateText('cms-heroTitle', data.heroTitle);
            updateText('cms-heroSubtitle', data.heroSubtitle);
            updateText('cms-servicesHeader', data.servicesHeader);
            updateText('cms-servicesSubheader', data.servicesSubheader);
            updateText('cms-whyTitle', data.whyTitle);
            updateText('cms-whySubtitle', data.whySubtitle);
            updateText('cms-ctaHeader', data.ctaHeader);
            updateText('cms-ctaSubheader', data.ctaSubheader);
            
            if (data.whyImage) {
                const img = document.getElementById('cms-whyImage');
                if (img) img.src = data.whyImage;
            }
            
            if (data.statCompleted) {
                const el = document.getElementById('cms-statCompleted');
                if (el) { el.setAttribute('data-target', data.statCompleted); el.innerText = data.statCompleted; }
            }
            if (data.statClients) {
                const el = document.getElementById('cms-statClients');
                if (el) { el.setAttribute('data-target', data.statClients); el.innerText = data.statClients; }
            }
            if (data.statYears) {
                const el = document.getElementById('cms-statYears');
                if (el) { el.setAttribute('data-target', data.statYears); el.innerText = data.statYears; }
            }
            if (data.statSatisfaction) {
                const el = document.getElementById('cms-statSatisfaction');
                if (el) { el.setAttribute('data-target', data.statSatisfaction); el.innerText = data.statSatisfaction; }
            }
        }

        const rawSlides = localStorage.getItem('danki_homepage_slideshow');
        let slides = [];
        if(rawSlides) {
            slides = JSON.parse(rawSlides);
        } else {
            slides = [
                'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
                'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80'
            ];
        }
        const slideContainer = document.getElementById('homeSlideshowInner');
        if(slideContainer && slides.length > 0) {
            slideContainer.innerHTML = slides.map((img, index) => `
                <div class="carousel-item ${index === 0 ? 'active' : ''}">
                    <img src="${img}" class="d-block w-100" style="height: 400px; object-fit: cover;" alt="Slide ${index+1}">
                </div>
            `).join('');
        }
    } else {
        // Subpages logic
        const pageMap = {
            'about.html': 'danki_about_data',
            'portfolio.html': 'danki_portfolio_data',
            'clients.html': 'danki_clients_data',
            'tutorials.html': 'danki_tutorials_data',
            'contact.html': 'danki_contact_data'
        };

        for (const [page, key] of Object.entries(pageMap)) {
            if (path.endsWith(page)) {
                const rawData = localStorage.getItem(key);
                if(rawData) {
                    const data = JSON.parse(rawData);
                    updateText('cms-pageTitle', data.title);
                    updateText('cms-pageSubtitle', data.subtitle);
                    
                    if (page === 'about.html') {
                        updateText('cms-aboutStoryTitle', data.storyTitle);
                        updateText('cms-aboutStoryText', data.storyText);
                        if (data.storyImage) {
                            const img = document.getElementById('cms-aboutImage');
                            if (img) img.src = data.storyImage;
                        }

                        updateText('cms-directorName', data.directorName);
                        updateText('cms-directorRole', data.directorRole);
                        updateText('cms-directorMessage', data.directorMessage);
                        if (data.directorPhoto) {
                            const dirPhoto = document.getElementById('cms-directorPhoto');
                            if (dirPhoto) dirPhoto.src = data.directorPhoto;
                        }
                    }
                }
                break;
            }
        }
    }

    // Theme Toggler logic removed. Forced Dark Theme.
    document.documentElement.setAttribute('data-theme', 'dark');

    // Navbar Scroll Effect & Back to Top
    const navbar = document.querySelector('.navbar');
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (window.scrollY > 300) {
            if(backToTop) backToTop.classList.add('show');
        } else {
            if(backToTop) backToTop.classList.remove('show');
        }
    });

    if(backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 3D Parallax Mouse Tracking for Hero
    const heroElements = document.querySelectorAll('.hero-content, #slideshow-section');
    heroElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Calculate center points
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate rotation (max 15 degrees)
            const rotateX = ((y - centerY) / centerY) * -15;
            const rotateY = ((x - centerX) / centerX) * 15;
            
            // Apply dynamic transform
            el.style.transform = `perspective(1000px) scale(1.05) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            el.style.transition = 'transform 0.1s ease-out';
            
            // Dynamic shadow based on mouse position
            if (el.id === 'slideshow-section') {
                const shadowX = (centerX - x) / 10;
                const shadowY = (centerY - y) / 10;
                el.style.boxShadow = `${shadowX}px ${shadowY}px 50px rgba(191, 255, 0, 0.4)`;
            }
        });

        el.addEventListener('mouseleave', () => {
            // Reset on mouse leave
            el.style.transform = 'perspective(1000px) scale(1) rotateX(0deg) rotateY(0deg)';
            el.style.transition = 'transform 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)';
            if (el.id === 'slideshow-section') {
                el.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
            }
        });
    });

    // Reveal on scroll
    function reveal() {
        var windowHeight = window.innerHeight;
        
        var reveals = document.querySelectorAll(".reveal");
        reveals.forEach(element => {
            var elementTop = element.getBoundingClientRect().top;
            var elementVisible = 100;
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add("active");
                
                // Animated Counters logic inside reveal
                if(element.classList.contains('stats-section')) {
                    const counters = document.querySelectorAll('.counter');
                    counters.forEach(counter => {
                        if(counter.getAttribute('data-animated') !== 'true') {
                            const target = +counter.getAttribute('data-target');
                            const increment = target / 100;
                            let count = 0;
                            const updateCount = () => {
                                count += increment;
                                if(count < target) {
                                    counter.innerText = Math.ceil(count);
                                    requestAnimationFrame(updateCount);
                                } else {
                                    counter.innerText = target;
                                }
                            };
                            updateCount();
                            counter.setAttribute('data-animated', 'true');
                        }
                    });
                }
            }
        });
    }
    window.addEventListener("scroll", reveal);
    reveal(); // Trigger on load

    // Smooth Scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            const target = document.querySelector(targetId);
            if(target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Fetch Projects for Home
    const featuredProjects = document.getElementById('featuredProjects');
    if (featuredProjects) {
        fetch('api/projects.php')
            .then(res => res.json())
            .then(data => {
                if(data.success && data.data.length > 0) {
                    let html = '';
                    const toShow = data.data.slice(0, 6);
                    toShow.forEach(p => {
                        html += `
                        <div class="col-lg-4 col-md-6 mb-4 reveal zoom-in">
                            <div class="portfolio-card glass h-100">
                                <img src="${p.thumbnail || 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=60'}" alt="${p.title}">
                                <div class="portfolio-overlay">
                                    <h4 class="fw-bold mb-2">${p.title}</h4>
                                    <p class="small mb-4">${p.category}</p>
                                    <a href="portfolio.html" class="btn btn-premium btn-sm rounded-pill px-4">View Project</a>
                                </div>
                            </div>
                        </div>`;
                    });
                    featuredProjects.innerHTML = html;
                    reveal(); // Re-trigger reveal for new elements
                }
            });
    }
    
    // Fetch Tutorials for Preview
    const tutorialsPreview = document.getElementById('tutorialsPreview');
    if (tutorialsPreview) {
        fetch('api/tutorials.php')
            .then(res => res.json())
            .then(data => {
                if(data.success && data.data.length > 0) {
                    let html = '';
                    const toShow = data.data.slice(0, 3);
                    toShow.forEach(t => {
                        html += `
                        <div class="col-lg-4 col-md-6 mb-4 reveal fade-up">
                            <div class="glass p-0 h-100 overflow-hidden" style="border-radius:20px; transition:transform 0.3s; cursor:pointer;" onmouseover="this.style.transform='translateY(-10px)'" onmouseout="this.style.transform='translateY(0)'">
                                <img src="${t.thumbnail_path || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&auto=format&fit=crop&q=60'}" class="img-fluid w-100" style="height:200px; object-fit:cover;">
                                <div class="p-4">
                                    <span class="badge bg-primary mb-3">${t.category}</span>
                                    <h5 class="fw-bold mb-3">${t.title}</h5>
                                    <p class="text-muted small mb-4">${t.content.substring(0, 100)}...</p>
                                    <a href="tutorials.html" class="text-primary fw-bold text-decoration-none">Read More <i class="fa-solid fa-arrow-right ms-2"></i></a>
                                </div>
                            </div>
                        </div>`;
                    });
                    tutorialsPreview.innerHTML = html;
                    reveal();
                }
            });
    }
});

    // Auto-close Offcanvas on mobile when clicking a link
    const offcanvasLinks = document.querySelectorAll(".offcanvas-body .nav-link");
    offcanvasLinks.forEach(link => {
        link.addEventListener("click", () => {
            const offcanvasEl = document.getElementById("navbarNav");
            if (offcanvasEl && offcanvasEl.classList.contains("show")) {
                const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvasEl);
                if (bsOffcanvas) bsOffcanvas.hide();
            }
        });
    });

