// ==========================================
// STAR CHAMPS INDONESIA - GALLERY JS
// Sistem Gallery, Filtering, dan Lightbox
// Tergantung pada object window.SITE_CONFIG
// ==========================================

document.addEventListener('DOMContentLoaded', () => {

    // Helper untuk membuat HTML elemen
    function createElement(tag, className, properties = {}) {
        const el = document.createElement(tag);
        if (className) el.className = className;
        for (const [key, value] of Object.entries(properties)) {
            if (key === 'dataset') {
                for(const [dkey, dval] of Object.entries(value)) {
                    el.dataset[dkey] = dval;
                }
            } else if (key === 'innerHTML') {
                 el.innerHTML = value;
            } else if (key.startsWith('on') && typeof value === 'function') {
                 el.addEventListener(key.substring(2).toLowerCase(), value);
            } else {
                el[key] = value;
            }
        }
        return el;
    }

    // ==========================================
    // 1. RENDER FACILITIES GALLERY
    // ==========================================
    const galleryGrid = document.getElementById('facilities-gallery');
    
    if (galleryGrid && window.SITE_CONFIG && window.SITE_CONFIG.facilities) {
        const images = window.SITE_CONFIG.facilities;
        
        // Kosongkan loading container
        galleryGrid.innerHTML = '';
        
        images.forEach((img, index) => {
            const card = createElement('div', 'gallery-item show', {
                dataset: { category: img.category, index: index }
            });
            
            const imgContainer = createElement('div', 'lazy-img gallery-img-wrapper', {
                innerHTML: `
                    <img src="${img.thumb || img.src}" alt="${img.title}" loading="lazy" onload="this.parentElement.classList.add('loaded')">
                    <div class="gallery-overlay">
                        <span class="zoom-icon">🔍</span>
                        <div class="gallery-info">
                            <h4 class="gallery-title">${img.title}</h4>
                            <span class="gallery-category">${formatCategory(img.category)}</span>
                        </div>
                    </div>
                `
            });
            
            // Klik untuk buka lightbox
            imgContainer.addEventListener('click', () => openLightbox(images, index));
            
            card.appendChild(imgContainer);
            galleryGrid.appendChild(card);
        });
        
        // Gallery Filter Logic
        const filterBtns = document.querySelectorAll('.gallery-filter-btn');
        if (filterBtns.length > 0) {
            filterBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    // Update Active Button
                    filterBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    
                    const filter = btn.dataset.filter;
                    const items = galleryGrid.querySelectorAll('.gallery-item');
                    
                    items.forEach(item => {
                        // Tambahkan transition delay untuk stagger
                        item.style.transitionDelay = '0s';
                        item.style.transform = 'scale(0.8)';
                        item.style.opacity = '0';
                        
                        setTimeout(() => {
                            if (filter === 'all' || item.dataset.category === filter) {
                                item.style.display = 'block';
                                setTimeout(() => {
                                    item.style.transform = 'scale(1)';
                                    item.style.opacity = '1';
                                }, 50); // slight delay to ensure display:block applies
                            } else {
                                item.style.display = 'none';
                            }
                        }, 300); // Waktu animasi keluar
                    });
                });
            });
        }
    }

    // ==========================================
    // 2. RENDER TEAM GRID
    // ==========================================
    const teamGrid = document.getElementById('team-grid');
    
    if (teamGrid && window.SITE_CONFIG && window.SITE_CONFIG.team) {
        const teamData = window.SITE_CONFIG.team;
        
        teamGrid.innerHTML = '';
        
        teamData.forEach((member) => {
            const stars = '⭐'.repeat(member.rating) + '☆'.repeat(5 - member.rating);
            const specialtiesHTML = member.specialties.map(s => `<span class="team-badge">${s}</span>`).join('');
            
            const card = createElement('div', 'team-item', {
                dataset: { type: member.type }
            });
            
            card.innerHTML = `
                <div class="team-card card lift">
                    <div class="team-img-wrapper lazy-img">
                        <img src="${member.image}" alt="${member.name}" loading="lazy" onload="this.parentElement.classList.add('loaded')">
                        <div class="team-social">
                            <a href="${member.social.linkedin}" class="team-social-btn">in</a>
                            <a href="${member.social.instagram}" class="team-social-btn">ig</a>
                        </div>
                    </div>
                    <div class="team-content">
                        <div class="team-rating">${stars}</div>
                        <h3 class="team-name">${member.name}</h3>
                        <p class="team-role">${member.role}</p>
                        
                        <p class="team-quote">"${member.quote}"</p>
                        
                        <div class="team-specialties">
                            ${specialtiesHTML}
                        </div>
                    </div>
                </div>
            `;
            
            teamGrid.appendChild(card);
        });

        // Team Filter Logic
        const teamFilters = document.querySelectorAll('.team-filter-btn');
        if (teamFilters.length > 0) {
            teamFilters.forEach(btn => {
                btn.addEventListener('click', () => {
                    teamFilters.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    
                    const filter = btn.dataset.filter;
                    const items = teamGrid.querySelectorAll('.team-item');
                    
                    items.forEach(item => {
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(20px)';
                        
                        setTimeout(() => {
                            if (filter === 'all' || item.dataset.type === filter) {
                                item.style.display = 'block';
                                requestAnimationFrame(() => {
                                    item.style.opacity = '1';
                                    item.style.transform = 'translateY(0)';
                                });
                            } else {
                                item.style.display = 'none';
                            }
                        }, 300);
                    });
                });
            });
        }
    }

    // ==========================================
    // 3. PROGRAM DETAILS DYNAMIC IMAGES
    // ==========================================
    // Inject gambar konfigurasi jika ada container di halaman detail program
    const programImagesContainer = document.getElementById('program-dynamic-images');
    if (programImagesContainer && window.SITE_CONFIG && window.SITE_CONFIG.programs) {
        // Ambil ID dari data atribut
        const programId = programImagesContainer.dataset.program; 
        
        if (programId && SITE_CONFIG.programs[programId]) {
            const prgImgs = SITE_CONFIG.programs[programId];
            programImagesContainer.innerHTML = '';
            
            prgImgs.forEach((img, idx) => {
                const imgWrap = createElement('div', 'lazy-img program-img-wrap', {
                    innerHTML: `
                        <img src="${img.src}" alt="${img.caption}" loading="lazy" onload="this.parentElement.classList.add('loaded')">
                        <p class="program-img-caption">${img.caption}</p>
                    `
                });
                
                // Opsional: Klik untuk full screen (bisa menggunakan lightbox)
                imgWrap.addEventListener('click', () => openLightbox(prgImgs, idx));
                
                programImagesContainer.appendChild(imgWrap);
            });
        }
    }

    // ==========================================
    // 4. LIGHTBOX SYSTEM
    // ==========================================
    let currentLightboxImages = [];
    let currentLightboxIndex = 0;
    
    // Injeksi markup lightbox ke dalam body jika belum ada
    if (!document.querySelector('.lightbox-overlay')) {
        const lbHtml = `
            <div class="lightbox-overlay">
                <div class="lightbox-close">×</div>
                <div class="lightbox-nav lightbox-prev">‹</div>
                <div class="lightbox-content">
                    <img class="lightbox-img" src="" alt="Gallery Image">
                    <div class="lightbox-caption"></div>
                </div>
                <div class="lightbox-nav lightbox-next">›</div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', lbHtml);
    }
    
    const lbOverlay = document.querySelector('.lightbox-overlay');
    const lbImg = document.querySelector('.lightbox-img');
    const lbCaption = document.querySelector('.lightbox-caption');
    const lbClose = document.querySelector('.lightbox-close');
    const lbPrev = document.querySelector('.lightbox-prev');
    const lbNext = document.querySelector('.lightbox-next');
    
    // Fungsi buka Lightbox
    window.openLightbox = function(imageArray, selectIndex) {
        currentLightboxImages = imageArray;
        currentLightboxIndex = selectIndex;
        
        updateLightboxContent();
        lbOverlay.classList.add('open');
        document.body.style.overflow = 'hidden'; // cegah bg scroll
    };
    
    function updateLightboxContent() {
        const item = currentLightboxImages[currentLightboxIndex];
        // gunakan full res src jika ada, else fallback
        lbImg.src = item.src || item.url || '';
        // Coba cari caption atau title
        lbCaption.textContent = item.title || item.caption || item.desc || '';
        
        // Hide/show nav arrow jika perlu
        lbPrev.style.display = currentLightboxImages.length > 1 ? 'flex' : 'none';
        lbNext.style.display = currentLightboxImages.length > 1 ? 'flex' : 'none';
    }
    
    // Close event
    if(lbClose) {
        lbClose.addEventListener('click', closeLightbox);
    }
    if(lbOverlay) {
        lbOverlay.addEventListener('click', (e) => {
            if (e.target === lbOverlay) closeLightbox();
        });
    }
    
    // Nav Events
    if(lbPrev) {
        lbPrev.addEventListener('click', () => {
            currentLightboxIndex = (currentLightboxIndex - 1 + currentLightboxImages.length) % currentLightboxImages.length;
            updateLightboxContent();
        });
    }
    if(lbNext) {
        lbNext.addEventListener('click', () => {
            currentLightboxIndex = (currentLightboxIndex + 1) % currentLightboxImages.length;
            updateLightboxContent();
        });
    }
    
    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (!lbOverlay.classList.contains('open')) return;
        
        switch(e.key) {
            case 'Escape': closeLightbox(); break;
            case 'ArrowLeft': 
                currentLightboxIndex = (currentLightboxIndex - 1 + currentLightboxImages.length) % currentLightboxImages.length;
                updateLightboxContent();
                break;
            case 'ArrowRight':
                currentLightboxIndex = (currentLightboxIndex + 1) % currentLightboxImages.length;
                updateLightboxContent();
                break;
        }
    });
    
    function closeLightbox() {
        lbOverlay.classList.remove('open');
        document.body.style.overflow = ''; // allow bg scroll
        setTimeout(() => { lbImg.src = ''; }, 300); // clear image after transition
    }

    // Utils untuk format label
    function formatCategory(catStr) {
        const map = {
            'therapy-rooms': 'Ruang Terapi',
            'common-areas': 'Area Umum',
            'activities': 'Kegiatan',
            'terapis': 'Terapis',
            'coach': 'Coach',
            'admin': 'Admin'
        };
        return map[catStr] || catStr;
    }
});
