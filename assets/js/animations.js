// ==========================================
// STAR CHAMPS INDONESIA - ANIMATIONS JS
// Intersection Observer untuk scroll reveal 
// (Fallback ringan dari GSAP untuk performa)
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. SCROLL REVEAL (Elements yang muncul satu per satu)
    const revealElements = document.querySelectorAll('.reveal');
    const staggerContainers = document.querySelectorAll('.stagger-children');
    
    const revealOptions = {
        threshold: 0.15, // Mulai animasi ketika 15% elemen terlihat
        rootMargin: "0px 0px -50px 0px"
    };
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Beri waktu sejenak (untuk pastikan DOM render di mobile)
                requestAnimationFrame(() => {
                    entry.target.classList.add('revealed');
                });
                
                // Hentikan observing setelah animasi berjalan sekali (kecuali diinginkan replay)
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);
    
    // Observe normal single reveals
    revealElements.forEach(el => revealObserver.observe(el));
    
    // Observe staggered containers 
    staggerContainers.forEach(container => revealObserver.observe(container));

    // 2. PRICING TOGGLE ANIMATION (Di /pricing/index.html)
    // Walaupun logics di sini, CSS yang menangani animasinya
    const toggleBtns = document.querySelectorAll('.pricing-toggle-btn');
    const plansGrids = document.querySelectorAll('.pricing-plans');
    
    if (toggleBtns.length > 0 && plansGrids.length > 0) {
        toggleBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active button classes
                toggleBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const targetArea = btn.dataset.target; // "sesi" atau "bulan"
                
                plansGrids.forEach(grid => {
                    // Cek jika grid ini yang diinginkan
                    if (grid.id === `plans-${targetArea}`) {
                        grid.style.display = 'grid'; // Grid class depends on layout
                        // Animasi masuk
                        const cards = grid.querySelectorAll('.pricing-card');
                        cards.forEach((c, idx) => {
                            c.style.animation = 'none'; // reset
                            c.offsetHeight; // trigger reflow
                            c.style.animation = `slideUp 0.4s ease forwards ${idx * 0.1}s`;
                        });
                    } else {
                        grid.style.display = 'none';
                    }
                });
            });
        });
    }

    // 3. PARALLAX SEDERHANA UNTUK HEWAN MASCOT DI HERO
    const heroScene = document.querySelector('.hero-section');
    const mascotStar = document.querySelector('.mascot-star');
    const mascotElephant = document.querySelector('.mascot-elephant');
    const mascotRabbit = document.querySelector('.mascot-rabbit');
    
    if (heroScene && window.innerWidth > 768) { // Cuma jalan di desktop untuk performa map
        window.addEventListener('mousemove', (e) => {
            // Kalkulasi posisi kursor dari tengah layar (-1 hingga 1)
            const xVal = (e.clientX / window.innerWidth - 0.5);
            const yVal = (e.clientY / window.innerHeight - 0.5);
            
            // Terapkan translasi kecil berdasarkan posisi kursor (mouse follow parallax)
            if (mascotStar) mascotStar.style.transform = `translate(calc(-50% + ${xVal * -30}px), ${yVal * -30}px)`;
            if (mascotRabbit) mascotRabbit.style.transform = `translate(${xVal * -15}px, ${yVal * -15}px)`;
            if (mascotElephant) mascotElephant.style.transform = `translate(${xVal * -40}px, ${yVal * -25}px)`;
        });
        
        // Reset animasi saat mouse keluar
        heroScene.addEventListener('mouseleave', () => {
            if (mascotStar) mascotStar.style.transform = `translate(-50%, 0)`;
            if (mascotRabbit) mascotRabbit.style.transform = `translate(0, 0)`;
            if (mascotElephant) mascotElephant.style.transform = `translate(0, 0)`;
        });
    }
});
