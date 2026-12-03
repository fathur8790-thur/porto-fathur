        // Mobile side navigation
        // ---------------------------------------------------------------
        function scrollToTopSection(id) {
            const target = document.getElementById(id);
            if (!target) return;
            const nav = document.querySelector('nav');
            const offset = nav ? nav.offsetHeight + 10 : 0;
            const y = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
            history.replaceState(null, '', id === 'hero' ? window.location.pathname : '#' + id);
        }

        function toggleMobileNav() {
            const drawer = document.getElementById('mobileSideNav');
            const overlay = document.getElementById('mobileNavOverlay');
            const btn = document.getElementById('mobileMenuBtn');
            const active = drawer.classList.toggle('active');
            overlay.classList.toggle('active', active);
            btn.setAttribute('aria-expanded', String(active));
            btn.innerHTML = active ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
            document.body.style.overflow = active ? 'hidden' : '';
        }
        function closeMobileNav() {
            const drawer = document.getElementById('mobileSideNav');
            const overlay = document.getElementById('mobileNavOverlay');
            const btn = document.getElementById('mobileMenuBtn');
            if (!drawer) return;
            drawer.classList.remove('active');
            overlay.classList.remove('active');
            if (btn) {
                btn.setAttribute('aria-expanded', 'false');
                btn.innerHTML = '<i class="fa-solid fa-bars"></i>';
            }
            document.body.style.overflow = '';
        }

        // ---------------------------------------------------------------
        // Language toggle, view counter, QR code and contact form
        // ---------------------------------------------------------------
        const I18N = {
            id: {
                "nav.about":"Tentang","nav.projects":"Proyek","nav.docs":"Dokumentasi","nav.experience":"Pengalaman","nav.skills":"Keahlian","nav.education":"Pendidikan","nav.growth":"Growth","nav.contact":"Kontak",
                "hero.badge":"Open for Job Opportunities & Collaborations","hero.hi":"Hi, Saya","hero.explore":"Eksplor Portofolio","hero.contact":"Hubungi Saya",
                "projects.tag":"Featured Works","projects.title":"Proyek Unggulan",
                "docs.tag":"Visual Gallery & Logs","docs.title":"Dokumentasi & Aktivitas",
                "experience.tag":"Career & Leadership","experience.title":"Pengalaman Profesional & Organisasi",
                "skills.tag":"Competencies","skills.title":"Keahlian & Kemampuan",
                "education.tag":"Academic","education.title":"Pendidikan",
                "cert.tag":"Credentials","cert.title":"Sertifikasi & Pelatihan",
                "growth.tag":"Growth","growth.title":"Currently Learning / Next Goal","growth.learningTitle":"Currently Learning","growth.goalTitle":"Next Goal",
                "growth.learning":"Memperdalam Python untuk data processing, geospatial data, dan workflow engineering yang dapat mendukung pengembangan sistem IoT dan intelligent systems.",
                "growth.goal":"Mengembangkan kemampuan menjadi Electronics / Embedded Engineer yang kuat di hardware debugging, firmware, automation, dan system integration.",
                "contact.tag":"Get in Touch","contact.title":"Mari Terhubung","contact.cardTitle":"Open for Opportunities","contact.cardDesc":"Recruiter atau collaborator dapat menghubungi saya langsung melalui form di samping.",
                "contact.location":"Surabaya, Jawa Timur, Indonesia",
                "contact.name":"Nama","contact.email":"Email","contact.subject":"Subject","contact.message":"Pesan","contact.send":"Kirim Pesan","contact.hint":"Form ini menggunakan EmailJS. Isi konfigurasi di bagian JavaScript sebelum dipakai production.",
                "counter.label":"Portfolio Views","qr.title":"QR Code Portfolio"
            },
            en: {
                "nav.about":"About","nav.projects":"Projects","nav.docs":"Documentation","nav.experience":"Experience","nav.skills":"Skills","nav.education":"Education","nav.growth":"Growth","nav.contact":"Contact",
                "hero.badge":"Open for Job Opportunities & Collaborations","hero.hi":"Hi, I'm","hero.explore":"Explore Portfolio","hero.contact":"Contact Me",
                "projects.tag":"Featured Works","projects.title":"Featured Projects",
                "docs.tag":"Visual Gallery & Logs","docs.title":"Documentation & Activities",
                "experience.tag":"Career & Leadership","experience.title":"Professional & Organizational Experience",
                "skills.tag":"Competencies","skills.title":"Skills & Competencies",
                "education.tag":"Academic","education.title":"Education",
                "cert.tag":"Credentials","cert.title":"Certifications & Training",
                "growth.tag":"Growth","growth.title":"Currently Learning / Next Goal","growth.learningTitle":"Currently Learning","growth.goalTitle":"Next Goal",
                "growth.learning":"Deepening Python for data processing, geospatial data, and engineering workflows that support IoT and intelligent systems.",
                "growth.goal":"Growing toward an Electronics / Embedded Engineer role with stronger skills in hardware debugging, firmware, automation, and system integration.",
                "contact.tag":"Get in Touch","contact.title":"Let's Connect","contact.cardTitle":"Open for Opportunities","contact.cardDesc":"Recruiters and collaborators can contact me directly through the form.",
                "contact.location":"Surabaya, East Java, Indonesia",
                "contact.name":"Name","contact.email":"Email","contact.subject":"Subject","contact.message":"Message","contact.send":"Send Message","contact.hint":"This form uses EmailJS. Fill in the configuration in the JavaScript section before production use.",
                "counter.label":"Portfolio Views","qr.title":"Portfolio QR Code"
            }
        };
        // ---------------------------------------------------------------
        // Light / Dark theme
        // ---------------------------------------------------------------
        let currentTheme = localStorage.getItem('portfolio_theme') || 'dark';
        function applyTheme() {
            document.documentElement.dataset.theme = currentTheme;
            const btn = document.getElementById('themeToggle');
            if (btn) btn.title = currentTheme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
        }
        function toggleTheme() {
            currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
            localStorage.setItem('portfolio_theme', currentTheme);
            applyTheme();
        }
        applyTheme();

        const storedLang = localStorage.getItem('portfolio_lang');
        let currentLang = (storedLang === 'id' || storedLang === 'en') ? storedLang : 'en';
        function applyLanguage() {
            const dict = I18N[currentLang] || I18N.en;
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.dataset.i18n;
                if (dict[key]) {
                    if (el.tagName === 'P' && key === 'hero.subtitle') return;
                    el.textContent = dict[key];
                }
            });
            const langBtn = document.getElementById('langToggle');
            if (langBtn) langBtn.textContent = currentLang === 'id' ? 'EN' : 'ID';
            document.documentElement.lang = currentLang;
            if (typeof renderAll === 'function' && typeof dataCache !== 'undefined' && dataCache) {
                renderAll();
            }
        }
        function toggleLanguage() {
            currentLang = currentLang === 'id' ? 'en' : 'id';
            localStorage.setItem('portfolio_lang', currentLang);
            applyLanguage();
        }

        async function incrementViewCounter() {
            try {
                if (FIREBASE_ENABLED) {
                    const ref = db.ref('portfolioStats/views');
                    const result = await ref.transaction(v => (Number(v) || 0) + 1);
                    document.getElementById('viewCounter').textContent = (result.snapshot.val() || 0).toLocaleString();
                } else {
                    const key='portfolio_local_views';
                    const n=(Number(localStorage.getItem(key))||0)+1;
                    localStorage.setItem(key,n);
                    document.getElementById('viewCounter').textContent=n.toLocaleString();
                }
            } catch(e) {
                document.getElementById('viewCounter').textContent='—';
                console.warn('View counter unavailable',e);
            }
        }

        function getPortfolioUrl() {
            const url = new URL(window.location.href);
            url.hash = '';
            url.search = '';
            return url.href;
        }

        function openQRModal() {
            const url = getPortfolioUrl();
            const qr = document.getElementById('portfolioQR');
            qr.src = 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=' + encodeURIComponent(url);
            qr.alt = 'QR Code menuju ' + url;
            document.getElementById('qrUrl').textContent = url;
            openModal('modal-qr');
        }
        function downloadQR() {
            const img=document.getElementById('portfolioQR');
            const a=document.createElement('a'); a.href=img.src; a.download='fathurrahman-portfolio-qr.png'; a.target='_blank'; a.click();
        }

        async function handleContactSubmit(e) {
            e.preventDefault();
            if (!window.emailjs || EMAILJS_CONFIG.publicKey === "YOUR_EMAILJS_PUBLIC_KEY") {
                showToast('EmailJS belum dikonfigurasi.', true);
                return;
            }
            const btn=document.getElementById('contactSubmitBtn');
            btn.disabled=true;
            try {
                await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, {
                    from_name: document.getElementById('contact-name').value.trim(),
                    from_email: document.getElementById('contact-email').value.trim(),
                    subject: document.getElementById('contact-subject').value.trim(),
                    message: document.getElementById('contact-message').value.trim()
                });
                document.getElementById('contactForm').reset();
                const ok=document.getElementById('contactSuccess');
                ok.textContent=currentLang==='id' ? 'Pesan berhasil dikirim.' : 'Message sent successfully.';
                ok.classList.add('show');
                showToast(currentLang==='id' ? 'Pesan berhasil dikirim.' : 'Message sent successfully.');
            } catch(err) {
                console.error(err);
                showToast(currentLang==='id' ? 'Gagal mengirim pesan. Periksa konfigurasi EmailJS.' : 'Failed to send. Check EmailJS configuration.', true);
            } finally { btn.disabled=false; }
        }

        // Close modals/lightbox on overlay click or Escape
        document.addEventListener('click', e => {
            if (e.target.classList.contains('modal-overlay')) e.target.classList.remove('active');
            if (e.target.id === 'lightbox') closeLightbox();
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') {
                document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
                closeLightbox();
                closeMobileNav();
            }
        });

        document.addEventListener('DOMContentLoaded', () => {
            updateAdminButton();
            applyTheme();
            applyLanguage();
            initDataLayer();
            incrementViewCounter();
        });
