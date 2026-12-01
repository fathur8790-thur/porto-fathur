        // Default seed data (used as the very first write to Firebase, or
        // as the full dataset in Local Preview Mode when Firebase isn't set up)
        // ---------------------------------------------------------------
        const defaultData = {
            projects: [
                { id: 1, badge: "Final Project / Capstone", title: "Smart Solar Load Optimization System Based on ML & IoT",
                  desc: "Sistem optimasi dan pemantauan beban energi surya berbasis IoT dan Machine Learning menggunakan ESP32 dan Firebase Realtime Database.",
                  tech: ["ESP32", "Machine Learning", "Firebase RTDB", "C / C++", "Web Dashboard"], demo: "", github: "" },
                { id: 2, badge: "R&D Agro Project", title: "Smart Agro IoT Monitoring System (Melon & Sawi)",
                  desc: "Perakitan, integrasi multi-sensor dan monitoring telemetri pertumbuhan tanaman melon dan sawi secara real-time di Yayasan LEBIH.",
                  tech: ["IoT Hardware", "Sensor Interfacing", "Telemetry", "Troubleshooting"], demo: "", github: "" },
                { id: 3, badge: "Aviation Meteorology", title: "Meteorological System Maintenance & Monitoring",
                  desc: "Preventive maintenance dan monitoring instrumen observasi geofisika di BMKG Juanda (LLWAS, AWOS, Radar Cuaca, Barometer Digital).",
                  tech: ["AWOS & LLWAS", "Weather Radar", "Hardware Diagnostics"], demo: "", github: "" }
            ],
            docs: [
                { id: 1, category: "Field Testing", title: "Pengujian Sensor Cuaca BMKG",
                  img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80",
                  caption: "Kegiatan inspeksi preventif dan kalibrasi sensor barometer digital serta integrasi display cuaca di Stasiun Meteorologi Juanda." },
                { id: 2, category: "IoT R&D", title: "Perakitan Modul Smart Agriculture",
                  img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
                  caption: "Proses perakitan mikrokontroler dan sensor kelembapan tanah serta pengujian transmisi Firebase RTDB pada tanaman melon." },
                { id: 3, category: "Leadership Activity", title: "Rapat Kerja Himpunan HMCE PENS",
                  img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80",
                  caption: "Memimpin koordinasi 7 divisi pengurus HMCE dalam menyusun program kerja inovasi teknologi dan kolaborasi mahasiswa." }
            ],
            experiences: [
                { id: 1, category: "Work Experience", role: "Fullstack Engineer Intern", company: "PT Dwara Artha Digital | Sidoarjo", date: "Oct 2026 – Present",
                  bullets: [
                      "Developed website front-end interfaces using AI-assisted coding tools.",
                      "Integrated front-end components with backend systems to support website functionality.",
                      "Collaborated through GitHub repositories to support code integration and development workflows."
                  ] },
                { id: 2, category: "Work Experience", role: "Research and Development Intern", company: "Yayasan LEBIH (Lingkaran Energi Bumi Indonesia Hijau)", date: "Agu 2025 – Jun 2026",
                  bullets: ["Perakitan, instalasi, dan pemeliharaan hardware IoT untuk pemantauan melon dan sawi.", "Integrasi sensor, pengujian firmware ESP32, dan troubleshooting kestabilan real-time data."] },
                { id: 3, category: "Work Experience", role: "Technician/Support Engineer", company: "Stasiun Meteorologi Kelas I Juanda BMKG | Sidoarjo", date: "Jan – Jun 2025",
                  bullets: [
                      "Supported and maintained meteorological observation equipment, including LLWAS, AWOS, weather radar, weather display systems, and digital barometers.",
                      "Conducted daily equipment monitoring to support reliable meteorological observations and aviation safety."
                  ] },
                { id: 4, category: "Organizational", role: "Head of HMCE", company: "HMCE (Himpunan Mahasiswa Computer Engineering) - PENS", date: "2025 – 2026",
                  bullets: ["Led and coordinated cross-functional organizational programs, made strategic decisions, and maintained communication with internal and external stakeholders."] },
                { id: 5, category: "Organizational", role: "Media & Information Division", company: "Generasi Baru Indonesia (GENBI) PENS", date: "2024 – 2025",
                  bullets: ["Designed promotional materials and managed documentation for organizational events and activities."] },
                { id: 6, category: "Organizational", role: "Media and Information Staff", company: "HMCE (Himpunan Mahasiswa Computer Engineering) - PENS", date: "2023 – 2024",
                  bullets: ["Managed organizational social media and created promotional content to strengthen audience engagement and organizational visibility."] }
            ],
            skills: {
                "Embedded Systems & IoT": ["ESP32", "Arduino IDE", "Sensor Integration", "IoT & Cloud Integration", "Firebase Realtime Database", "UART"],
                "Programming Language & Tools": ["C", "C++", "Python (Basic)", "VS Code", "Git / GitHub"],
                "Languages": ["English (Intermediate)", "Indonesian (Native)"]
            },
            education: [
                { id: 1, inst: "Politeknik Elektronika Negeri Surabaya | Surabaya", degree: "Bachelor of Applied Science in Computer Engineering (S.Tr.T.Kom)", period: "2022 – 2026",
                  grade: "GPA: 3.64 / 4.00", desc: "Relevant Courseworks: Embedded Systems, Sensors and Actuators, Intelligent Systems, Robotics and Automation, Computer Networks\nAwards: Bank Indonesia Scholarship Awardee (GenBI) Politeknik Elektronika Negeri Surabaya 2024/2025" },
                { id: 2, inst: "SMK Negeri 1 Tuban", degree: "Teknik Komputer dan Jaringan (TKJ)", period: "2019 – 2022",
                  grade: "Nilai Rata-rata: 88.13", desc: "Network System & Infrastructure Administration." }
            ],
            certifications: [
                { id: 1, title: "Electrical Occupational Safety and Health (K3) Awareness Training", issuer: "BPVP Sidoarjo & Kemnaker RI | 2026" },
                { id: 2, title: "IBM Skillsbuild University Education in IT (AI Agent for Programming)", issuer: "IBM & Hactiv8 Indonesia | 2026" },
                { id: 3, title: "IBM Skillsbuild University Education in Data (AI Agent for Data Analysis)", issuer: "IBM & Hactiv8 Indonesia | 2026" },
                { id: 4, title: "Maju Bareng AI for Work & Career Readiness with Google AI Products", issuer: "Hactiv8 Indonesia | 2026" },
                { id: 5, title: "Sertifikat Kompetensi BNSP - JSQO & CRM", issuer: "Badan Nasional Sertifikasi Profesi (BNSP) | 2024" }
            ],
            profile: {
                avatarUrl: "", cvUrl: "", githubUrl: "",
                badge: { id: "Open for Job Opportunities & Collaborations", en: "Open for Job Opportunities & Collaborations" },
                greeting: { id: "Hi, Saya", en: "Hi, I'm" },
                name: "Fathurrahman Firdaus",
                subtitle: {
                    id: "Fresh Graduate Teknik Komputer dari **Politeknik Elektronika Negeri Surabaya (PENS)**. Fokus pada **Internet of Things (IoT)**, **Embedded Systems**, dan **Machine Learning**.",
                    en: "Computer Engineering Fresh Graduate from **Politeknik Elektronika Negeri Surabaya (PENS)**. Focused on **Internet of Things (IoT)**, **Embedded Systems**, and **Machine Learning**."
                },
                cardName: "Fathurrahman Firdaus",
                cardRole: { id: "Computer Engineering | IoT & Embedded Enthusiast", en: "Computer Engineering | IoT & Embedded Enthusiast" },
                stats: [
                    { value: "3.64 / 4.00", id: "IPK / GPA (PENS)", en: "GPA (PENS)" },
                    { value: "1+ Tahun", id: "R&D & Tech Experience", en: "R&D & Tech Experience" },
                    { value: "Ketua", id: "HMCE 2025-2026", en: "HMCE 2025-2026" },
                    { value: "BNSP & K3", id: "Certified Professional", en: "Certified Professional" }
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
            if (allowDataImage && /^data:image\/[a-zA-Z0-9.+-]+;base64,/i.test(trimmed)) {
                return trimmed;
            }
            if (allowDataPdf && /^data:application\/pdf(?:;[^,]*)?;base64,/i.test(trimmed)) {
                return trimmed;
            }
            if (/^(https?:\/\/|mailto:)/i.test(trimmed)) {
                return trimmed;
            }
            return '';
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
            if (FIREBASE_ENABLED) {
                firebase.initializeApp(firebaseConfig);
                db = firebase.database();
                auth = firebase.auth();
                document.getElementById('modeBanner').classList.remove('show');

                Object.keys(defaultData).forEach(key => {
                    const ref = db.ref('portfolioData/' + key);
                    ref.on('value', snapshot => {
                        const val = snapshot.val();
                        dataCache[key] = val !== null ? val : defaultData[key];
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
                    dataCache[key] = stored ? JSON.parse(stored) : defaultData[key];
                });
                renderAll();
            }
        }

        function persistSection(key) {
            if (FIREBASE_ENABLED) {
                db.ref('portfolioData/' + key).set(dataCache[key]).catch(err => {
                    console.error(err);
                    showToast('Gagal menyimpan ke Firebase: ' + err.message, true);
                });
            } else {
                localStorage.setItem('portfolio_' + key, JSON.stringify(dataCache[key]));
                renderSection(key);
            }
        }

        // ---------------------------------------------------------------
