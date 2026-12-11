        // Mobile side navigation & smooth scroll
        // ---------------------------------------------------------------
        function scrollToTopSection(id) {
            const target = document.getElementById(id);
            if (!target) return;
            const nav = document.querySelector('.site-nav');
            const offset = nav ? nav.offsetHeight + 12 : 0;
            const y = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
            if (window.location.pathname !== '/admin' && window.location.pathname !== '/admin/') {
                history.replaceState(null, '', id === 'hero' ? window.location.pathname : '#' + id);
            }
        }

        function toggleMobileNav() {
            const drawer = document.getElementById('mobileSideNav');
            const overlay = document.getElementById('mobileNavOverlay');
            const btn = document.getElementById('mobileMenuBtn');
            if (!drawer || !overlay || !btn) return;
            const active = drawer.classList.toggle('active');
            overlay.classList.toggle('active', active);
            btn.setAttribute('aria-expanded', String(active));
            btn.setAttribute('aria-label', active ? 'Close navigation menu' : 'Open navigation menu');
            document.body.style.overflow = active ? 'hidden' : '';
        }

        function closeMobileNav() {
            const drawer = document.getElementById('mobileSideNav');
            const overlay = document.getElementById('mobileNavOverlay');
            const btn = document.getElementById('mobileMenuBtn');
            if (!drawer) return;
            drawer.classList.remove('active');
            if (overlay) overlay.classList.remove('active');
            if (btn) {
                btn.setAttribute('aria-expanded', 'false');
                btn.setAttribute('aria-label', 'Open navigation menu');
            }
            document.body.style.overflow = '';
        }

        // ---------------------------------------------------------------
        // Bilingual i18n dictionary (100% consistent ID & EN)
        // ---------------------------------------------------------------
        const I18N = {
            id: {
                "a11y.skip": "Langsung ke konten utama",
                "nav.projects": "Proyek",
                "nav.experience": "Pengalaman",
                "nav.skills": "Keahlian",
                "nav.education": "Pendidikan",
                "nav.contact": "Kontak",
                "nav.cv": "Download CV",
                "hero.focus": "Embedded Systems, IoT & Pengembangan Web",
                "hero.explore": "Lihat Proyek",
                "hero.contact": "Hubungi Saya",
                "projects.tag": "01 / Proyek Pilihan",
                "projects.title": "Proyek Pilihan",
                "docs.tag": "Dokumentasi",
                "docs.title": "Dokumentasi & Aktivitas",
                "experience.tag": "02 / Pengalaman",
                "experience.title": "Pengalaman Profesional & Organisasi",
                "skills.tag": "03 / Keahlian & Tools",
                "skills.title": "Keahlian & Tools",
                "tools.eyebrow": "Alur Kerja",
                "tools.title": "Tools & Alur Kerja Harian",
                "tools.subtitle": "Editor kode, lingkungan firmware embedded, agen AI coding, serta tooling deployment harian.",
                "growth.tag": "04 / Fokus Saat Ini",
                "growth.title": "Sedang Dipelajari & Target Berikutnya",
                "growth.learningKicker": "01 · Pendalaman Teknis",
                "growth.goalKicker": "02 · Arah Karier",
                "growth.learningTitle": "Sedang Dipelajari",
                "growth.goalTitle": "Target Berikutnya",
                "growth.learning": "Memperdalam Python untuk pengolahan data, alur kerja geospasial, serta praktik rekayasa perangkat lunak yang mendukung sistem IoT dan embedded.",
                "growth.goal": "Berkembang sebagai Embedded, IoT, atau Fullstack Systems Engineer dengan kemampuan lebih matang di hardware debugging, keandalan firmware, dan integrasi sistem.",
                "education.tag": "05 / Pendidikan",
                "education.title": "Pendidikan",
                "cert.tag": "Sertifikasi",
                "cert.title": "Sertifikasi & Pelatihan",
                "contact.tag": "06 / Kontak",
                "contact.title": "Mari Terhubung",
                "contact.cardTitle": "Saluran Langsung",
                "contact.cardDesc": "Rekruter, tim engineering, atau kolaborator dapat menghubungi saya melalui email, LinkedIn, maupun form pesan.",
                "contact.copy": "Salin",
                "contact.copied": "Tersalin",
                "contact.location": "Surabaya, Jawa Timur, Indonesia",
                "contact.whatsapp": "Chat via WhatsApp",
                "contact.name": "Nama",
                "contact.email": "Email",
                "contact.subject": "Subjek",
                "contact.message": "Pesan",
                "contact.send": "Kirim Pesan",
                "contact.hint": "Pesan Anda diteruskan langsung ke email saya dan umumnya dibalas dalam 1×24 jam.",
                "counter.label": "Kunjungan",
                "qr.button": "QR Portofolio",
                "qr.title": "QR Code Portofolio",
                "qr.download": "Unduh QR",
                "footer.top": "Kembali ke atas"
            },
            en: {
                "a11y.skip": "Skip to content",
                "nav.projects": "Projects",
                "nav.experience": "Experience",
                "nav.skills": "Skills",
                "nav.education": "Education",
                "nav.contact": "Contact",
                "nav.cv": "Download CV",
                "hero.focus": "Embedded Systems, IoT & Web Development",
                "hero.explore": "View Projects",
                "hero.contact": "Contact Me",
                "projects.tag": "01 / Selected Projects",
                "projects.title": "Selected Projects",
                "docs.tag": "Documentation",
                "docs.title": "Documentation & Activities",
                "experience.tag": "02 / Experience",
                "experience.title": "Professional & Organizational Experience",
                "skills.tag": "03 / Skills & Tools",
                "skills.title": "Skills & Tools",
                "tools.eyebrow": "Workflow Stack",
                "tools.title": "Tools & Daily Workflow",
                "tools.subtitle": "Editors, embedded firmware environments, AI coding agents, and daily deployment tooling.",
                "growth.tag": "04 / Current Focus",
                "growth.title": "Currently Learning & Next Goal",
                "growth.learningKicker": "01 · Active Study",
                "growth.goalKicker": "02 · Career Direction",
                "growth.learningTitle": "Currently Learning",
                "growth.goalTitle": "Next Goal",
                "growth.learning": "Deepening Python for data processing, geospatial workflows, and reliable software engineering practices supporting IoT and embedded systems.",
                "growth.goal": "Growing into an Embedded, IoT, or Fullstack Systems Engineer with stronger capabilities in hardware debugging, firmware reliability, and end-to-end system integration.",
                "education.tag": "05 / Education",
                "education.title": "Education",
                "cert.tag": "Certifications",
                "cert.title": "Certifications & Training",
                "contact.tag": "06 / Contact",
                "contact.title": "Get in Touch",
                "contact.cardTitle": "Direct Channels",
                "contact.cardDesc": "Recruiters, engineering teams, and collaborators can reach out via email, LinkedIn, or the message form.",
                "contact.copy": "Copy",
                "contact.copied": "Copied",
                "contact.location": "Surabaya, East Java, Indonesia",
                "contact.whatsapp": "Chat via WhatsApp",
                "contact.name": "Name",
                "contact.email": "Email",
                "contact.subject": "Subject",
                "contact.message": "Message",
                "contact.send": "Send Message",
                "contact.hint": "Messages are delivered directly to my inbox. Typical response time is within 24 hours.",
                "counter.label": "Portfolio Views",
                "qr.button": "Portfolio QR",
                "qr.title": "Portfolio QR Code",
                "qr.download": "Download QR",
                "footer.top": "Back to top"
            }
        };

        // ---------------------------------------------------------------
        // Light / Dark theme
        // ---------------------------------------------------------------
        let currentTheme = localStorage.getItem('portfolio_theme') || 'dark';
        function applyTheme() {
            document.documentElement.dataset.theme = currentTheme;
            const btn = document.getElementById('themeToggle');
            if (btn) {
                btn.title = currentTheme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
                btn.setAttribute('aria-label', btn.title);
            }
            const themeMeta = document.querySelector('meta[name="theme-color"]');
            if (themeMeta) {
                themeMeta.setAttribute('content', currentTheme === 'light' ? '#F8F9FA' : '#0B0D10');
            }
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
                    el.textContent = dict[key];
                }
            });
            const langBtn = document.getElementById('langToggle');
            if (langBtn) {
                langBtn.textContent = currentLang === 'id' ? 'EN' : 'ID';
                langBtn.setAttribute('aria-label', currentLang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia');
            }
            document.documentElement.lang = currentLang;
            document.title = currentLang === 'id'
                ? 'Fathurrahman Firdaus | Portofolio Teknik Komputer'
                : 'Fathurrahman Firdaus | Computer Engineering Portfolio';
            if (typeof renderAll === 'function' && typeof dataCache !== 'undefined' && dataCache) {
                renderAll();
            }
        }
        function toggleLanguage() {
            currentLang = currentLang === 'id' ? 'en' : 'id';
            localStorage.setItem('portfolio_lang', currentLang);
            applyLanguage();
        }

        // Silent view counter (recorded in Firebase RTDB, shown ONLY inside Admin Bar)
        async function incrementViewCounter() {
            const counterEl = document.getElementById('viewCounter');
            try {
                if (FIREBASE_ENABLED) {
                    const ref = db.ref('portfolioStats/views');
                    const result = await ref.transaction(v => (Number(v) || 0) + 1);
                    if (counterEl) counterEl.textContent = (result.snapshot.val() || 0).toLocaleString();
                } else {
                    const key = 'portfolio_local_views';
                    const n = (Number(localStorage.getItem(key)) || 0) + 1;
                    localStorage.setItem(key, n);
                    if (counterEl) counterEl.textContent = n.toLocaleString();
                }
            } catch (e) {
                if (counterEl) counterEl.textContent = '—';
                console.warn('View counter unavailable', e);
            }
        }

        let copyEmailResetTimer = null;
        async function copyEmailAddress() {
            const email = 'fathurfirdaus32@gmail.com';
            const btn = document.getElementById('copyEmailBtn');
            const dict = I18N[currentLang] || I18N.en;
            let copied = false;
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(email);
                    copied = true;
                }
            } catch (_) {}
            if (!copied) {
                try {
                    const tmp = document.createElement('textarea');
                    tmp.value = email;
                    tmp.setAttribute('readonly', '');
                    tmp.style.position = 'fixed';
                    tmp.style.opacity = '0';
                    document.body.appendChild(tmp);
                    tmp.select();
                    copied = document.execCommand('copy');
                    tmp.remove();
                } catch (_) {}
            }
            if (copied) {
                if (btn) {
                    btn.dataset.copied = 'true';
                    const labelEl = btn.querySelector('.copy-label');
                    if (labelEl) labelEl.textContent = dict['contact.copied'] || 'Copied';
                    clearTimeout(copyEmailResetTimer);
                    copyEmailResetTimer = setTimeout(() => {
                        btn.dataset.copied = 'false';
                        if (labelEl) labelEl.textContent = (I18N[currentLang] || I18N.en)['contact.copy'] || 'Copy';
                    }, 1800);
                }
                showToast(currentLang === 'id' ? 'Alamat email disalin.' : 'Email address copied.');
            } else {
                showToast(currentLang === 'id' ? 'Gagal menyalin email.' : 'Could not copy email.', true);
            }
        }

        function getPortfolioUrl() {
            const url = new URL(window.location.href);
            url.pathname = '/';
            url.hash = '';
            url.search = '';
            return url.href;
        }

        function openQRModal() {
            const url = getPortfolioUrl();
            const qr = document.getElementById('portfolioQR');
            qr.src = 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=' + encodeURIComponent(url);
            qr.alt = 'QR Code — ' + url;
            document.getElementById('qrUrl').textContent = url;
            openModal('modal-qr');
        }

        function downloadQR() {
            const img = document.getElementById('portfolioQR');
            const a = document.createElement('a');
            a.href = img.src;
            a.download = 'fathurrahman-portfolio-qr.png';
            a.rel = 'noopener noreferrer';
            a.target = '_blank';
            a.click();
        }

        const CONTACT_COOLDOWN_MS = 60000;
        let lastContactSentAt = 0;

        async function handleContactSubmit(e) {
            e.preventDefault();
            const honeypot = (document.getElementById('contact-website')?.value || '').trim();
            if (honeypot) {
                document.getElementById('contactForm').reset();
                return;
            }

            const now = Date.now();
            const lastStored = Number(sessionStorage.getItem('portfolio_contact_last_sent') || 0);
            const lastSent = Math.max(lastContactSentAt, lastStored);
            if (lastSent && now - lastSent < CONTACT_COOLDOWN_MS) {
                const waitSec = Math.ceil((CONTACT_COOLDOWN_MS - (now - lastSent)) / 1000);
                showToast(
                    currentLang === 'id'
                        ? `Mohon tunggu ${waitSec} detik sebelum mengirim pesan lagi.`
                        : `Please wait ${waitSec}s before sending another message.`,
                    true
                );
                return;
            }

            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const subject = document.getElementById('contact-subject').value.trim();
            const message = document.getElementById('contact-message').value.trim();

            if (!name || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 150 || !subject || subject.length > 150 || message.length < 10 || message.length > 2000) {
                showToast(
                    currentLang === 'id'
                        ? 'Pastikan semua kolom valid dan panjang pesan minimal 10 karakter.'
                        : 'Please ensure all fields are valid and your message is at least 10 characters.',
                    true
                );
                return;
            }

            if (!window.emailjs || EMAILJS_CONFIG.publicKey === "YOUR_EMAILJS_PUBLIC_KEY") {
                showToast(currentLang === 'id' ? 'Layanan pesan belum tersedia.' : 'Message service is currently unavailable.', true);
                return;
            }

            const btn = document.getElementById('contactSubmitBtn');
            const origBtnHtml = btn.innerHTML;
            btn.disabled = true;
            btn.innerHTML = `<span class="btn-spinner" aria-hidden="true"></span> <span>${currentLang === 'id' ? 'Mengirim...' : 'Sending...'}</span>`;
            try {
                await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, {
                    from_name: name,
                    from_email: email,
                    subject,
                    message
                });
                lastContactSentAt = Date.now();
                sessionStorage.setItem('portfolio_contact_last_sent', String(lastContactSentAt));
                document.getElementById('contactForm').reset();
                const ok = document.getElementById('contactSuccess');
                ok.textContent = currentLang === 'id' ? 'Pesan berhasil dikirim.' : 'Message sent successfully.';
                ok.classList.add('show');
                showToast(currentLang === 'id' ? 'Pesan berhasil dikirim.' : 'Message sent successfully.');
            } catch (err) {
                console.error(err);
                if (err && err.status === 429) {
                    showToast(currentLang === 'id' ? 'Terlalu sering mengirim pesan. Coba lagi sebentar.' : 'Too many requests. Please wait a moment.', true);
                } else {
                    showToast(currentLang === 'id' ? 'Gagal mengirim pesan. Silakan coba lagi atau hubungi lewat Email.' : 'Failed to send message. Please try again or reach out via Email.', true);
                }
            } finally {
                btn.disabled = false;
                btn.innerHTML = origBtnHtml;
            }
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
        window.addEventListener('hashchange', () => {
            if (window.location.hash === '#admin' && !adminMode && typeof openModal === 'function') {
                openModal('modal-login');
            }
        });

        document.addEventListener('DOMContentLoaded', () => {
            updateAdminButton();
            applyTheme();
            applyLanguage();
            initDataLayer();
            incrementViewCounter();
        });
