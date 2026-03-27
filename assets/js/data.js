// ==========================================
// KONFIGURASI GAMBAR & KONTAK PUSAT
// ==========================================
// EDIT FILE INI SESUAI DENGAN KEBUTUHAN ANDA
// ==========================================

const SITE_CONFIG = {
    // 1. INFO KONTAK
    contact: {
        whatsapp: "6282224224608", // Format dengan kode negara (62 untuk Indonesia), tanpa 0, spasi, atau tanda hubung
        displayWa: "0822-2422-4608", // Format untuk ditampilkan di web
        instagram: "starchamps.id", // Username IG tanpa @
        address: "Mall @ Alam Sutera Lt. 1, Tangerang",
        mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15864.212001716386!2d106.64332355!3d-6.23075675!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69fb7a224a1803%3A0xe74ce1cf2d02c896!2sMall%20%40%20Alam%20Sutera!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid" // Link Embed Google Maps
    },

    // 2. TIM KAMI (Untuk halaman /about/our-team.html)
    // Ganti nilai property "image" dengan URL dari hosting gambar Anda (Imgur, Google Drive direct link, dll)
    team: [
        {
            name: "Sarah Jasmine",
            role: "Senior Occupational Therapist",
            image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=400&auto=format&fit=crop", // CONTOH HOTLINK
            rating: 5,
            specialties: ["Autism Spectrum", "Sensory Processing", "ADHD"],
            quote: "Membantu setiap anak menemukan potensi maksimal mereka melalui intervensi yang menyenangkan.",
            certifications: ["SIPT Certified", "Sensory Integration"],
            social: {
                linkedin: "#",
                instagram: "#"
            },
            type: "terapis" // Kategori filter: 'terapis', 'coach', 'admin'
        },
        {
            name: "Budi Santoso",
            role: "Lead Physical Coach",
            image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=400&auto=format&fit=crop", // CONTOH HOTLINK
            rating: 5,
            specialties: ["Motorik Kasar", "Keseimbangan", "Kekuatan Otot"],
            quote: "Gerak adalah kunci untuk perkembangan otak yang optimal.",
            certifications: ["Pediatric Physical Therapy"],
            social: {
                linkedin: "#",
                instagram: "#"
            },
            type: "coach"
        },
        {
            name: "Dina Fitriani",
            role: "Child Psychologist",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop", // CONTOH HOTLINK
            rating: 5,
            specialties: ["School Readiness", "Kesulitan Belajar", "Regulasi Emosi"],
            quote: "Setiap langkah kecil adalah kemenangan besar bagi anak.",
            certifications: ["Master in Clinical Child Psychology"],
            social: {
                linkedin: "#",
                instagram: "#"
            },
            type: "terapis"
        },
        {
            name: "Rina Kartika",
            role: "Center Administrator",
            image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop", // CONTOH HOTLINK
            rating: 5,
            specialties: ["Jadwal", "Informasi Program", "Layanan Klien"],
            quote: "Siap membantu Anda menemukan program terbaik untuk si kecil.",
            certifications: ["Customer Service Excellence"],
            social: {
                linkedin: "#",
                instagram: "#"
            },
            type: "admin"
        }
    ],

    // 3. GALERI FASILITAS (Untuk halaman /about/facilities.html)
    // Ganti src dengan URL gambar resolusi tinggi, thumb dengan URL gambar kecil (opsional)
    facilities: [
        {
            id: 1,
            src: "https://images.unsplash.com/photo-1536640712-4d4c36ef0e2c?q=80&w=1000&auto=format&fit=crop",
            thumb: "https://images.unsplash.com/photo-1536640712-4d4c36ef0e2c?q=80&w=400&auto=format&fit=crop",
            title: "Ruang Star Sensory",
            desc: "Ruang terapi yang dirancang khusus dengan berbagai alat stimulasi sensorik (ayunan, trampolin, bola terapi).",
            category: "therapy-rooms" // Kategori: 'therapy-rooms', 'common-areas', 'activities'
        },
        {
            id: 2,
            src: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=1000&auto=format&fit=crop",
            thumb: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=400&auto=format&fit=crop",
            title: "Star Physical Area",
            desc: "Area luas dengan matras pelindung untuk melatih kemampuan motorik kasar dan keseimbangan anak.",
            category: "therapy-rooms"
        },
        {
            id: 3,
            src: "https://images.unsplash.com/photo-1540982542981-dff9a5996bfe?q=80&w=1000&auto=format&fit=crop",
            thumb: "https://images.unsplash.com/photo-1540982542981-dff9a5996bfe?q=80&w=400&auto=format&fit=crop",
            title: "Lobby & Ruang Tunggu",
            desc: "Area tunggu yang nyaman dan ramah anak untuk orang tua.",
            category: "common-areas"
        },
        {
            id: 4,
            src: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=1000&auto=format&fit=crop",
            thumb: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=400&auto=format&fit=crop",
            title: "Sesi Bermain Bersama",
            desc: "Anak-anak belajar berinteraksi dalam lingkungan yang aman dan terstruktur.",
            category: "activities"
        },
        {
            id: 5,
            src: "https://images.unsplash.com/photo-1472162072942-cd5147eb3902?q=80&w=1000&auto=format&fit=crop",
            thumb: "https://images.unsplash.com/photo-1472162072942-cd5147eb3902?q=80&w=400&auto=format&fit=crop",
            title: "Ruang Konsultasi",
            desc: "Area privat untuk asesmen anak bersama profesional.",
            category: "therapy-rooms"
        },
        {
            id: 6,
            src: "https://images.unsplash.com/photo-1587691592099-24045742c181?q=80&w=1000&auto=format&fit=crop",
            thumb: "https://images.unsplash.com/photo-1587691592099-24045742c181?q=80&w=400&auto=format&fit=crop",
            title: "Peralatan Edukasi",
            desc: "Mainan dan alat peraga edukatif sesuai standar terapi.",
            category: "activities"
        }
    ],

    // 4. GAMBAR PROGRAM (Untuk halaman /programs/[nama-program].html)
    // Digunakan untuk gambar representasi di setiap halaman detail
    programs: {
        starBloom: [
            { src: "https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=800&auto=format&fit=crop", caption: "Stimulasi Dini" },
            { src: "https://images.unsplash.com/photo-1510154221590-f69da1c66708?q=80&w=800&auto=format&fit=crop", caption: "Bermain Interaktif" }
        ],
        starPlay: [
            { src: "https://images.unsplash.com/photo-1544640808-32cb4fbadfac?q=80&w=800&auto=format&fit=crop", caption: "Bermain Sosial" },
            { src: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=800&auto=format&fit=crop", caption: "Eksplorasi Warna" }
        ],
        starSensory: [
            { src: "https://images.unsplash.com/photo-1536640712-4d4c36ef0e2c?q=80&w=800&auto=format&fit=crop", caption: "Ruang Sensorik" },
            { src: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=800&auto=format&fit=crop", caption: "Latihan Taktil" }
        ],
        starPhysical: [
            { src: "https://images.unsplash.com/photo-1515523110800-9415d13b84a8?q=80&w=800&auto=format&fit=crop", caption: "Motorik Kasar" },
            { src: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=800&auto=format&fit=crop", caption: "Keseimbangan" }
        ],
        starHarmony: [
            { src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop", caption: "Terapi Kelompok" },
            { src: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=800&auto=format&fit=crop", caption: "Bekerjasama" }
        ],
        starSynergy: [
            { src: "https://images.unsplash.com/photo-1603354350317-6f7aaa5911f8?q=80&w=800&auto=format&fit=crop", caption: "Terapi Synergis" },
            { src: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=800&auto=format&fit=crop", caption: "Aktivitas Kombinasi" }
        ],
        starReadyForSchool: [
            { src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800&auto=format&fit=crop", caption: "Kesiapan Belajar" },
            { src: "https://images.unsplash.com/photo-1427504494785-3a9a275306e6?q=80&w=800&auto=format&fit=crop", caption: "Fokus & Konsentrasi" }
        ]
    }
};

// Pastikan file ini bisa diakses secara global oleh script lain (mis. main.js)
window.SITE_CONFIG = SITE_CONFIG;
