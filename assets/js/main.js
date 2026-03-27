// ==========================================
// STAR CHAMPS INDONESIA - MAIN JS
// Global Navigasi, Utils, & UI Interactions
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. ================= PAGE TRANSITION =================
    const overlay = document.querySelector('.page-transition-overlay');
    if (overlay) {
        // Hilangkan overlay saat load selesai
        setTimeout(() => {
            overlay.classList.remove('active');
        }, 500);

        // Tambahkan efek transisi pada klik link internal
        const links = document.querySelectorAll('a[href]:not([target="_blank"]):not([href^="#"]):not([href^="mailto:"]):not([href^="tel:"]):not([href^="javascript:"])');
        
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                const isPathInternal = link.host === window.location.host;
                const isFileLoad = link.href.endsWith('.html') || link.href.endsWith('/');
                
                // Jika itu link web eksternal, biarkan natural.
                if (isPathInternal && isFileLoad && !link.hasAttribute('download')) {
                    e.preventDefault();
                    overlay.classList.add('active');
                    
                    const targetUrl = link.href;
                    setTimeout(() => {
                        window.location.href = targetUrl;
                    }, 400); // Waktu animasi sebelum redirect
                }
            });
        });
    }

    // 2. ================= NAVBAR SCROLL =================
    const navbar = document.querySelector('.navbar');
    
    function handleScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Init check

    // 3. ================= MOBILE MENU =================
    const hamburger = document.querySelector('.nav-hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('open');
            document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
        });
    }

    // Dropdown di Mobile Menu
    const mobileDropdowns = document.querySelectorAll('.mobile-dropdown-toggle');
    mobileDropdowns.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            const childDiv = toggle.nextElementSibling;
            const parentLi = toggle.parentElement;
            
            // Toggle visibility (Bisa diimplementasikan dengan slideup/down JS atau CSS classing)
            const icon = toggle.querySelector('.arrow');
            if(childDiv.style.display === 'block') {
                childDiv.style.display = 'none';
                if(icon) icon.style.transform = 'rotate(0deg)';
            } else {
                childDiv.style.display = 'block';
                if(icon) icon.style.transform = 'rotate(180deg)';
            }
        });
    });

    // 4. ================= ACCORDION (FAQ) =================
    const accordions = document.querySelectorAll('.accordion-header');
    
    accordions.forEach(acc => {
        acc.addEventListener('click', () => {
            const item = acc.parentElement;
            const isOpen = item.classList.contains('open');
            
            // Tutup semua yang lain (optional - bisa dihapus jika ingin multiple open)
            document.querySelectorAll('.accordion-item').forEach(el => {
                el.classList.remove('open');
            });
            
            if (!isOpen) {
                item.classList.add('open');
            }
        });
    });

    // 5. ================= APPLY CONFIG DATA =================
    if (window.SITE_CONFIG) {
        // Konfigurasi WhatsApp links
        const waLinks = document.querySelectorAll('.btn-wa, .wa-float, a[href*="wa.me"]');
        const waNumber = window.SITE_CONFIG.contact.whatsapp;
        
        waLinks.forEach(link => {
            // Jika ada pesan custom di atribut data-wa-text
            const msg = link.getAttribute('data-wa-text') || 'Halo Star Champs Indonesia, saya ingin bertanya tentang program terapi.';
            link.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
        });
        
        // Update text nomor WA jika ada elemen dengan class tertentu
        document.querySelectorAll('.display-wa-number').forEach(el => {
            el.textContent = window.SITE_CONFIG.contact.displayWa;
        });

        // Update map iframe jika ada
        const mapIframe = document.querySelector('.map-wrapper iframe');
        if (mapIframe && window.SITE_CONFIG.contact.mapEmbed) {
            mapIframe.src = window.SITE_CONFIG.contact.mapEmbed;
        }
    }

    // 6. ================= STATS COUNTER ANIMATION =================
    const statCards = document.querySelectorAll('.stat-card');
    
    if (statCards.length > 0) {
        // Menggunakan Intersection Observer untuk trigger saat di-scroll
        const initCounters = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const numberEl = entry.target.querySelector('.stat-number');
                    const targetStr = numberEl.getAttribute('data-count');
                    
                    // Ekstrak angka dan suffix (misal: "50+", "100%", "2.5K")
                    const match = targetStr.match(/(\d+\.?\d*)(.*)/);
                    if (match) {
                        const targetNum = parseFloat(match[1]);
                        const suffix = match[2] || '';
                        
                        let start = 0;
                        const duration = 2000; // 2 detik
                        const startTime = performance.now();
                        
                        const updateCounter = (currentTime) => {
                            const elapsed = currentTime - startTime;
                            const progress = Math.min(elapsed / duration, 1);
                            
                            // Easing fungsi ease-out
                            const easeOutQuad = t => t * (2 - t);
                            const currentNum = start + (targetNum - start) * easeOutQuad(progress);
                            
                            // Deteksi jika float atau int
                            const isFloat = targetStr.includes('.') && !targetStr.endsWith('+');
                            
                            numberEl.textContent = (isFloat ? currentNum.toFixed(1) : Math.floor(currentNum)) + suffix;
                            
                            if (progress < 1) {
                                requestAnimationFrame(updateCounter);
                            }
                        };
                        
                        requestAnimationFrame(updateCounter);
                        observer.unobserve(entry.target); // Hanya sekali jalan
                    }
                }
            });
        };
        
        const counterObserver = new IntersectionObserver(initCounters, { threshold: 0.5 });
        statCards.forEach(card => counterObserver.observe(card));
    }
});
