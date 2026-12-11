        // Default seed data (used as the very first write to Firebase, or
        // when syncing revised 2026 portfolio content via Admin Mode)
        // ---------------------------------------------------------------
        const defaultData = {
            projects: [
                {
                    id: 1,
                    badge: { en: "Final Project · IoT & Edge ML", id: "Tugas Akhir · IoT & Edge ML" },
                    period: "2025 – 2026",
                    title: "Smart Solar Optimization System",
                    image: "",
                    desc: {
                        en: "Built an ESP32-based solar energy load optimization system running an embedded C++ CART Decision Tree (99.36% accuracy, 100% precision) for automatic switching.\nDeveloped a real-time web dashboard via Firebase RTDB monitoring six parameters: voltage, current, power, temperature, humidity, and light intensity.",
                        id: "Membangun sistem optimasi beban energi surya berbasis ESP32 dengan embedded CART Decision Tree C++ (akurasi 99,36%, presisi 100%) untuk perpindahan beban otomatis.\nMengembangkan dashboard web real-time berbasis Firebase RTDB untuk memantau enam parameter: tegangan, arus, daya, suhu, kelembapan, dan intensitas cahaya."
                    },
                    tech: ["ESP32", "C++", "CART Edge ML", "Firebase RTDB", "Web Dashboard"],
                    demo: "https://collect-data-solar-panel.web.app/",
                    github: ""
                },
                {
                    id: 2,
                    badge: { en: "Personal Project · Web App", id: "Proyek Mandiri · Web App" },
                    period: "2026",
                    title: "Faaz Wisata — Tour & Travel Nusantara",
                    image: "",
                    desc: {
                        en: "Built a responsive Indonesian travel platform showcasing Open Trip, Private Trip, Corporate, Study Tour, and Honeymoon packages.\nImplemented interactive destination exploration, flexible itinerary planning, and direct WhatsApp consultation routing.",
                        id: "Membangun platform web wisata Nusantara responsif untuk katalog paket Open Trip, Private Trip, Corporate, Study Tour, hingga Honeymoon.\nMenyediakan eksplorasi destinasi interaktif, perencana itinerary fleksibel, serta alur konsultasi langsung ke WhatsApp."
                    },
                    tech: ["Next.js", "React", "Responsive UI", "Vercel"],
                    demo: "https://website-faaaz.vercel.app/",
                    github: ""
                },
                {
                    id: 3,
                    badge: { en: "Personal Project · Web Tool", id: "Proyek Mandiri · Web Tool" },
                    period: "2026",
                    title: "Kamus Web Dev — Reference & Playground",
                    image: "",
                    desc: {
                        en: "Created an interactive web development glossary and clickable webpage anatomy playground covering HTML, CSS, JavaScript, React, security, and deployment.\nAdded category filtering, persistent learning progress tracking, and offline-ready PWA support on GitHub Pages.",
                        id: "Membuat kamus istilah web development dan playground anatomi halaman interaktif mencakup HTML, CSS, JavaScript, React, keamanan, hingga deployment.\nDilengkapi filter kategori, pelacakan progres belajar tersimpan, serta dukungan PWA offline di GitHub Pages."
                    },
                    tech: ["HTML5", "CSS3", "JavaScript", "PWA", "GitHub Pages"],
                    demo: "https://fathur8790-thur.github.io/kamus-web-dev/",
                    github: "https://github.com/fathur8790-thur/kamus-web-dev"
                }
            ],
            docs: [],
            experiences: [
                {
                    id: 1796312981114,
                    category: "Work Experience",
                    role: "Research and Development Intern",
                    company: "Yayasan LEBIH (Lingkaran Bumi Indonesia Hijau)",
                    date: { en: "Aug 2025 – Jun 2026", id: "Agu 2025 – Jun 2026" },
                    bullets: {
                        en: [
                            "Assembled, installed, and maintained IoT hardware systems for real-time melon and mustard greens growth monitoring.",
                            "Integrated sensor modules, executed hardware testing, and performed field troubleshooting to maintain stable telemetry."
                        ],
                        id: [
                            "Merakit, menginstalasi, dan memelihara perangkat keras sistem IoT untuk pemantauan pertumbuhan tanaman melon dan sawi secara real-time.",
                            "Mengintegrasikan modul sensor, melakukan pengujian perangkat keras, dan menangani troubleshooting lapangan agar pemantauan berjalan stabil."
                        ]
                    }
                },
                {
                    id: 1,
                    category: "Work Experience",
                    role: "Fullstack Engineer Intern",
                    company: "PT Dwara Artha Digital | Sidoarjo",
                    date: { en: "Oct 2026 – Present", id: "Okt 2026 – Sekarang" },
                    bullets: {
                        en: [
                            "Developed responsive front-end web interfaces and integrated UI components with backend services and APIs.",
                            "Collaborated through GitHub repositories and pull request workflows, using AI-assisted coding tools as a secondary productivity aid."
                        ],
                        id: [
                            "Mengembangkan antarmuka front-end web responsif serta mengintegrasikan komponen UI dengan layanan backend dan API.",
                            "Berkolaborasi melalui alur kerja repositori GitHub, dengan dukungan AI-assisted coding tools sebagai alat bantu percepatan pengembangan."
                        ]
                    }
                },
                {
                    id: 2,
                    category: "Work Experience",
                    role: "Technician / Support Engineer Intern",
                    company: "Stasiun Meteorologi Kelas I Juanda BMKG | Sidoarjo",
                    date: { en: "Jan – Jun 2025", id: "Jan – Jun 2025" },
                    bullets: {
                        en: [
                            "Maintained aviation meteorological instrumentation including LLWAS, AWOS, weather radar, weather display systems, and digital barometers.",
                            "Conducted daily operational monitoring to support reliable meteorological observations and aviation safety."
                        ],
                        id: [
                            "Memelihara peralatan observasi meteorologi penerbangan meliputi LLWAS, AWOS, radar cuaca, sistem display cuaca, dan barometer digital.",
                            "Melakukan pemantauan operasional harian untuk menjaga keandalan data observasi meteorologi dan keselamatan penerbangan."
                        ]
                    }
                },
                {
                    id: 3,
                    category: "Organizational",
                    role: "Head of HMCE",
                    company: "HMCE (Himpunan Mahasiswa Computer Engineering) — PENS",
                    date: "2025 – 2026",
                    bullets: {
                        en: [
                            "Led and coordinated cross-functional student engineering programs, strategic decisions, and internal–external stakeholder communication."
                        ],
                        id: [
                            "Memimpin dan mengoordinasikan program kerja lintas divisi, pengambilan keputusan strategis, serta komunikasi dengan pemangku kepentingan internal maupun eksternal."
                        ]
                    }
                },
                {
                    id: 4,
                    category: "Organizational",
                    role: "Media & Information Division",
                    company: "Generasi Baru Indonesia (GENBI) PENS",
                    date: "2024 – 2025",
                    bullets: {
                        en: [
                            "Produced visual communication materials and managed event documentation across scholarship community initiatives."
                        ],
                        id: [
                            "Merancang materi komunikasi visual dan mengelola dokumentasi kegiatan pada program komunitas penerima beasiswa."
                        ]
                    }
                },
                {
                    id: 5,
                    category: "Organizational",
                    role: "Media and Information Staff",
                    company: "HMCE (Himpunan Mahasiswa Computer Engineering) — PENS",
                    date: "2023 – 2024",
                    bullets: {
                        en: [
                            "Managed organizational channels and published technical event coverage to support student engagement."
                        ],
                        id: [
                            "Mengelola kanal informasi organisasi dan memublikasikan dokumentasi kegiatan untuk meningkatkan keterlibatan mahasiswa."
                        ]
                    }
                }
            ],
            skills: {
                "Embedded Systems & IoT": [
                    "ESP32",
                    "C / C++",
                    "Arduino IDE",
                    "Sensor Integration",
                    "UART",
                    "Firebase RTDB",
                    "Edge ML (CART)",
                    "Meteorological Instrumentation (LLWAS, AWOS, Radar)"
                ],
                "Web & Software Development": [
                    "HTML5 / CSS3",
                    "JavaScript",
                    "React",
                    "Next.js",
                    "Responsive UI",
                    "PWA",
                    "Python (Basic)",
                    "Git / GitHub",
                    "VS Code",
                    "Firebase & Vercel Hosting"
                ],
                "Leadership & Work Standards": [
                    "K3 Listrik Awareness",
                    "Technical Troubleshooting",
                    "Strategic Leadership",
                    "Cross-Functional Coordination",
                    "Stakeholder Communication",
                    "Media & Documentation"
                ],
                "Languages": [
                    "Indonesian (Native)",
                    "English (Intermediate)"
                ]
            },
            tools: [
                {
                    id: 1,
                    name: "VS Code",
                    category: "IDE & Embedded",
                    icon: "vscode",
                    role: {
                        en: "Primary code editor for web & IoT projects",
                        id: "Editor kode utama untuk proyek web & IoT"
                    }
                },
                {
                    id: 2,
                    name: "Arduino IDE",
                    category: "IDE & Embedded",
                    icon: "arduino",
                    role: {
                        en: "ESP32 firmware flashing, C++ build & serial debug",
                        id: "Flashing firmware ESP32, kompilasi C++ & serial debug"
                    }
                },
                {
                    id: 3,
                    name: "Codex",
                    category: "AI & Workflow",
                    icon: "terminal",
                    role: {
                        en: "CLI AI coding agent for refactoring & debugging",
                        id: "Agen AI coding CLI untuk refactoring & debugging"
                    }
                },
                {
                    id: 4,
                    name: "Antigravity",
                    category: "AI & Workflow",
                    icon: "orbit",
                    role: {
                        en: "Agentic AI IDE for planning & multi-file builds",
                        id: "IDE AI agentik untuk perencanaan & pengembangan fitur"
                    }
                },
                {
                    id: 5,
                    name: "Orca",
                    category: "AI & Workflow",
                    icon: "workflow",
                    role: {
                        en: "Multi-worktree workspace & parallel agent orchestration",
                        id: "Manajemen multi-worktree & orkestrasi agen paralel"
                    }
                },
                {
                    id: 6,
                    name: "Git & GitHub",
                    category: "VCS & Cloud",
                    icon: "git-branch",
                    role: {
                        en: "Version control, pull requests & team collaboration",
                        id: "Kontrol versi, pull request & kolaborasi repositori"
                    }
                },
                {
                    id: 7,
                    name: "Firebase",
                    category: "VCS & Cloud",
                    icon: "database",
                    role: {
                        en: "Realtime Database telemetry, auth & static hosting",
                        id: "Telemetri Realtime Database, autentikasi & hosting web"
                    }
                },
                {
                    id: 8,
                    name: "Vercel",
                    category: "VCS & Cloud",
                    icon: "triangle",
                    role: {
                        en: "Preview & production deployments for Next.js apps",
                        id: "Preview & deployment produksi untuk aplikasi Next.js"
                    }
                }
            ],
            education: [
                {
                    id: 1,
                    inst: "Politeknik Elektronika Negeri Surabaya (PENS) | Surabaya",
                    degree: {
                        en: "Bachelor of Applied Science in Computer Engineering (S.Tr.T.)",
                        id: "Sarjana Terapan Teknik Komputer (S.Tr.T.)"
                    },
                    period: "2022 – 2026",
                    grade: { en: "GPA 3.64 / 4.00", id: "IPK 3.64 / 4.00" },
                    desc: {
                        en: "Relevant Courseworks: Embedded Systems, Sensors & Actuators, Intelligent Systems, Robotics & Automation, Computer Networks\nAwards: Bank Indonesia Scholarship Awardee (GenBI) — Politeknik Elektronika Negeri Surabaya 2024/2025",
                        id: "Mata Kuliah Relevan: Sistem Tertanam, Sensor & Aktuator, Sistem Cerdas, Robotika & Otomasi, Jaringan Komputer\nPenghargaan: Penerima Beasiswa Bank Indonesia (GenBI) — Politeknik Elektronika Negeri Surabaya 2024/2025"
                    }
                }
            ],
            certifications: [
                { id: 1, title: "Electrical Occupational Safety and Health (K3) Awareness Training", issuer: "BPVP Sidoarjo & Kemnaker RI | 2026" },
                { id: 2, title: "IBM SkillsBuild University Education in IT (AI Agent for Programming)", issuer: "IBM & Hacktiv8 Indonesia | 2026" },
                { id: 3, title: "IBM SkillsBuild University Education in Data (AI Agent for Data Analysis)", issuer: "IBM & Hacktiv8 Indonesia | 2026" },
                { id: 4, title: "Maju Bareng AI for Work & Career Readiness with Google AI Products", issuer: "Hacktiv8 Indonesia | 2026" },
                { id: 1796312675386, title: "Customer Relationship Management (CRM)", issuer: "JSQO-BNSP | 2024" },
                { id: 1796312750742, title: "LKMM TD PENS", issuer: "BEM PENS | 2023" }
            ],
            profile: {
                avatarUrl: "",
                cvUrl: "CV_Fathurrahman_Firdaus_Eng_2026.pdf",
                cvFileName: "CV_Fathurrahman_Firdaus_Eng_2026.pdf",
                githubUrl: "https://github.com/fathur8790-thur",
                location: { en: "Surabaya, East Java, Indonesia", id: "Surabaya, Jawa Timur, Indonesia" },
                badge: { id: "TEKNIK KOMPUTER · PENS · SURABAYA", en: "COMPUTER ENGINEERING · PENS · SURABAYA" },
                greeting: { id: "Hi, Saya", en: "Hi, I'm" },
                name: "Fathurrahman Firdaus",
                subtitle: {
                    en: "Computer Engineering graduate (**S.Tr.T.**) from **PENS** focusing on **ESP32** hardware integration, IoT telemetry, and web development. Hands-on experience from **BMKG**, **Yayasan LEBIH**, and fullstack web internship, ready to contribute in an engineering team.",
                    id: "Lulusan baru Teknik Komputer (**S.Tr.T.**) dari **PENS** dengan fokus pada integrasi perangkat keras **ESP32**, telemetri IoT, dan pengembangan web. Memiliki pengalaman langsung di **BMKG**, **Yayasan LEBIH**, serta magang fullstack web, dan siap berkontribusi di lingkungan profesional."
                },
                cardName: "Fathurrahman Firdaus",
                cardRole: {
                    en: "Computer Engineering (S.Tr.T.) · Embedded, IoT & Web Dev",
                    id: "Teknik Komputer (S.Tr.T.) · Embedded, IoT & Web Dev"
                },
                stats: [
                    { value: "3.64 / 4.00", id: "S.Tr.T. Teknik Komputer, PENS", en: "S.Tr.T. Computer Engineering, PENS" },
                    { value: "3 Roles", id: "R&D IoT, Fullstack & BMKG", en: "IoT R&D, Fullstack & BMKG" },
                    { value: "IoT & Web", id: "Embedded, ESP32 & Web Dev", en: "Embedded, ESP32 & Web Dev" },
                    { value: "GenBI", id: "Penerima Beasiswa BI 2024/2025", en: "BI Scholarship Awardee 2024/2025" }
                ]
            }
        };

        // In-memory cache of current data (kept in sync with Firebase listeners, or localStorage)
        let dataCache = JSON.parse(JSON.stringify(defaultData));
        let adminMode = false;
        let db = null;
        let auth = null;

        // ---------------------------------------------------------------
        // XSS-safe HTML escaping — every piece of user-entered text must
        // pass through this before being interpolated into innerHTML.
        // ---------------------------------------------------------------
        function esc(str) {
            if (str === undefined || str === null) return '';
            return String(str)
                .replaceAll('&', '&amp;')
                .replaceAll('<', '&lt;')
                .replaceAll('>', '&gt;')
                .replaceAll('"', '&quot;')
                .replaceAll("'", '&#39;');
        }

        function safeUrl(url, allowDataImage = false, allowDataPdf = false) {
            if (!url) return '';
            const trimmed = String(url).trim();
            if (allowDataImage && /^data:image\/(?:png|jpe?g|webp|gif|avif|bmp);base64,[A-Za-z0-9+/=]+$/i.test(trimmed)) {
                return trimmed;
            }
            if (allowDataPdf && /^data:application\/pdf(?:;[^,]*)?;base64,[A-Za-z0-9+/=]+$/i.test(trimmed)) {
                return trimmed;
            }
            if (allowDataPdf && /^\/?(?!\/)[a-zA-Z0-9._\-\/]+\.pdf$/i.test(trimmed) && !trimmed.includes('..') && !trimmed.startsWith('//')) {
                return trimmed;
            }
            if (/^(https?:\/\/|mailto:)/i.test(trimmed)) {
                return trimmed;
            }
            return '';
        }

        const UPLOAD_LIMITS = {
            imageMaxBytes: 2 * 1024 * 1024, // 2 MB
            pdfMaxBytes: 5 * 1024 * 1024,   // 5 MB
            allowedImageTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']
        };

        function validateUploadFile(file, kind) {
            if (!file) return { ok: false, error: 'File tidak ditemukan.' };
            if (kind === 'image') {
                const hasValidMime = UPLOAD_LIMITS.allowedImageTypes.includes(file.type);
                const hasValidExt = /\.(jpe?g|png|webp|gif|avif)$/i.test(file.name || '');
                if (!hasValidMime && !hasValidExt) {
                    return { ok: false, error: 'Format gambar harus JPG, PNG, WebP, GIF, atau AVIF (SVG tidak diizinkan).' };
                }
                if (file.size > UPLOAD_LIMITS.imageMaxBytes) {
                    return { ok: false, error: 'Ukuran gambar maksimal 2 MB (disarankan pakai URL gambar).' };
                }
            } else if (kind === 'pdf') {
                const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name || '');
                if (!isPdf) {
                    return { ok: false, error: 'Harap pilih file dengan format PDF (.pdf).' };
                }
                if (file.size > UPLOAD_LIMITS.pdfMaxBytes) {
                    return { ok: false, error: 'Ukuran file PDF maksimal 5 MB.' };
                }
            }
            return { ok: true };
        }

        function showToast(message, isError) {
            const stack = document.getElementById('toastStack');
            if (!stack) return;
            const el = document.createElement('div');
            el.className = 'toast' + (isError ? ' error' : '');
            const span = document.createElement('span');
            span.textContent = message;
            el.appendChild(span);
            stack.appendChild(el);
            setTimeout(() => el.remove(), 3500);
        }

        function showUndoToast(message, onUndo, onCommit, durationMs = 5000) {
            const stack = document.getElementById('toastStack');
            if (!stack) {
                if (typeof onCommit === 'function') onCommit();
                return null;
            }
            const el = document.createElement('div');
            el.className = 'toast';
            el.setAttribute('role', 'status');

            const textEl = document.createElement('span');
            textEl.textContent = message;

            const undoBtn = document.createElement('button');
            undoBtn.type = 'button';
            undoBtn.className = 'toast-undo-btn';
            undoBtn.textContent = 'Urungkan';

            const bar = document.createElement('span');
            bar.className = 'toast-progress';
            bar.setAttribute('aria-hidden', 'true');
            bar.style.animationDuration = durationMs + 'ms';

            el.appendChild(textEl);
            el.appendChild(undoBtn);
            el.appendChild(bar);
            stack.appendChild(el);

            let settled = false;
            const finish = (undone) => {
                if (settled) return;
                settled = true;
                clearTimeout(timer);
                el.remove();
                if (undone) {
                    if (typeof onUndo === 'function') onUndo();
                } else {
                    if (typeof onCommit === 'function') onCommit();
                }
            };

            const timer = setTimeout(() => finish(false), durationMs);
            undoBtn.addEventListener('click', () => finish(true));

            return {
                flush() { finish(false); },
                cancel() { finish(true); }
            };
        }

        // ---------------------------------------------------------------
        // Data layer: abstracts over Firebase RTDB vs localStorage so the
        // rest of the app (render + save handlers) doesn't need to care.
        // ---------------------------------------------------------------
        function initDataLayer() {
            if (FIREBASE_ENABLED && typeof firebase !== 'undefined') {
                firebase.initializeApp(firebaseConfig);
                db = firebase.database();
                auth = firebase.auth();
                const banner = document.getElementById('modeBanner');
                if (banner) banner.classList.remove('show');

                Object.keys(defaultData).forEach(key => {
                    const ref = db.ref('portfolioData/' + key);
                    ref.on('value', snapshot => {
                        const val = snapshot.val();
                        if (val === null) {
                            dataCache[key] = JSON.parse(JSON.stringify(defaultData[key]));
                        } else if (val && typeof val === 'object' && val._empty === true) {
                            dataCache[key] = Array.isArray(defaultData[key]) ? [] : {};
                        } else if (Array.isArray(defaultData[key])) {
                            dataCache[key] = Array.isArray(val)
                                ? val.filter(Boolean)
                                : (typeof val === 'object' ? Object.values(val).filter(Boolean) : []);
                        } else {
                            dataCache[key] = val;
                        }
                        renderSection(key);
                    }, err => {
                        if (key === 'tools') {
                            console.warn('Firebase read fallback for tools:', err);
                            dataCache.tools = JSON.parse(JSON.stringify(defaultData.tools));
                            renderSection('tools');
                            return;
                        }
                        console.error('Firebase read error:', err);
                        showToast('Gagal memuat data dari Firebase.', true);
                    });
                });

                auth.onAuthStateChanged(async user => {
                    adminMode = !!user;
                    document.body.classList.toggle('admin-mode-active', adminMode);
                    updateAdminButton();
                    if (typeof renderDocs === 'function') renderDocs();
                    if (typeof handlePendingAdminRoute === 'function') handlePendingAdminRoute();
                    if (user) {
                        for (const key of Object.keys(defaultData)) {
                            try {
                                const ref = db.ref('portfolioData/' + key);
                                const snap = await ref.once('value');
                                if (snap.val() === null) {
                                    const seed = (Array.isArray(defaultData[key]) && defaultData[key].length === 0)
                                        ? { _empty: true }
                                        : defaultData[key];
                                    await ref.set(seed);
                                }
                            } catch (seedErr) {
                                console.warn('Firebase seed skipped for "' + key + '":', seedErr);
                            }
                        }
                    }
                });
            } else {
                const banner = document.getElementById('modeBanner');
                if (banner) banner.classList.add('show');
                Object.keys(defaultData).forEach(key => {
                    const stored = localStorage.getItem('portfolio_' + key);
                    if (stored) {
                        try {
                            dataCache[key] = JSON.parse(stored);
                        } catch (_) {
                            localStorage.removeItem('portfolio_' + key);
                            dataCache[key] = JSON.parse(JSON.stringify(defaultData[key]));
                        }
                    } else {
                        dataCache[key] = JSON.parse(JSON.stringify(defaultData[key]));
                    }
                });
                renderAll();
                if (typeof handlePendingAdminRoute === 'function') handlePendingAdminRoute();
            }
        }

        function persistSection(key) {
            if (FIREBASE_ENABLED) {
                const valueToStore = (Array.isArray(dataCache[key]) && dataCache[key].length === 0)
                    ? { _empty: true }
                    : dataCache[key];
                db.ref('portfolioData/' + key).set(valueToStore).catch(err => {
                    console.error(err);
                    showToast('Gagal menyimpan ke Firebase: ' + err.message, true);
                });
            } else {
                localStorage.setItem('portfolio_' + key, JSON.stringify(dataCache[key]));
                renderSection(key);
            }
        }
