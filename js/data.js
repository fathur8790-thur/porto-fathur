        // Default seed data (used as the very first write to Firebase, or
        // as the full dataset in Local Preview Mode when Firebase isn't set up)
        // ---------------------------------------------------------------
        const defaultData = {
            projects: [
                { id: 1,
                  badge: { en: "Final Project · IoT & ML", id: "Tugas Akhir · IoT & ML" },
                  period: "2022 – 2026",
                  title: "Smart Solar Optimization System",
                  desc: {
                      en: "Developed an IoT-based solar energy monitoring and automatic load optimization system using ESP32 and Firebase Realtime Database.\nBuilt a real-time web dashboard for monitoring six parameters: voltage, current, power, temperature, humidity, and light intensity.",
                      id: "Mengembangkan sistem pemantauan energi surya berbasis IoT dan optimasi beban otomatis menggunakan ESP32 serta Firebase Realtime Database.\nMembangun dashboard web real-time untuk memantau enam parameter: tegangan, arus, daya, suhu, kelembapan, dan intensitas cahaya."
                  },
                  tech: ["ESP32", "Firebase RTDB", "Machine Learning", "IoT", "Web Dashboard"],
                  demo: "https://collect-data-solar-panel.web.app/", github: "" },
                { id: 2,
                  badge: { en: "Personal Project · Web App", id: "Proyek Mandiri · Web App" },
                  period: "2026",
                  title: "Faaz Wisata — Tour & Travel Nusantara",
                  desc: {
                      en: "Built a modern Indonesian tour & travel web platform showcasing Open Trip, Private Trip, Corporate Trip, Study Tour, and Honeymoon packages.\nIncludes interactive destination exploration, customizable trip planning, and direct WhatsApp consultation workflow.",
                      id: "Membangun website layanan perjalanan wisata Nusantara yang menghadirkan paket Open Trip, Private Trip, Corporate Trip, Study Tour, hingga Honeymoon.\nDilengkapi eksplorasi destinasi interaktif, perencana itinerary fleksibel, serta alur konsultasi langsung via WhatsApp."
                  },
                  tech: ["Next.js", "React", "Responsive UI", "Vercel", "WhatsApp Flow"],
                  demo: "https://website-faaaz.vercel.app/", github: "" },
                { id: 3,
                  badge: { en: "Personal Project · Web Tool", id: "Proyek Mandiri · Web Tool" },
                  period: "2026",
                  title: "Kamus Web Dev — Reference & Playground",
                  desc: {
                      en: "Created an interactive web development glossary and Website Playground covering HTML, CSS, JavaScript, React, backend, security, testing, and deployment.\nFeatures a clickable webpage anatomy map, category search, learning progress tracker, and offline-ready PWA support.",
                      id: "Membuat kamus istilah web development dan Website Playground interaktif mencakup HTML, CSS, JavaScript, React, backend, keamanan, testing, hingga deployment.\nDilengkapi peta anatomi halaman web interaktif, pencarian kategori, pelacakan progres belajar, serta dukungan PWA offline."
                  },
                  tech: ["HTML5", "CSS3", "JavaScript", "Interactive Playground", "PWA", "GitHub Pages"],
                  demo: "https://fathur8790-thur.github.io/kamus-web-dev/", github: "https://github.com/fathur8790-thur/kamus-web-dev" }
            ],
            docs: [
                { id: 1,
                  category: "Field Testing",
                  title: { en: "BMKG Weather Sensor Maintenance", id: "Pengujian & Pemeliharaan Sensor Cuaca BMKG" },
                  img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80",
                  caption: {
                      en: "Preventive inspection and daily monitoring of digital barometers, AWOS, LLWAS, and weather display systems at Stasiun Meteorologi Kelas I Juanda.",
                      id: "Kegiatan inspeksi preventif dan pemantauan harian barometer digital, AWOS, LLWAS, serta sistem display cuaca di Stasiun Meteorologi Kelas I Juanda."
                  } },
                { id: 2,
                  category: "IoT R&D",
                  title: { en: "ESP32 & IoT Hardware Prototyping", id: "Perakitan Modul Hardware ESP32 & IoT" },
                  img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
                  caption: {
                      en: "Microcontroller assembly, multi-sensor integration, and real-time Firebase RTDB telemetry testing for solar energy and IoT monitoring systems.",
                      id: "Proses perakitan mikrokontroler, integrasi multi-sensor, serta pengujian transmisi telemetri Firebase RTDB real-time untuk sistem pemantauan energi surya dan IoT."
                  } },
                { id: 3,
                  category: "Leadership Activity",
                  title: { en: "HMCE PENS Organizational Coordination", id: "Koordinasi & Rapat Kerja HMCE PENS" },
                  img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80",
                  caption: {
                      en: "Leading cross-functional divisions of HMCE PENS in aligning annual technology programs, strategic decisions, and stakeholder collaboration.",
                      id: "Memimpin koordinasi lintas divisi pengurus HMCE PENS dalam menyusun program kerja teknologi tahunan, keputusan strategis, dan kolaborasi pemangku kepentingan."
                  } }
            ],
            experiences: [
                { id: 1, category: "Work Experience", role: "Fullstack Engineer Intern", company: "PT Dwara Artha Digital | Sidoarjo", date: "Oct 2026 – Present",
                  bullets: {
                      en: [
                          "Developed website front-end interfaces using AI-assisted coding tools.",
                          "Integrated front-end components with backend systems to support website functionality.",
                          "Collaborated through GitHub repositories to support code integration and development workflows."
                      ],
                      id: [
                          "Mengembangkan antarmuka front-end website menggunakan AI-assisted coding tools.",
                          "Mengintegrasikan komponen front-end dengan sistem backend untuk mendukung fungsionalitas website.",
                          "Berkolaborasi melalui repositori GitHub untuk mendukung integrasi kode dan alur kerja pengembangan."
                      ]
                  } },
                { id: 2, category: "Work Experience", role: "Technician / Support Engineer", company: "Stasiun Meteorologi Kelas I Juanda BMKG | Sidoarjo", date: "Jan – Jun 2025",
                  bullets: {
                      en: [
                          "Supported and maintained meteorological observation equipment, including LLWAS, AWOS, weather radar, weather display systems, and digital barometers.",
                          "Conducted daily equipment monitoring to support reliable meteorological observations and aviation safety."
                      ],
                      id: [
                          "Mendukung dan memelihara peralatan observasi meteorologi, meliputi LLWAS, AWOS, radar cuaca, sistem display cuaca, dan barometer digital.",
                          "Melakukan pemantauan peralatan harian untuk mendukung keandalan observasi meteorologi dan keselamatan penerbangan."
                      ]
                  } },
                { id: 3, category: "Organizational", role: "Head of HMCE", company: "HMCE (Himpunan Mahasiswa Computer Engineering) - PENS", date: "2025 – 2026",
                  bullets: {
                      en: ["Led and coordinated cross-functional organizational programs, made strategic decisions, and maintained communication with internal and external stakeholders."],
                      id: ["Memimpin dan mengoordinasikan program kerja lintas divisi, mengambil keputusan strategis, serta menjaga komunikasi dengan pemangku kepentingan internal maupun eksternal."]
                  } },
                { id: 4, category: "Organizational", role: "Media & Information Division", company: "Generasi Baru Indonesia (GENBI) PENS", date: "2024 – 2025",
                  bullets: {
                      en: ["Designed promotional materials and managed documentation for organizational events and activities."],
                      id: ["Merancang materi promosi dan mengelola dokumentasi untuk berbagai acara serta kegiatan organisasi."]
                  } },
                { id: 5, category: "Organizational", role: "Media and Information Staff", company: "HMCE (Himpunan Mahasiswa Computer Engineering) - PENS", date: "2023 – 2024",
                  bullets: {
                      en: ["Managed organizational social media and created promotional content to strengthen audience engagement and organizational visibility."],
                      id: ["Mengelola media sosial organisasi dan membuat konten promosi untuk meningkatkan keterlibatan audiens serta visibilitas organisasi."]
                  } }
            ],
            skills: {
                "Embedded Systems & IoT": ["ESP32", "Arduino IDE", "Sensor Integration", "IoT & Cloud Integration", "Firebase Realtime Database", "UART", "Meteorological Equipment Maintenance"],
                "Programming Language & Tools": ["C", "C++", "Python (Basic)", "Frontend Web Development", "Git / GitHub", "VS Code", "AI-Assisted Coding Tools"],
                "Leadership & Soft Skills": ["Strategic Leadership", "Cross-Functional Coordination", "Stakeholder Communication", "Media & Content Management"],
                "Languages": ["English (Intermediate)", "Indonesian (Native)"]
            },
            education: [
                { id: 1,
                  inst: "Politeknik Elektronika Negeri Surabaya | Surabaya",
                  degree: {
                      en: "Bachelor of Applied Science in Computer Engineering (S.Tr.T.Kom)",
                      id: "Sarjana Terapan Teknik Komputer (S.Tr.T.Kom)"
                  },
                  period: "2022 – 2026",
                  grade: { en: "GPA: 3.64 / 4.00", id: "IPK: 3.64 / 4.00" },
                  desc: {
                      en: "Relevant Courseworks: Embedded Systems, Sensors and Actuators, Intelligent Systems, Robotics and Automation, Computer Networks\nAwards: Bank Indonesia Scholarship Awardee (GenBI) Politeknik Elektronika Negeri Surabaya 2024/2025",
                      id: "Relevant Courseworks: Embedded Systems, Sensors and Actuators, Intelligent Systems, Robotics and Automation, Computer Networks\nAwards: Penerima Beasiswa Bank Indonesia (GenBI) Politeknik Elektronika Negeri Surabaya 2024/2025"
                  } }
            ],
            certifications: [
                { id: 1, title: "Electrical Occupational Safety and Health (K3) Awareness Training", issuer: "BPVP Sidoarjo & Kemnaker RI | 2026" },
                { id: 2, title: "IBM SkillsBuild University Education in IT (AI Agent for Programming)", issuer: "IBM & Hacktiv8 Indonesia | 2026" },
                { id: 3, title: "IBM SkillsBuild University Education in Data (AI Agent for Data Analysis)", issuer: "IBM & Hacktiv8 Indonesia | 2026" },
                { id: 4, title: "Maju Bareng AI for Work & Career Readiness with Google AI Products", issuer: "Hacktiv8 Indonesia | 2026" }
            ],
            profile: {
                avatarUrl: "",
                cvUrl: "CV_Fathurrahman_Firdaus_Eng_2026.pdf",
                cvFileName: "CV_Fathurrahman_Firdaus_Eng_2026.pdf",
                githubUrl: "",
                location: { en: "Surabaya, East Java, Indonesia", id: "Surabaya, Jawa Timur, Indonesia" },
                badge: { id: "Open for Job Opportunities & Collaborations", en: "Open for Job Opportunities & Collaborations" },
                greeting: { id: "Hi, Saya", en: "Hi, I'm" },
                name: "Fathurrahman Firdaus",
                subtitle: {
                    en: "Computer Engineering graduate (**GPA: 3.64 / 4.00**) from **Politeknik Elektronika Negeri Surabaya (PENS)** with hands-on experience in **Embedded Systems**, **IoT development**, **front-end web development**, and **technical equipment maintenance**. Skilled in **ESP32**, **Firebase Realtime Database**, sensor integration, and **C/C++** programming, with project experience in solar energy monitoring and load optimization. Passionate about learning new technologies and developing practical, reliable solutions to technical challenges.",
                    id: "Lulusan Teknik Komputer (**IPK: 3.64 / 4.00**) dari **Politeknik Elektronika Negeri Surabaya (PENS)** dengan pengalaman langsung di bidang **Embedded Systems**, **pengembangan IoT**, **pengembangan front-end web**, dan **pemeliharaan peralatan teknis**. Terampil dalam **ESP32**, **Firebase Realtime Database**, integrasi sensor, serta pemrograman **C/C++**, dengan pengalaman proyek pemantauan energi surya dan optimasi beban. Antusias mempelajari teknologi baru serta mengembangkan solusi teknis yang praktis dan andal."
                },
                cardName: "Fathurrahman Firdaus",
                cardRole: {
                    en: "Computer Engineering Graduate | IoT, Embedded & Web Developer",
                    id: "Lulusan Teknik Komputer | Pengembang IoT, Embedded & Web"
                },
                stats: [
                    { value: "3.64 / 4.00", id: "S.Tr.T.Kom — PENS (IPK)", en: "S.Tr.T.Kom — PENS (GPA)" },
                    { value: "IoT & Web", id: "Embedded, IoT & Web Dev", en: "Embedded, IoT & Web Dev" },
                    { value: "2 Roles", id: "Fullstack Intern & BMKG", en: "Fullstack Intern & BMKG" },
                    { value: "GenBI", id: "Awardee BI 2024/2025", en: "BI Scholar 2024/2025" }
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
            const el = document.createElement('div');
            el.className = 'toast' + (isError ? ' error' : '');
            el.textContent = message;
            stack.appendChild(el);
            setTimeout(() => el.remove(), 3500);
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
                document.getElementById('modeBanner').classList.remove('show');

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
                        console.error('Firebase read error:', err);
                        showToast('Gagal memuat data dari Firebase.', true);
                    });
                });

                auth.onAuthStateChanged(async user => {
                    adminMode = !!user;
                    document.body.classList.toggle('admin-mode-active', adminMode);
                    updateAdminButton();
                    if (user) {
                        // Seed only while authenticated; public visitors never need write access.
                        for (const key of Object.keys(defaultData)) {
                            const ref = db.ref('portfolioData/' + key);
                            const snap = await ref.once('value');
                            if (snap.val() === null) await ref.set(defaultData[key]);
                        }
                    }
                });
            } else {
                document.getElementById('modeBanner').classList.add('show');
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

        // ---------------------------------------------------------------
