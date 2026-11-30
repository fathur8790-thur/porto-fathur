        // Auth / admin mode
        // ---------------------------------------------------------------
        function updateAdminButton() {
            const text = document.getElementById('adminToggleText');
            const icon = document.getElementById('adminBtnIcon');
            const btn = document.getElementById('adminToggleBtn');
            if (adminMode) {
                text.textContent = FIREBASE_ENABLED ? 'Logout Admin' : 'Mode Edit: ON';
                icon.className = 'fa-solid fa-unlock';
                btn.classList.add('is-active');
            } else {
                text.textContent = FIREBASE_ENABLED ? 'Login Admin' : 'Mode Edit: OFF';
                icon.className = 'fa-solid fa-lock';
                btn.classList.remove('is-active');
            }
        }

        function handleAdminButtonClick() {
            if (!FIREBASE_ENABLED) {
                // Local preview mode: no real auth backend exists, so this is
                // clearly just a local UI toggle, not a public admin gate.
                adminMode = !adminMode;
                document.body.classList.toggle('admin-mode-active', adminMode);
                updateAdminButton();
                return;
            }
            if (adminMode) {
                auth.signOut();
                showToast('Berhasil logout.');
            } else {
                openModal('modal-login');
            }
        }

        function handleLogin(e) {
            e.preventDefault();
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            const errorEl = document.getElementById('login-error');
            errorEl.classList.remove('show');
            auth.signInWithEmailAndPassword(email, password)
                .then(() => {
                    closeModal('modal-login');
                    e.target.reset();
                    showToast('Login berhasil. Mode edit aktif.');
                })
                .catch(err => {
                    errorEl.textContent = 'Login gagal: email atau password salah.';
                    errorEl.classList.add('show');
                });
        }

        // ---------------------------------------------------------------
        // Modal helpers
        // ---------------------------------------------------------------
        function openModal(id) { document.getElementById(id).classList.add('active'); }
        function closeModal(id) { document.getElementById(id).classList.remove('active'); }

        function openAddModal(type) {
            const titleMap = { project: 'project-modal-title', doc: 'doc-modal-title', exp: 'exp-modal-title', edu: 'edu-modal-title', cert: 'cert-modal-title' };
            const labelMap = { project: 'Tambah Proyek', doc: 'Tambah Dokumentasi', exp: 'Tambah Pengalaman', edu: 'Tambah Riwayat Pendidikan', cert: 'Tambah Sertifikasi / Pelatihan' };
            const idMap = { project: 'p-id', doc: 'd-id', exp: 'e-id', edu: 'edu-id', cert: 'c-id' };

            const modal = document.getElementById('modal-' + type);
            if (modal) {
                const form = modal.querySelector('form');
                if (form) form.reset();
            }
            if (idMap[type]) document.getElementById(idMap[type]).value = '';
            if (titleMap[type]) document.getElementById(titleMap[type]).textContent = labelMap[type];
            if (type === 'doc') {
                const imgUrlInput = document.getElementById('d-img-url');
                if (imgUrlInput) {
                    imgUrlInput.dataset.existingDataUrl = '';
                    imgUrlInput.placeholder = 'https://images.unsplash.com/... atau kosongkan jika upload';
                }
            }
            openModal('modal-' + type);
        }

        function openEditModal(type, id) {
            const list = dataCache[type === 'exp' ? 'experiences' : type === 'edu' ? 'education' : type === 'cert' ? 'certifications' : type === 'doc' ? 'docs' : 'projects'] || [];
            const item = list.find(i => i.id === Number(id));
            if (!item) return;

            if (type === 'project') {
                document.getElementById('project-modal-title').textContent = 'Edit Proyek';
                document.getElementById('p-id').value = item.id;
                document.getElementById('p-badge').value = item.badge || '';
                document.getElementById('p-title').value = item.title || '';
                document.getElementById('p-desc').value = item.desc || '';
                document.getElementById('p-tech').value = Array.isArray(item.tech) ? item.tech.join(', ') : '';
                document.getElementById('p-demo').value = item.demo || '';
                document.getElementById('p-github').value = item.github || '';
            } else if (type === 'doc') {
                document.getElementById('doc-modal-title').textContent = 'Edit Dokumentasi';
                document.getElementById('d-id').value = item.id;
                document.getElementById('d-category').value = item.category || '';
                document.getElementById('d-title').value = item.title || '';
                const imgUrlInput = document.getElementById('d-img-url');
                const imgFileInput = document.getElementById('d-img-file');
                if (imgFileInput) imgFileInput.value = '';
                if (item.img && String(item.img).startsWith('data:')) {
                    imgUrlInput.value = '';
                    imgUrlInput.dataset.existingDataUrl = item.img;
                    imgUrlInput.placeholder = 'Foto upload tersimpan (isi URL atau pilih file baru untuk mengganti)';
                } else {
                    imgUrlInput.value = item.img || '';
                    imgUrlInput.dataset.existingDataUrl = '';
                    imgUrlInput.placeholder = 'https://images.unsplash.com/... atau kosongkan jika upload';
                }
                document.getElementById('d-caption').value = item.caption || '';
            } else if (type === 'exp') {
                document.getElementById('exp-modal-title').textContent = 'Edit Pengalaman';
                document.getElementById('e-id').value = item.id;
                document.getElementById('e-role').value = item.role || '';
                document.getElementById('e-company').value = item.company || '';
                document.getElementById('e-date').value = item.date || '';
                document.getElementById('e-desc').value = Array.isArray(item.bullets) ? item.bullets.join('\n') : '';
            } else if (type === 'edu') {
                document.getElementById('edu-modal-title').textContent = 'Edit Riwayat Pendidikan';
                document.getElementById('edu-id').value = item.id;
                document.getElementById('edu-inst').value = item.inst || '';
                document.getElementById('edu-degree').value = item.degree || '';
                document.getElementById('edu-period').value = item.period || '';
                document.getElementById('edu-grade').value = item.grade || '';
                document.getElementById('edu-desc').value = item.desc || '';
            } else if (type === 'cert') {
                document.getElementById('cert-modal-title').textContent = 'Edit Sertifikasi';
                document.getElementById('c-id').value = item.id;
                document.getElementById('c-title').value = item.title || '';
                document.getElementById('c-issuer').value = item.issuer || '';
            }
            openModal('modal-' + type);
        }

        function deleteItem(storageKey, id) {
            if (!confirm('Yakin ingin menghapus item ini?')) return;
            dataCache[storageKey] = (dataCache[storageKey] || []).filter(i => i.id !== Number(id));
            persistSection(storageKey);
            showToast('Item dihapus.');
        }

        function deleteSkill(category, skillName) {
            if (!confirm('Yakin ingin menghapus skill ini?')) return;
            if (dataCache.skills && dataCache.skills[category]) {
                dataCache.skills[category] = dataCache.skills[category].filter(s => s !== skillName);
                persistSection('skills');
                showToast('Skill dihapus.');
            }
        }


// ---------------------------------------------------------------
// Save handlers (add + edit, one function per section)
// ---------------------------------------------------------------
function handleSaveProject(e) {
    e.preventDefault();
    const idVal = document.getElementById('p-id').value;
    const payload = {
        id: idVal ? Number(idVal) : Date.now(),
        badge: document.getElementById('p-badge').value.trim(),
        title: document.getElementById('p-title').value.trim(),
        desc: document.getElementById('p-desc').value.trim(),
        tech: document.getElementById('p-tech').value.split(',').map(t => t.trim()).filter(Boolean),
        demo: document.getElementById('p-demo').value.trim(),
        github: document.getElementById('p-github').value.trim()
    };
    if (idVal) {
        const idx = dataCache.projects.findIndex(i => i.id === Number(idVal));
        if (idx >= 0) dataCache.projects[idx] = payload;
    } else {
        dataCache.projects.unshift(payload);
    }
    persistSection('projects');
    closeModal('modal-project');
    e.target.reset();
    document.getElementById('p-id').value = '';
    showToast('Proyek disimpan.');
}

function handleSaveDoc(e) {
    e.preventDefault();
    const idVal = document.getElementById('d-id').value;
    const fileInput = document.getElementById('d-img-file');
    const urlInputEl = document.getElementById('d-img-url');
    const urlInput = urlInputEl.value.trim();
    const fallbackImg = urlInputEl.dataset.existingDataUrl || '';
    const finalize = (imageUrl) => {
        const payload = {
            id: idVal ? Number(idVal) : Date.now(),
            category: document.getElementById('d-category').value.trim(),
            title: document.getElementById('d-title').value.trim(),
            img: imageUrl || 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
            caption: document.getElementById('d-caption').value.trim()
        };
        if (idVal) {
            const idx = dataCache.docs.findIndex(i => i.id === Number(idVal));
            if (idx >= 0) dataCache.docs[idx] = payload;
        } else {
            dataCache.docs.unshift(payload);
        }
        persistSection('docs');
        closeModal('modal-doc');
        e.target.reset();
        document.getElementById('d-id').value = '';
        urlInputEl.dataset.existingDataUrl = '';
        showToast('Dokumentasi disimpan.');
    };
    if (fileInput.files && fileInput.files[0]) {
        const reader = new FileReader();
        reader.onload = evt => finalize(evt.target.result);
        reader.readAsDataURL(fileInput.files[0]);
    } else {
        finalize(urlInput || fallbackImg);
    }
}

function handleSaveExp(e) {
    e.preventDefault();
    const idVal = document.getElementById('e-id').value;
    const payload = {
        id: idVal ? Number(idVal) : Date.now(),
        role: document.getElementById('e-role').value.trim(),
        company: document.getElementById('e-company').value.trim(),
        date: document.getElementById('e-date').value.trim(),
        bullets: document.getElementById('e-desc').value.split('\n').map(b => b.trim()).filter(Boolean)
    };
    if (idVal) {
        const idx = dataCache.experiences.findIndex(i => i.id === Number(idVal));
        if (idx >= 0) dataCache.experiences[idx] = payload;
    } else {
        dataCache.experiences.unshift(payload);
    }
    persistSection('experiences');
    closeModal('modal-exp');
    e.target.reset();
    document.getElementById('e-id').value = '';
    showToast('Pengalaman disimpan.');
}

function handleSaveSkill(e) {
    e.preventDefault();
    const cat = document.getElementById('s-category').value;
    const name = document.getElementById('s-name').value.trim();
    if (!name) return;
    if (!dataCache.skills[cat]) dataCache.skills[cat] = [];
    if (!dataCache.skills[cat].includes(name)) {
        dataCache.skills[cat].push(name);
        persistSection('skills');
        showToast('Skill ditambahkan.');
    }
    closeModal('modal-skill');
    e.target.reset();
}

function handleSaveEdu(e) {
    e.preventDefault();
    const idVal = document.getElementById('edu-id').value;
    const payload = {
        id: idVal ? Number(idVal) : Date.now(),
        inst: document.getElementById('edu-inst').value.trim(),
        degree: document.getElementById('edu-degree').value.trim(),
        period: document.getElementById('edu-period').value.trim(),
        grade: document.getElementById('edu-grade').value.trim(),
        desc: document.getElementById('edu-desc').value.trim()
    };
    if (idVal) {
        const idx = dataCache.education.findIndex(i => i.id === Number(idVal));
        if (idx >= 0) dataCache.education[idx] = payload;
    } else {
        dataCache.education.push(payload);
    }
    persistSection('education');
    closeModal('modal-edu');
    e.target.reset();
    document.getElementById('edu-id').value = '';
    showToast('Riwayat pendidikan disimpan.');
}

function handleSaveCert(e) {
    e.preventDefault();
    const idVal = document.getElementById('c-id').value;
    const payload = {
        id: idVal ? Number(idVal) : Date.now(),
        title: document.getElementById('c-title').value.trim(),
        issuer: document.getElementById('c-issuer').value.trim()
    };
    if (idVal) {
        const idx = dataCache.certifications.findIndex(i => i.id === Number(idVal));
        if (idx >= 0) dataCache.certifications[idx] = payload;
    } else {
        dataCache.certifications.push(payload);
    }
    persistSection('certifications');
    closeModal('modal-cert');
    e.target.reset();
    document.getElementById('c-id').value = '';
    showToast('Sertifikasi disimpan.');
}

// ---------------------------------------------------------------
// Smart CV Auto-Fill (PDF.js + Gemini API Structured Output)
// ---------------------------------------------------------------
if (window.pdfjsLib) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
}

const GEMINI_KEY_STORAGE = 'portfolio_gemini_api_key';
let selectedCVFile = null;
let selectedCVDataUrl = '';
let selectedCVText = '';
let selectedCVPages = 0;
let extractedCVResult = null;

const CV_EXTRACTION_SCHEMA = {
    type: 'object',
    properties: {
        profile: {
            type: 'object',
            properties: {
                name: { type: 'string', description: 'Full name of the candidate.' },
                githubUrl: { type: 'string', description: 'Full https://github.com/... URL if present in CV, otherwise empty string.' },
                cardRole: {
                    type: 'object',
                    properties: {
                        id: { type: 'string', description: 'Short headline/role in Indonesian (e.g. Computer Engineering | IoT & Embedded Enthusiast).' },
                        en: { type: 'string', description: 'Short headline/role in English.' }
                    },
                    required: ['id', 'en']
                },
                subtitle: {
                    type: 'object',
                    properties: {
                        id: { type: 'string', description: '2-3 sentence professional summary in Indonesian. Wrap 3-4 key terms/institution in **bold**.' },
                        en: { type: 'string', description: '2-3 sentence professional summary in English. Wrap 3-4 key terms/institution in **bold**.' }
                    },
                    required: ['id', 'en']
                },
                stats: {
                    type: 'array',
                    description: 'Exactly 4 quick highlight stats from the CV (e.g. GPA, Experience duration, Key leadership role, Certifications).',
                    items: {
                        type: 'object',
                        properties: {
                            value: { type: 'string', description: 'Short metric/value, e.g. 3.64 / 4.00 or 1+ Tahun.' },
                            id: { type: 'string', description: 'Short label in Indonesian, e.g. IPK / GPA (PENS).' },
                            en: { type: 'string', description: 'Short label in English, e.g. GPA (PENS).' }
                        },
                        required: ['value', 'id', 'en']
                    }
                }
            },
            required: ['name', 'githubUrl', 'cardRole', 'subtitle', 'stats']
        },
        projects: {
            type: 'array',
            description: 'Academic, capstone, R&D, or technical projects mentioned in the CV.',
            items: {
                type: 'object',
                properties: {
                    badge: { type: 'string', description: 'Category tag, e.g. Final Project / Capstone, R&D Project, IoT System.' },
                    title: { type: 'string', description: 'Project title.' },
                    desc: { type: 'string', description: 'Concise 1-2 sentence description of the project and candidate contribution.' },
                    tech: { type: 'array', items: { type: 'string' }, description: 'List of technologies/tools used.' },
                    demo: { type: 'string', description: 'Demo URL if present, else empty string.' },
                    github: { type: 'string', description: 'GitHub repository URL if present, else empty string.' }
                },
                required: ['badge', 'title', 'desc', 'tech', 'demo', 'github']
            }
        },
        experiences: {
            type: 'array',
            description: 'Work, internship, research, and organizational leadership experiences in reverse chronological order.',
            items: {
                type: 'object',
                properties: {
                    role: { type: 'string', description: 'Job title or organizational position.' },
                    company: { type: 'string', description: 'Company, institution, or organization name.' },
                    date: { type: 'string', description: 'Date period, e.g. Agu 2025 – Jun 2026.' },
                    bullets: { type: 'array', items: { type: 'string' }, description: '2-4 key achievement or responsibility bullet points.' }
                },
                required: ['role', 'company', 'date', 'bullets']
            }
        },
        skills: {
            type: 'object',
            description: 'Technical and soft skills categorized into the 4 portfolio groups.',
            properties: {
                'Hardware & Embedded': { type: 'array', items: { type: 'string' } },
                'IoT, Cloud & Data': { type: 'array', items: { type: 'string' } },
                'Programming & Tools': { type: 'array', items: { type: 'string' } },
                'Leadership & Soft Skills': { type: 'array', items: { type: 'string' } }
            },
            required: ['Hardware & Embedded', 'IoT, Cloud & Data', 'Programming & Tools', 'Leadership & Soft Skills']
        },
        education: {
            type: 'array',
            description: 'Academic background and education entries.',
            items: {
                type: 'object',
                properties: {
                    inst: { type: 'string', description: 'Institution/University/School name.' },
                    degree: { type: 'string', description: 'Degree or major.' },
                    period: { type: 'string', description: 'Study period, e.g. 2022 – 2026.' },
                    grade: { type: 'string', description: 'GPA or average grade, e.g. IPK: 3.64 / 4.00.' },
                    desc: { type: 'string', description: 'Focus areas, thesis, or coursework summary.' }
                },
                required: ['inst', 'degree', 'period', 'grade', 'desc']
            }
        },
        certifications: {
            type: 'array',
            description: 'Certifications, licenses, trainings, or awards.',
            items: {
                type: 'object',
                properties: {
                    title: { type: 'string', description: 'Name of certificate or training.' },
                    issuer: { type: 'string', description: 'Issuing organization and year, e.g. BNSP | 2024.' }
                },
                required: ['title', 'issuer']
            }
        }
    },
    required: ['profile', 'projects', 'experiences', 'skills', 'education', 'certifications']
};

function openCVAutoFillModal() {
    const keyInput = document.getElementById('cv-gemini-key');
    if (keyInput) {
        keyInput.value = localStorage.getItem(GEMINI_KEY_STORAGE) || '';
    }
    const statusBox = document.getElementById('cvStatusBox');
    if (statusBox) statusBox.style.display = 'none';
    const previewPanel = document.getElementById('cvPreviewPanel');
    if (previewPanel) previewPanel.style.display = 'none';
    openModal('modal-cv-autofill');
}

function toggleGeminiKeyVisibility() {
    const input = document.getElementById('cv-gemini-key');
    const icon = document.getElementById('cvKeyEyeIcon');
    if (!input) return;
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';
    if (icon) icon.className = isPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
}

function setCVStatus(message, isError = false, showSpinner = true) {
    const box = document.getElementById('cvStatusBox');
    const spinner = document.getElementById('cvSpinner');
    const text = document.getElementById('cvStatusText');
    if (!box || !text) return;
    box.style.display = 'flex';
    box.classList.toggle('error', isError);
    if (spinner) spinner.style.display = showSpinner ? 'block' : 'none';
    text.textContent = message;
}

async function extractTextFromPdfBuffer(arrayBuffer) {
    if (!window.pdfjsLib) return { text: '', numPages: 0 };
    const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const pageTexts = [];
    for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        const strings = content.items.map(item => item.str);
        pageTexts.push(`--- Page ${i} ---\n` + strings.join(' '));
    }
    return { text: pageTexts.join('\n\n'), numPages: pdf.numPages };
}

async function processSelectedCVFile(file) {
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
        showToast('Harap pilih file dengan format PDF (.pdf).', true);
        return;
    }
    selectedCVFile = file;
    const dropzone = document.getElementById('cvDropzone');
    const label = document.getElementById('cvFileLabel');
    const meta = document.getElementById('cvFileMeta');
    const sizeKB = (file.size / 1024).toFixed(1);

    if (dropzone) dropzone.classList.add('has-file');
    if (label) label.innerHTML = `<strong style="color:var(--accent-emerald);">${esc(file.name)}</strong>`;
    if (meta) meta.textContent = `Ukuran: ${sizeKB} KB · Membaca halaman PDF...`;

    try {
        selectedCVDataUrl = await readFileAsDataUrlPromise(file);
        const arrayBuffer = await file.arrayBuffer();
        const extracted = await extractTextFromPdfBuffer(arrayBuffer);
        selectedCVText = extracted.text;
        selectedCVPages = extracted.numPages;
        if (meta) {
            meta.textContent = `Ukuran: ${sizeKB} KB · ${selectedCVPages} halaman terdeteksi · Siap dianalisis AI`;
        }
    } catch (err) {
        console.warn('PDF.js extraction warning:', err);
        selectedCVText = '';
        selectedCVPages = 0;
        if (meta) meta.textContent = `Ukuran: ${sizeKB} KB · Siap dianalisis dengan Vision PDF Gemini`;
    }
}

function handleCVFileSelect(e) {
    const file = e.target.files && e.target.files[0];
    if (file) processSelectedCVFile(file);
}

// Setup drag-and-drop on CV dropzone
document.addEventListener('DOMContentLoaded', () => {
    const dropzone = document.getElementById('cvDropzone');
    if (!dropzone) return;
    ['dragenter', 'dragover'].forEach(evtName => {
        dropzone.addEventListener(evtName, e => {
            e.preventDefault();
            e.stopPropagation();
            dropzone.classList.add('dragover');
        });
    });
    ['dragleave', 'drop'].forEach(evtName => {
        dropzone.addEventListener(evtName, e => {
            e.preventDefault();
            e.stopPropagation();
            dropzone.classList.remove('dragover');
        });
    });
    dropzone.addEventListener('drop', e => {
        const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (file) processSelectedCVFile(file);
    });
});

function parseInteractionOutputJson(respData) {
    let rawText = '';
    if (typeof respData.output_text === 'string' && respData.output_text.trim()) {
        rawText = respData.output_text.trim();
    } else if (Array.isArray(respData.steps)) {
        const parts = [];
        for (const step of respData.steps) {
            if (step.type === 'model_output' && Array.isArray(step.content)) {
                for (const c of step.content) {
                    if (c.type === 'text' && c.text) parts.push(c.text);
                }
            }
        }
        rawText = parts.join('').trim();
    }
    if (!rawText) {
        throw new Error('Respons Gemini API kosong atau tidak memiliki output teks.');
    }
    const cleaned = rawText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
    return JSON.parse(cleaned);
}

async function handleAnalyzeCV() {
    const keyInput = document.getElementById('cv-gemini-key');
    const apiKey = keyInput ? keyInput.value.trim() : '';
    if (!apiKey) {
        setCVStatus('Masukkan Gemini API Key terlebih dahulu.', true, false);
        showToast('Gemini API Key wajib diisi.', true);
        return;
    }
    if (!selectedCVFile || !selectedCVDataUrl) {
        setCVStatus('Pilih atau tarik file PDF CV Anda terlebih dahulu.', true, false);
        showToast('Pilih file PDF CV terlebih dahulu.', true);
        return;
    }

    localStorage.setItem(GEMINI_KEY_STORAGE, apiKey);
    const analyzeBtn = document.getElementById('cvAnalyzeBtn');
    const previewPanel = document.getElementById('cvPreviewPanel');
    if (analyzeBtn) analyzeBtn.disabled = true;
    if (previewPanel) previewPanel.style.display = 'none';

    setCVStatus('Menganalisis dokumen CV (ID/EN) dengan Gemini 4 Hydrogen...', false, true);

    try {
        const base64Pdf = selectedCVDataUrl.split(',')[1] || '';
        const promptText = [
            'You are an expert bilingual (Indonesian & English) technical portfolio data extractor.',
            'Analyze the attached CV / Resume PDF (which may be written in Indonesian, English, or a mix of both).',
            'Extract all relevant information into the required JSON schema for this portfolio website:',
            '1. For profile.subtitle and profile.cardRole and profile.stats, always provide BOTH Indonesian (id) and English (en) versions regardless of the CV source language.',
            '2. For experiences, projects, education, and certifications, preserve the primary language used in the CV (or Indonesian if the CV is in Indonesian / English if in English) accurately and concisely.',
            '3. Categorize all discovered skills into the 4 skill groups: "Hardware & Embedded", "IoT, Cloud & Data", "Programming & Tools", and "Leadership & Soft Skills".',
            selectedCVText ? `\nExtracted text layer from PDF.js for reference:\n${selectedCVText.slice(0, 25000)}` : ''
        ].join('\n');

        const response = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': apiKey,
                'Api-Revision': '2026-05-20'
            },
            body: JSON.stringify({
                model: 'gemini-4-hydrogen',
                input: [
                    {
                        type: 'document',
                        data: base64Pdf,
                        mime_type: 'application/pdf'
                    },
                    {
                        type: 'text',
                        text: promptText
                    }
                ],
                response_format: {
                    type: 'text',
                    mime_type: 'application/json',
                    schema: CV_EXTRACTION_SCHEMA
                }
            })
        });

        if (!response.ok) {
            const errJson = await response.json().catch(() => ({}));
            const errMsg = (errJson.error && errJson.error.message) || `HTTP ${response.status}`;
            throw new Error(errMsg);
        }

        const respData = await response.json();
        extractedCVResult = parseInteractionOutputJson(respData);
        setCVStatus('Ekstraksi CV selesai! Periksa pratinjau di bawah sebelum menerapkan.', false, false);
        renderCVPreview(extractedCVResult);
    } catch (err) {
        console.error('CV Auto-Fill error:', err);
        setCVStatus('Gagal menganalisis CV: ' + err.message, true, false);
        showToast('Gagal menganalisis CV dengan Gemini API.', true);
    } finally {
        if (analyzeBtn) analyzeBtn.disabled = false;
    }
}

function renderCVPreview(data) {
    const panel = document.getElementById('cvPreviewPanel');
    const container = document.getElementById('cvPreviewSections');
    if (!panel || !container || !data) return;

    const p = data.profile || {};
    const projects = Array.isArray(data.projects) ? data.projects : [];
    const experiences = Array.isArray(data.experiences) ? data.experiences : [];
    const education = Array.isArray(data.education) ? data.education : [];
    const certifications = Array.isArray(data.certifications) ? data.certifications : [];
    const skills = data.skills || {};
    const totalSkills = Object.values(skills).reduce((acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0), 0);
    const updateCvBtnChecked = document.getElementById('cv-update-download-btn')?.checked;

    const cards = [
        {
            id: 'chk-cv-profile',
            title: 'Profil & Beranda (ID + EN)',
            badge: p.name ? 'Terdeteksi' : 'Kosong',
            checked: Boolean(p.name),
            summary: p.name
                ? `<strong>${esc(p.name)}</strong> — ${esc((p.cardRole && p.cardRole.id) || '')}<br>${esc(((p.subtitle && p.subtitle.id) || '').slice(0, 140))}...`
                : 'Tidak ada data profil yang terdeteksi.'
        },
        {
            id: 'chk-cv-experiences',
            title: 'Pengalaman Profesional & Organisasi',
            badge: `${experiences.length} item`,
            checked: experiences.length > 0,
            summary: experiences.length
                ? experiences.slice(0, 3).map(e => `• <strong>${esc(e.role)}</strong> di ${esc(e.company)} (${esc(e.date)})`).join('<br>')
                : 'Tidak ada pengalaman yang ditemukan di CV.'
        },
        {
            id: 'chk-cv-projects',
            title: 'Proyek Unggulan',
            badge: `${projects.length} item`,
            checked: projects.length > 0,
            summary: projects.length
                ? projects.slice(0, 3).map(pr => `• <strong>${esc(pr.title)}</strong> [${esc((pr.tech || []).slice(0, 4).join(', '))}]`).join('<br>')
                : 'Tidak ada proyek spesifik yang ditemukan (biarkan tidak dicentang agar proyek lama tetap aman).'
        },
        {
            id: 'chk-cv-skills',
            title: 'Keahlian & Kemampuan (4 Kategori)',
            badge: `${totalSkills} skill`,
            checked: totalSkills > 0,
            summary: totalSkills
                ? Object.keys(skills).map(cat => `<strong>${esc(cat)}:</strong> ${esc((skills[cat] || []).slice(0, 5).join(', '))}`).join('<br>')
                : 'Tidak ada daftar skill yang terdeteksi.'
        },
        {
            id: 'chk-cv-education',
            title: 'Riwayat Pendidikan',
            badge: `${education.length} item`,
            checked: education.length > 0,
            summary: education.length
                ? education.map(ed => `• <strong>${esc(ed.inst)}</strong> — ${esc(ed.degree)} (${esc(ed.grade)})`).join('<br>')
                : 'Tidak ada riwayat pendidikan yang terdeteksi.'
        },
        {
            id: 'chk-cv-certifications',
            title: 'Sertifikasi & Pelatihan',
            badge: `${certifications.length} item`,
            checked: certifications.length > 0,
            summary: certifications.length
                ? certifications.slice(0, 4).map(c => `• <strong>${esc(c.title)}</strong> (${esc(c.issuer)})`).join('<br>')
                : 'Tidak ada sertifikasi yang terdeteksi.'
        },
        {
            id: 'chk-cv-download-file',
            title: 'Tombol "Download CV" di Halaman Utama',
            badge: selectedCVFile ? `${(selectedCVFile.size / 1024).toFixed(0)} KB PDF` : 'PDF',
            checked: Boolean(updateCvBtnChecked && selectedCVDataUrl),
            summary: selectedCVFile
                ? `Perbarui file unduhan tombol <strong>Download CV</strong> dengan <code>${esc(selectedCVFile.name)}</code>`
                : 'File PDF belum dipilih.'
        }
    ];

    container.innerHTML = cards.map(c => `
        <div class="cv-preview-card">
            <div class="cv-preview-card-head">
                <label class="cv-preview-card-title">
                    <input type="checkbox" id="${c.id}" ${c.checked ? 'checked' : ''}>
                    <span>${esc(c.title)}</span>
                </label>
                <span class="cv-preview-badge">${esc(c.badge)}</span>
            </div>
            <div class="cv-preview-summary">${c.summary}</div>
        </div>
    `).join('');

    panel.style.display = 'block';
}

function applyExtractedCVData() {
    if (!extractedCVResult) return;
    const mode = document.getElementById('cv-update-mode')?.value || 'replace';
    const isMerge = mode === 'merge';
    const nowBase = Date.now();
    const updatedSections = [];

    const check = id => Boolean(document.getElementById(id)?.checked);

    // 1. Profile & Download CV file
    const updateProfile = check('chk-cv-profile');
    const updateCvFile = check('chk-cv-download-file');
    if (updateProfile || updateCvFile) {
        const curProfile = dataCache.profile || JSON.parse(JSON.stringify(defaultData.profile));
        const extProfile = extractedCVResult.profile || {};
        if (updateProfile) {
            curProfile.name = extProfile.name || curProfile.name;
            curProfile.cardName = extProfile.name || curProfile.cardName;
            if (extProfile.githubUrl && safeUrl(extProfile.githubUrl)) {
                curProfile.githubUrl = extProfile.githubUrl.trim();
            }
            if (extProfile.cardRole && (extProfile.cardRole.id || extProfile.cardRole.en)) {
                curProfile.cardRole = {
                    id: extProfile.cardRole.id || extProfile.cardRole.en || curProfile.cardRole.id,
                    en: extProfile.cardRole.en || extProfile.cardRole.id || curProfile.cardRole.en
                };
            }
            if (extProfile.subtitle && (extProfile.subtitle.id || extProfile.subtitle.en)) {
                curProfile.subtitle = {
                    id: extProfile.subtitle.id || extProfile.subtitle.en || curProfile.subtitle.id,
                    en: extProfile.subtitle.en || extProfile.subtitle.id || curProfile.subtitle.en
                };
            }
            if (Array.isArray(extProfile.stats) && extProfile.stats.length >= 4) {
                curProfile.stats = extProfile.stats.slice(0, 4).map(st => ({
                    value: st.value || '',
                    id: st.id || st.en || '',
                    en: st.en || st.id || ''
                }));
            }
        }
        if (updateCvFile && selectedCVDataUrl) {
            curProfile.cvUrl = selectedCVDataUrl;
            curProfile.cvFileName = (selectedCVFile && selectedCVFile.name) || 'CV-Fathurrahman-Firdaus.pdf';
        }
        dataCache.profile = curProfile;
        persistSection('profile');
        renderProfile();
        updatedSections.push('Profil');
    }

    // 2. Experiences
    if (check('chk-cv-experiences') && Array.isArray(extractedCVResult.experiences) && extractedCVResult.experiences.length) {
        const mapped = extractedCVResult.experiences.map((item, idx) => ({
            id: nowBase + idx,
            role: (item.role || '').trim(),
            company: (item.company || '').trim(),
            date: (item.date || '').trim(),
            bullets: Array.isArray(item.bullets) ? item.bullets.map(b => String(b).trim()).filter(Boolean) : []
        })).filter(i => i.role || i.company);

        if (isMerge) {
            const existing = dataCache.experiences || [];
            const uniqueNew = mapped.filter(n => !existing.some(ex => ex.role.toLowerCase() === n.role.toLowerCase() && ex.company.toLowerCase() === n.company.toLowerCase()));
            dataCache.experiences = [...uniqueNew, ...existing];
        } else {
            dataCache.experiences = mapped;
        }
        persistSection('experiences');
        renderExperiences();
        updatedSections.push('Pengalaman');
    }

    // 3. Projects
    if (check('chk-cv-projects') && Array.isArray(extractedCVResult.projects) && extractedCVResult.projects.length) {
        const mapped = extractedCVResult.projects.map((item, idx) => ({
            id: nowBase + 100 + idx,
            badge: (item.badge || 'Project').trim(),
            title: (item.title || '').trim(),
            desc: (item.desc || '').trim(),
            tech: Array.isArray(item.tech) ? item.tech.map(t => String(t).trim()).filter(Boolean) : [],
            demo: safeUrl(item.demo),
            github: safeUrl(item.github)
        })).filter(i => i.title);

        if (isMerge) {
            const existing = dataCache.projects || [];
            const uniqueNew = mapped.filter(n => !existing.some(ex => ex.title.toLowerCase() === n.title.toLowerCase()));
            dataCache.projects = [...uniqueNew, ...existing];
        } else {
            dataCache.projects = mapped;
        }
        persistSection('projects');
        renderProjects();
        updatedSections.push('Proyek');
    }

    // 4. Skills
    if (check('chk-cv-skills') && extractedCVResult.skills) {
        const categories = ['Hardware & Embedded', 'IoT, Cloud & Data', 'Programming & Tools', 'Leadership & Soft Skills'];
        const nextSkills = isMerge ? JSON.parse(JSON.stringify(dataCache.skills || defaultData.skills)) : {};
        categories.forEach(cat => {
            const incoming = Array.isArray(extractedCVResult.skills[cat])
                ? extractedCVResult.skills[cat].map(s => String(s).trim()).filter(Boolean)
                : [];
            if (isMerge) {
                const curList = Array.isArray(nextSkills[cat]) ? nextSkills[cat] : [];
                incoming.forEach(s => {
                    if (!curList.some(existingSkill => existingSkill.toLowerCase() === s.toLowerCase())) {
                        curList.push(s);
                    }
                });
                nextSkills[cat] = curList;
            } else {
                nextSkills[cat] = incoming;
            }
        });
        dataCache.skills = nextSkills;
        persistSection('skills');
        renderSkills();
        updatedSections.push('Keahlian');
    }

    // 5. Education
    if (check('chk-cv-education') && Array.isArray(extractedCVResult.education) && extractedCVResult.education.length) {
        const mapped = extractedCVResult.education.map((item, idx) => ({
            id: nowBase + 200 + idx,
            inst: (item.inst || '').trim(),
            degree: (item.degree || '').trim(),
            period: (item.period || '').trim(),
            grade: (item.grade || '').trim(),
            desc: (item.desc || '').trim()
        })).filter(i => i.inst);

        if (isMerge) {
            const existing = dataCache.education || [];
            const uniqueNew = mapped.filter(n => !existing.some(ex => ex.inst.toLowerCase() === n.inst.toLowerCase()));
            dataCache.education = [...uniqueNew, ...existing];
        } else {
            dataCache.education = mapped;
        }
        persistSection('education');
        renderEducation();
        updatedSections.push('Pendidikan');
    }

    // 6. Certifications
    if (check('chk-cv-certifications') && Array.isArray(extractedCVResult.certifications) && extractedCVResult.certifications.length) {
        const mapped = extractedCVResult.certifications.map((item, idx) => ({
            id: nowBase + 300 + idx,
            title: (item.title || '').trim(),
            issuer: (item.issuer || '').trim()
        })).filter(i => i.title);

        if (isMerge) {
            const existing = dataCache.certifications || [];
            const uniqueNew = mapped.filter(n => !existing.some(ex => ex.title.toLowerCase() === n.title.toLowerCase()));
            dataCache.certifications = [...uniqueNew, ...existing];
        } else {
            dataCache.certifications = mapped;
        }
        persistSection('certifications');
        renderCertifications();
        updatedSections.push('Sertifikasi');
    }

    closeModal('modal-cv-autofill');
    if (updatedSections.length) {
        showToast(`Portofolio diperbarui dari CV (${updatedSections.join(', ')}).`);
    } else {
        showToast('Tidak ada bagian yang dipilih untuk diperbarui.', true);
    }
}
