        // Auth / admin mode
        // ---------------------------------------------------------------
        function updateAdminButton() {
            const text = document.getElementById('adminToggleText');
            const btn = document.getElementById('adminToggleBtn');
            const footerBtn = document.getElementById('footerAdminTrigger');
            if (text) {
                text.textContent = adminMode
                    ? (FIREBASE_ENABLED ? 'Logout Admin' : 'Mode Edit: ON')
                    : (FIREBASE_ENABLED ? 'Login Admin' : 'Mode Edit: OFF');
            }
            if (btn) btn.classList.toggle('is-active', adminMode);
            if (footerBtn) {
                footerBtn.innerHTML = svgIcon(adminMode ? 'unlock' : 'lock');
                footerBtn.setAttribute('aria-label', adminMode ? 'Logout admin' : 'Admin access');
                footerBtn.title = adminMode ? 'Logout Admin' : 'Admin';
            }
        }

        function isAdminRouteRequested() {
            const path = (window.location.pathname || '').replace(/\/+$/, '');
            if (path === '/admin') return true;
            if (window.location.hash === '#admin') return true;
            try {
                if (new URLSearchParams(window.location.search).has('admin')) return true;
            } catch (_) {}
            return false;
        }

        let adminRouteHandled = false;
        function handlePendingAdminRoute() {
            if (adminRouteHandled || !isAdminRouteRequested()) return;
            adminRouteHandled = true;
            if (!FIREBASE_ENABLED) {
                if (!adminMode) handleAdminButtonClick();
                return;
            }
            if (!adminMode) {
                openModal('modal-login');
            }
        }

        function handleAdminButtonClick() {
            if (!FIREBASE_ENABLED) {
                // Local preview mode: no real auth backend exists, so this is
                // clearly just a local UI toggle, not a public admin gate.
                adminMode = !adminMode;
                document.body.classList.toggle('admin-mode-active', adminMode);
                updateAdminButton();
                if (typeof renderDocs === 'function') renderDocs();
                if (typeof renderSkills === 'function') renderSkills();
                return;
            }
            if (adminMode) {
                auth.signOut();
                showToast('Berhasil logout.');
            } else {
                openModal('modal-login');
            }
        }

        let failedLoginAttempts = 0;
        let loginLockUntil = 0;

        function requireAdminSession() {
            if (FIREBASE_ENABLED && (!adminMode || !auth || !auth.currentUser)) {
                showToast('Sesi admin diperlukan untuk menyimpan perubahan.', true);
                return false;
            }
            return true;
        }

        function handleLogin(e) {
            e.preventDefault();
            const errorEl = document.getElementById('login-error');
            const now = Date.now();
            if (loginLockUntil > now) {
                const waitSec = Math.ceil((loginLockUntil - now) / 1000);
                errorEl.textContent = `Terlalu banyak percobaan gagal. Coba lagi dalam ${waitSec} detik.`;
                errorEl.classList.add('show');
                return;
            }
            const email = document.getElementById('login-email').value.trim();
            const password = document.getElementById('login-password').value;
            const submitBtn = e.target.querySelector('button[type="submit"]');
            const origLabel = submitBtn ? submitBtn.innerHTML : 'Masuk';
            errorEl.classList.remove('show');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span class="btn-spinner" aria-hidden="true"></span> <span>Memeriksa...</span>';
            }
            auth.signInWithEmailAndPassword(email, password)
                .then(() => {
                    failedLoginAttempts = 0;
                    loginLockUntil = 0;
                    closeModal('modal-login');
                    e.target.reset();
                    showToast('Login berhasil. Mode edit aktif.');
                })
                .catch(() => {
                    failedLoginAttempts++;
                    if (failedLoginAttempts >= 5) {
                        loginLockUntil = Date.now() + 30000;
                        failedLoginAttempts = 0;
                        errorEl.textContent = 'Terlalu banyak percobaan gagal. Tunggu 30 detik sebelum mencoba lagi.';
                    } else {
                        errorEl.textContent = 'Login gagal: email atau password salah.';
                    }
                    errorEl.classList.add('show');
                })
                .finally(() => {
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = origLabel;
                    }
                });
        }

        // ---------------------------------------------------------------
        // Modal helpers
        // ---------------------------------------------------------------
        function openModal(id) { document.getElementById(id).classList.add('active'); }
        function closeModal(id) { document.getElementById(id).classList.remove('active'); }

        function openAddModal(type) {
            const titleMap = { project: 'project-modal-title', doc: 'doc-modal-title', exp: 'exp-modal-title', tool: 'tool-modal-title', edu: 'edu-modal-title', cert: 'cert-modal-title' };
            const labelMap = { project: 'Tambah Proyek', doc: 'Tambah Dokumentasi', exp: 'Tambah Pengalaman', tool: 'Tambah Tool', edu: 'Tambah Riwayat Pendidikan', cert: 'Tambah Sertifikasi / Pelatihan' };
            const idMap = { project: 'p-id', doc: 'd-id', exp: 'e-id', tool: 't-id', edu: 'edu-id', cert: 'c-id' };

            const modal = document.getElementById('modal-' + type);
            if (modal) {
                const form = modal.querySelector('form');
                if (form) form.reset();
            }
            if (idMap[type]) document.getElementById(idMap[type]).value = '';
            if (titleMap[type]) document.getElementById(titleMap[type]).textContent = labelMap[type];
            if (type === 'exp') {
                const catInput = document.getElementById('e-category');
                if (catInput) catInput.value = 'Work Experience';
            }
            if (type === 'tool') {
                const catInput = document.getElementById('t-category');
                const iconSelect = document.getElementById('t-icon');
                if (catInput) catInput.value = 'AI & Workflow';
                if (iconSelect) iconSelect.value = 'auto';
            }
            if (type === 'project') {
                const pImgInput = document.getElementById('p-image');
                const pFileInput = document.getElementById('p-image-file');
                if (pFileInput) pFileInput.value = '';
                if (pImgInput) {
                    pImgInput.dataset.existingDataUrl = '';
                    pImgInput.placeholder = 'https://... (kosongkan untuk fallback teknis)';
                }
            }
            if (type === 'doc') {
                const imgUrlInput = document.getElementById('d-img-url');
                if (imgUrlInput) {
                    imgUrlInput.dataset.existingDataUrl = '';
                    imgUrlInput.placeholder = 'https://... atau kosongkan jika upload';
                }
            }
            openModal('modal-' + type);
        }

        function mergeLocalized(existingVal, nextVal) {
            if (existingVal && typeof existingVal === 'object' && !Array.isArray(existingVal) && ('id' in existingVal || 'en' in existingVal)) {
                const lang = typeof getActiveLang === 'function' ? getActiveLang() : 'en';
                return { ...existingVal, [lang]: nextVal };
            }
            return nextVal;
        }

        function openEditModal(type, id) {
            const list = asList(dataCache[type === 'exp' ? 'experiences' : type === 'tool' ? 'tools' : type === 'edu' ? 'education' : type === 'cert' ? 'certifications' : type === 'doc' ? 'docs' : 'projects']);
            const item = list.find(i => Number(i.id) === Number(id));
            if (!item) return;

            if (type === 'project') {
                document.getElementById('project-modal-title').textContent = 'Edit Proyek';
                document.getElementById('p-id').value = item.id;
                document.getElementById('p-badge').value = tVal(item.badge);
                const periodEl = document.getElementById('p-period');
                if (periodEl) periodEl.value = tVal(item.period);
                document.getElementById('p-title').value = tVal(item.title);
                const pImgInput = document.getElementById('p-image');
                const pFileInput = document.getElementById('p-image-file');
                if (pFileInput) pFileInput.value = '';
                const existingImg = item.image || item.img || '';
                if (pImgInput) {
                    if (existingImg && String(existingImg).startsWith('data:')) {
                        pImgInput.value = '';
                        pImgInput.dataset.existingDataUrl = existingImg;
                        pImgInput.placeholder = 'Gambar upload tersimpan (isi URL atau upload baru untuk mengganti)';
                    } else {
                        pImgInput.value = existingImg;
                        pImgInput.dataset.existingDataUrl = '';
                        pImgInput.placeholder = 'https://... (kosongkan untuk fallback teknis)';
                    }
                }
                document.getElementById('p-desc').value = tVal(item.desc);
                document.getElementById('p-tech').value = Array.isArray(item.tech) ? item.tech.join(', ') : '';
                document.getElementById('p-demo').value = item.demo || '';
                document.getElementById('p-github').value = item.github || '';
            } else if (type === 'doc') {
                document.getElementById('doc-modal-title').textContent = 'Edit Dokumentasi';
                document.getElementById('d-id').value = item.id;
                document.getElementById('d-category').value = tVal(item.category);
                document.getElementById('d-title').value = tVal(item.title);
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
                document.getElementById('d-caption').value = tVal(item.caption);
            } else if (type === 'exp') {
                document.getElementById('exp-modal-title').textContent = 'Edit Pengalaman';
                document.getElementById('e-id').value = item.id;
                const catInput = document.getElementById('e-category');
                if (catInput) catInput.value = tVal(item.category) || (typeof inferExpCategory === 'function' ? inferExpCategory(item) : 'Work Experience');
                document.getElementById('e-role').value = tVal(item.role);
                document.getElementById('e-company').value = tVal(item.company);
                document.getElementById('e-date').value = tVal(item.date);
                document.getElementById('e-desc').value = tArr(item.bullets).join('\n');
            } else if (type === 'tool') {
                document.getElementById('tool-modal-title').textContent = 'Edit Tool';
                document.getElementById('t-id').value = item.id;
                document.getElementById('t-name').value = tVal(item.name);
                document.getElementById('t-category').value = tVal(item.category) || 'AI & Workflow';
                const iconSelect = document.getElementById('t-icon');
                if (iconSelect) {
                    const iconVal = String(item.icon || 'auto');
                    iconSelect.value = [...iconSelect.options].some(o => o.value === iconVal) ? iconVal : 'auto';
                }
                document.getElementById('t-role').value = tVal(item.role);
            } else if (type === 'edu') {
                document.getElementById('edu-modal-title').textContent = 'Edit Riwayat Pendidikan';
                document.getElementById('edu-id').value = item.id;
                document.getElementById('edu-inst').value = tVal(item.inst);
                document.getElementById('edu-degree').value = tVal(item.degree);
                document.getElementById('edu-period').value = tVal(item.period);
                document.getElementById('edu-grade').value = tVal(item.grade);
                document.getElementById('edu-desc').value = tVal(item.desc);
            } else if (type === 'cert') {
                document.getElementById('cert-modal-title').textContent = 'Edit Sertifikasi';
                document.getElementById('c-id').value = item.id;
                document.getElementById('c-title').value = tVal(item.title);
                document.getElementById('c-issuer').value = tVal(item.issuer);
            }
            openModal('modal-' + type);
        }

        // 13 Animated Undo for Admin Deletions (5s undo window before Firebase persist)
        let activeUndoHandle = null;

        function animateElementExit(triggerEl) {
            return new Promise(resolve => {
                const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                const card = triggerEl && triggerEl.closest
                    ? triggerEl.closest('.project-card, .doc-card, .timeline-item, .tool-card, .edu-card, .cert-item')
                    : null;
                if (!card || reduced || typeof card.animate !== 'function') {
                    resolve();
                    return;
                }
                const rect = card.getBoundingClientRect();
                card.style.overflow = 'hidden';
                const anim = card.animate([
                    { height: rect.height + 'px', opacity: 1, transform: 'translateX(0)' },
                    { height: '0px', opacity: 0, transform: 'translateX(20px)', marginTop: '0px', marginBottom: '0px', paddingTop: '0px', paddingBottom: '0px' }
                ], { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' });
                anim.onfinish = () => resolve();
                anim.oncancel = () => resolve();
            });
        }

        function scheduleUndoableMutation(storageKey, previousSnapshot, label, onAfterRender) {
            if (activeUndoHandle) {
                activeUndoHandle.flush();
                activeUndoHandle = null;
            }
            renderSection(storageKey);
            if (typeof onAfterRender === 'function') onAfterRender();
            activeUndoHandle = showUndoToast(
                `${label} dihapus`,
                () => {
                    activeUndoHandle = null;
                    dataCache[storageKey] = previousSnapshot;
                    renderSection(storageKey);
                    if (typeof onAfterRender === 'function') onAfterRender();
                    showToast('Penghapusan dibatalkan.');
                },
                () => {
                    activeUndoHandle = null;
                    persistSection(storageKey);
                },
                5000
            );
        }

        async function deleteItem(storageKey, id, triggerEl) {
            if (!requireAdminSession()) return;
            const current = asList(dataCache[storageKey]);
            const target = current.find(i => Number(i.id) === Number(id));
            if (!target) return;
            const snapshot = JSON.parse(JSON.stringify(current));
            const itemName = tVal(target.title || target.name || target.role || target.inst) || 'Item';
            await animateElementExit(triggerEl);
            dataCache[storageKey] = current.filter(i => Number(i.id) !== Number(id));
            scheduleUndoableMutation(storageKey, snapshot, `"${itemName.slice(0, 32)}"`);
        }

        function deleteSkill(category, skillName) {
            if (!requireAdminSession()) return;
            if (!dataCache.skills || !dataCache.skills[category]) return;
            const snapshot = JSON.parse(JSON.stringify(dataCache.skills));
            dataCache.skills[category] = dataCache.skills[category].filter(s => s !== skillName);
            if (dataCache.skills[category].length === 0) {
                delete dataCache.skills[category];
            }
            scheduleUndoableMutation('skills', snapshot, `Skill "${skillName}"`);
        }

        function deleteSkillCategory(category) {
            if (!requireAdminSession()) return;
            if (!dataCache.skills || !dataCache.skills[category]) return;
            const snapshot = JSON.parse(JSON.stringify(dataCache.skills));
            delete dataCache.skills[category];
            scheduleUndoableMutation('skills', snapshot, `Kategori "${category}"`);
        }

        function syncDefaultCVData() {
            if (!requireAdminSession()) return;
            if (!confirm('Sinkronkan seluruh data revisi 2026 (Profil, 3 Proyek + metrik TA, 3 Pengalaman Kerja termasuk Yayasan LEBIH + 3 Organisasi, Keahlian 3 kolom + 8 Tools + Bahasa, Pendidikan S.Tr.T., & 6 Sertifikasi) ke Firebase? Foto profil, link CV Google Drive, link GitHub, dan galeri Dokumentasi Anda tetap dipertahankan.')) {
                return;
            }
            const existingProfile = dataCache.profile || {};
            const freshProfile = JSON.parse(JSON.stringify(defaultData.profile));
            if (existingProfile.avatarUrl) freshProfile.avatarUrl = existingProfile.avatarUrl;
            if (existingProfile.cvUrl) {
                freshProfile.cvUrl = existingProfile.cvUrl;
                freshProfile.cvFileName = existingProfile.cvFileName || '';
            }
            if (existingProfile.githubUrl) freshProfile.githubUrl = existingProfile.githubUrl;

            const existingImages = {};
            asList(dataCache.projects).forEach(pr => {
                if (pr && pr.id && (pr.image || pr.img)) existingImages[Number(pr.id)] = pr.image || pr.img;
            });
            const freshProjects = JSON.parse(JSON.stringify(defaultData.projects)).map(pr => {
                if (existingImages[Number(pr.id)]) pr.image = existingImages[Number(pr.id)];
                return pr;
            });

            dataCache.profile = freshProfile;
            dataCache.projects = freshProjects;
            dataCache.experiences = JSON.parse(JSON.stringify(defaultData.experiences));
            dataCache.skills = JSON.parse(JSON.stringify(defaultData.skills));
            dataCache.tools = JSON.parse(JSON.stringify(defaultData.tools));
            dataCache.education = JSON.parse(JSON.stringify(defaultData.education));
            dataCache.certifications = JSON.parse(JSON.stringify(defaultData.certifications));

            ['profile', 'projects', 'experiences', 'skills', 'tools', 'education', 'certifications'].forEach(key => {
                persistSection(key);
            });
            activeExpFilter = '__ALL__';
            activeProjectFilter = '__ALL__';
            activeToolFilter = '__ALL__';
            renderAll();
            showToast('Data revisi 2026 berhasil disinkronkan ke portofolio!');
        }


        function syncDefaultTools() {
            if (!requireAdminSession()) return;
            if (!confirm('Sinkronkan daftar 8 tools bawaan (VS Code, Arduino IDE, Codex, Antigravity, Orca, Git & GitHub, Firebase, Vercel) ke Firebase? Bagian lain tidak akan diubah.')) {
                return;
            }
            dataCache.tools = JSON.parse(JSON.stringify(defaultData.tools));
            activeToolFilter = '__ALL__';
            persistSection('tools');
            renderTools();
            showToast('Daftar tools berhasil disinkronkan!');
        }


        function syncDefaultProjects() {
            if (!requireAdminSession()) return;
            if (!confirm('Sinkronkan 3 proyek terbaru (Smart Solar TA, Faaz Wisata, & Kamus Web Dev) beserta link live-nya ke Firebase? Bagian Pengalaman, Sertifikasi, Profil, dan Dokumentasi Anda tidak akan diubah.')) {
                return;
            }
            dataCache.projects = JSON.parse(JSON.stringify(defaultData.projects));
            activeProjectFilter = '__ALL__';
            persistSection('projects');
            renderProjects();
            showToast('3 Proyek & tautan live berhasil disinkronkan!');
        }


// ---------------------------------------------------------------
// Save handlers (add + edit, one function per section)
// ---------------------------------------------------------------
async function handleSaveProject(e) {
    e.preventDefault();
    if (!requireAdminSession()) return;
    const idVal = document.getElementById('p-id').value;
    const existing = idVal ? asList(dataCache.projects).find(i => Number(i.id) === Number(idVal)) : null;
    const periodEl = document.getElementById('p-period');
    const periodVal = periodEl ? periodEl.value.trim() : (existing?.period || '');

    const imgUrlEl = document.getElementById('p-image');
    const imgFileEl = document.getElementById('p-image-file');
    const rawImgUrl = imgUrlEl ? imgUrlEl.value.trim() : '';
    const fallbackImg = (imgUrlEl && imgUrlEl.dataset.existingDataUrl) || '';
    let finalImage = rawImgUrl ? safeUrl(rawImgUrl, true) : fallbackImg;
    if (rawImgUrl && !finalImage) {
        showToast('URL gambar proyek harus menggunakan http(s):// yang valid.', true);
        return;
    }
    if (imgFileEl && imgFileEl.files && imgFileEl.files[0]) {
        const check = validateUploadFile(imgFileEl.files[0], 'image');
        if (!check.ok) {
            showToast(check.error, true);
            return;
        }
        finalImage = await readFileAsDataUrlPromise(imgFileEl.files[0]);
    }

    const demoRaw = document.getElementById('p-demo').value.trim();
    const githubRaw = document.getElementById('p-github').value.trim();
    const payload = {
        id: idVal ? Number(idVal) : Date.now(),
        badge: mergeLocalized(existing?.badge, document.getElementById('p-badge').value.trim()),
        period: periodVal,
        title: mergeLocalized(existing?.title, document.getElementById('p-title').value.trim()),
        image: finalImage || '',
        desc: mergeLocalized(existing?.desc, document.getElementById('p-desc').value.trim()),
        tech: document.getElementById('p-tech').value.split(',').map(t => t.trim()).filter(Boolean),
        demo: demoRaw ? safeUrl(demoRaw) : '',
        github: githubRaw ? safeUrl(githubRaw) : ''
    };
    if (!Array.isArray(dataCache.projects)) dataCache.projects = [];
    if (idVal) {
        const idx = dataCache.projects.findIndex(i => Number(i.id) === Number(idVal));
        if (idx >= 0) dataCache.projects[idx] = payload;
    } else {
        dataCache.projects.unshift(payload);
    }
    persistSection('projects');
    closeModal('modal-project');
    e.target.reset();
    document.getElementById('p-id').value = '';
    if (imgUrlEl) imgUrlEl.dataset.existingDataUrl = '';
    showToast('Proyek disimpan.');
}

function handleSaveDoc(e) {
    e.preventDefault();
    if (!requireAdminSession()) return;
    const idVal = document.getElementById('d-id').value;
    const existing = idVal ? (dataCache.docs || []).find(i => i.id === Number(idVal)) : null;
    const fileInput = document.getElementById('d-img-file');
    const urlInputEl = document.getElementById('d-img-url');
    const urlInput = urlInputEl.value.trim();
    const fallbackImg = urlInputEl.dataset.existingDataUrl || '';
    const finalize = (imageUrl) => {
        const payload = {
            id: idVal ? Number(idVal) : Date.now(),
            category: mergeLocalized(existing?.category, document.getElementById('d-category').value.trim()),
            title: mergeLocalized(existing?.title, document.getElementById('d-title').value.trim()),
            img: imageUrl || 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
            caption: mergeLocalized(existing?.caption, document.getElementById('d-caption').value.trim())
        };
        if (!Array.isArray(dataCache.docs)) dataCache.docs = [];
        if (idVal) {
            const idx = dataCache.docs.findIndex(i => Number(i.id) === Number(idVal));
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
        const check = validateUploadFile(fileInput.files[0], 'image');
        if (!check.ok) {
            showToast(check.error, true);
            return;
        }
        const reader = new FileReader();
        reader.onload = evt => finalize(evt.target.result);
        reader.readAsDataURL(fileInput.files[0]);
    } else {
        const safeImgUrl = urlInput ? safeUrl(urlInput, true) : fallbackImg;
        if (urlInput && !safeImgUrl) {
            showToast('URL gambar harus menggunakan http(s):// yang valid.', true);
            return;
        }
        finalize(safeImgUrl);
    }
}

function handleSaveExp(e) {
    e.preventDefault();
    if (!requireAdminSession()) return;
    const idVal = document.getElementById('e-id').value;
    const existing = idVal ? (dataCache.experiences || []).find(i => Number(i.id) === Number(idVal)) : null;
    const catEl = document.getElementById('e-category');
    const nextBullets = document.getElementById('e-desc').value.split('\n').map(b => b.trim()).filter(Boolean);
    const payload = {
        id: idVal ? Number(idVal) : Date.now(),
        category: (catEl && catEl.value.trim()) ? catEl.value.trim() : 'Work Experience',
        role: mergeLocalized(existing?.role, document.getElementById('e-role').value.trim()),
        company: mergeLocalized(existing?.company, document.getElementById('e-company').value.trim()),
        date: mergeLocalized(existing?.date, document.getElementById('e-date').value.trim()),
        bullets: mergeLocalized(existing?.bullets, nextBullets)
    };
    if (!Array.isArray(dataCache.experiences)) dataCache.experiences = [];
    if (idVal) {
        const idx = dataCache.experiences.findIndex(i => Number(i.id) === Number(idVal));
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
    if (!requireAdminSession()) return;
    const cat = document.getElementById('s-category').value.trim();
    const rawNames = document.getElementById('s-name').value;
    if (!cat || !rawNames.trim()) return;
    if (!dataCache.skills) dataCache.skills = {};
    if (!Array.isArray(dataCache.skills[cat])) dataCache.skills[cat] = [];
    const skillItems = rawNames.split(/[,·•;]/).map(s => s.trim()).filter(Boolean);
    let added = 0;
    skillItems.forEach(name => {
        if (!dataCache.skills[cat].some(existing => existing.toLowerCase() === name.toLowerCase())) {
            dataCache.skills[cat].push(name);
            added++;
        }
    });
    if (added > 0) {
        persistSection('skills');
        showToast(`${added} skill ditambahkan ke "${cat}".`);
    }
    closeModal('modal-skill');
    e.target.reset();
}

function handleSaveTool(e) {
    e.preventDefault();
    if (!requireAdminSession()) return;
    const idVal = document.getElementById('t-id').value;
    const existing = idVal ? asList(dataCache.tools).find(i => Number(i.id) === Number(idVal)) : null;
    const name = document.getElementById('t-name').value.trim().slice(0, 60);
    const category = (document.getElementById('t-category').value.trim() || 'AI & Workflow').slice(0, 50);
    const iconEl = document.getElementById('t-icon');
    const icon = iconEl ? iconEl.value : 'auto';
    const roleVal = document.getElementById('t-role').value.trim().slice(0, 120);
    if (!name || !roleVal) return;

    const payload = {
        id: idVal ? Number(idVal) : Date.now(),
        name,
        category,
        icon,
        role: mergeLocalized(existing?.role, roleVal)
    };
    if (!Array.isArray(dataCache.tools)) dataCache.tools = asList(dataCache.tools);
    if (idVal) {
        const idx = dataCache.tools.findIndex(i => Number(i.id) === Number(idVal));
        if (idx >= 0) dataCache.tools[idx] = payload;
    } else {
        dataCache.tools.push(payload);
    }
    if (typeof activeToolFilter !== 'undefined' && activeToolFilter !== '__ALL__' && activeToolFilter !== category) {
        activeToolFilter = '__ALL__';
    }
    persistSection('tools');
    closeModal('modal-tool');
    e.target.reset();
    document.getElementById('t-id').value = '';
    showToast('Tool disimpan.');
}

function handleSaveEdu(e) {
    e.preventDefault();
    if (!requireAdminSession()) return;
    const idVal = document.getElementById('edu-id').value;
    const existing = idVal ? (dataCache.education || []).find(i => Number(i.id) === Number(idVal)) : null;
    const payload = {
        id: idVal ? Number(idVal) : Date.now(),
        inst: mergeLocalized(existing?.inst, document.getElementById('edu-inst').value.trim()),
        degree: mergeLocalized(existing?.degree, document.getElementById('edu-degree').value.trim()),
        period: mergeLocalized(existing?.period, document.getElementById('edu-period').value.trim()),
        grade: mergeLocalized(existing?.grade, document.getElementById('edu-grade').value.trim()),
        desc: mergeLocalized(existing?.desc, document.getElementById('edu-desc').value.trim())
    };
    if (!Array.isArray(dataCache.education)) dataCache.education = [];
    if (idVal) {
        const idx = dataCache.education.findIndex(i => Number(i.id) === Number(idVal));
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
    if (!requireAdminSession()) return;
    const idVal = document.getElementById('c-id').value;
    const existing = idVal ? (dataCache.certifications || []).find(i => Number(i.id) === Number(idVal)) : null;
    const payload = {
        id: idVal ? Number(idVal) : Date.now(),
        title: mergeLocalized(existing?.title, document.getElementById('c-title').value.trim()),
        issuer: mergeLocalized(existing?.issuer, document.getElementById('c-issuer').value.trim())
    };
    if (!Array.isArray(dataCache.certifications)) dataCache.certifications = [];
    if (idVal) {
        const idx = dataCache.certifications.findIndex(i => Number(i.id) === Number(idVal));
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
let activeCVSourceMode = 'pdf';
let selectedCVFile = null;
let selectedCVDataUrl = '';
let selectedCVText = '';
let selectedCVPages = 0;
let extractedCVResult = null;

function switchCVSourceTab(mode) {
    activeCVSourceMode = mode === 'text' ? 'text' : 'pdf';
    const tabsWrap = document.getElementById('cvSourceTabs');
    const btnPdf = document.getElementById('tabBtnPdf');
    const btnText = document.getElementById('tabBtnText');
    const panePdf = document.getElementById('cvSourcePdfPane');
    const paneText = document.getElementById('cvSourceTextPane');
    if (tabsWrap) tabsWrap.dataset.mode = activeCVSourceMode;
    if (btnPdf) {
        btnPdf.classList.toggle('active', activeCVSourceMode === 'pdf');
        btnPdf.setAttribute('aria-selected', String(activeCVSourceMode === 'pdf'));
    }
    if (btnText) {
        btnText.classList.toggle('active', activeCVSourceMode === 'text');
        btnText.setAttribute('aria-selected', String(activeCVSourceMode === 'text'));
    }
    if (panePdf) panePdf.style.display = activeCVSourceMode === 'pdf' ? 'block' : 'none';
    if (paneText) paneText.style.display = activeCVSourceMode === 'text' ? 'block' : 'none';
}

const CV_EXTRACTION_SCHEMA = {
    type: 'object',
    properties: {
        profile: {
            type: 'object',
            properties: {
                name: { type: 'string', description: 'Full name of the candidate in Title Case.' },
                githubUrl: { type: 'string', description: 'Full https://github.com/... URL if present in CV, otherwise empty string.' },
                cardRole: {
                    type: 'object',
                    properties: {
                        id: { type: 'string', description: 'Short headline/role in Indonesian (e.g. Computer Engineering | IoT & Embedded Systems).' },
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
                    description: 'Exactly 4 quick highlight stats from the CV (e.g. GPA, Experience duration/roles, Key leadership role, Certifications).',
                    items: {
                        type: 'object',
                        properties: {
                            value: { type: 'string', description: 'Short metric/value, e.g. 3.64 / 4.00 or 2+ Roles.' },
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
            description: 'Academic, capstone, R&D, or technical projects mentioned in the CV / LinkedIn.',
            items: {
                type: 'object',
                properties: {
                    badge: { type: 'string', description: 'Category tag, e.g. Final Project, R&D Project, IoT System.' },
                    title: { type: 'string', description: 'Project title.' },
                    desc: { type: 'string', description: 'Concise description of the project and candidate contribution.' },
                    tech: { type: 'array', items: { type: 'string' }, description: 'List of technologies/tools used.' },
                    demo: { type: 'string', description: 'Demo URL if present, else empty string.' },
                    github: { type: 'string', description: 'GitHub repository URL if present, else empty string.' }
                },
                required: ['badge', 'title', 'desc', 'tech', 'demo', 'github']
            }
        },
        experiences: {
            type: 'array',
            description: 'Work, internship, research, and organizational leadership experiences.',
            items: {
                type: 'object',
                properties: {
                    category: { type: 'string', description: 'Either "Work Experience" (for jobs/internships) or "Organizational" (for student organizations/volunteering/leadership).' },
                    role: { type: 'string', description: 'Job title or organizational position.' },
                    company: { type: 'string', description: 'Company, institution, or organization name.' },
                    date: { type: 'string', description: 'Date period, e.g. Oct 2026 – Present or Jan – Jun 2025.' },
                    bullets: { type: 'array', items: { type: 'string' }, description: 'Key achievement or responsibility bullet points.' }
                },
                required: ['category', 'role', 'company', 'date', 'bullets']
            }
        },
        skillGroups: {
            type: 'array',
            description: 'Dynamic skill categories as found in the CV or LinkedIn (e.g. "Embedded Systems & IoT", "Programming Language & Tools", "Languages").',
            items: {
                type: 'object',
                properties: {
                    category: { type: 'string', description: 'Category name.' },
                    items: { type: 'array', items: { type: 'string' }, description: 'Skills in this category.' }
                },
                required: ['category', 'items']
            }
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
                    grade: { type: 'string', description: 'GPA or average grade, e.g. GPA: 3.64 / 4.00.' },
                    desc: { type: 'string', description: 'Relevant courseworks and awards/scholarships separated by newline.' }
                },
                required: ['inst', 'degree', 'period', 'grade', 'desc']
            }
        },
        certifications: {
            type: 'array',
            description: 'Certifications, licenses, trainings, or honors/awards.',
            items: {
                type: 'object',
                properties: {
                    title: { type: 'string', description: 'Name of certificate or training.' },
                    issuer: { type: 'string', description: 'Issuing organization and year, e.g. BPVP Sidoarjo & Kemnaker RI | 2026.' }
                },
                required: ['title', 'issuer']
            }
        }
    },
    required: ['profile', 'projects', 'experiences', 'skillGroups', 'education', 'certifications']
};

try { localStorage.removeItem(GEMINI_KEY_STORAGE); } catch (_) {}

function openCVAutoFillModal() {
    try { localStorage.removeItem(GEMINI_KEY_STORAGE); } catch (_) {}
    const keyInput = document.getElementById('cv-gemini-key');
    if (keyInput) {
        keyInput.value = sessionStorage.getItem(GEMINI_KEY_STORAGE) || '';
    }
    const statusBox = document.getElementById('cvStatusBox');
    if (statusBox) statusBox.style.display = 'none';
    const previewPanel = document.getElementById('cvPreviewPanel');
    if (previewPanel) previewPanel.style.display = 'none';
    openModal('modal-cv-autofill');
}

function toggleGeminiKeyVisibility() {
    const input = document.getElementById('cv-gemini-key');
    const btn = document.getElementById('cvKeyEyeBtn');
    if (!input) return;
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';
    if (btn) btn.innerHTML = svgIcon(isPassword ? 'eye-off' : 'eye');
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
        const lines = [];
        let currentLine = [];
        let lastY = null;
        for (const item of content.items) {
            const str = item.str || '';
            const y = item.transform ? item.transform[5] : null;
            if (lastY !== null && y !== null && Math.abs(y - lastY) > 3.5) {
                if (currentLine.length) lines.push(currentLine.join(' ').replace(/\s+/g, ' ').trim());
                currentLine = [];
            }
            if (str.trim()) currentLine.push(str.trim());
            if (y !== null) lastY = y;
        }
        if (currentLine.length) lines.push(currentLine.join(' ').replace(/\s+/g, ' ').trim());
        pageTexts.push(lines.filter(Boolean).join('\n'));
    }
    return { text: pageTexts.join('\n\n'), numPages: pdf.numPages };
}

async function processSelectedCVFile(file) {
    if (!file) return;
    const check = validateUploadFile(file, 'pdf');
    if (!check.ok) {
        showToast(check.error, true);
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
            meta.textContent = `Ukuran: ${sizeKB} KB · ${selectedCVPages} halaman terdeteksi · Siap diekstrak`;
        }
    } catch (err) {
        console.warn('PDF.js extraction warning:', err);
        selectedCVText = '';
        selectedCVPages = 0;
        if (meta) meta.textContent = `Ukuran: ${sizeKB} KB · Siap dianalisis`;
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

function normalizeExtractedOutput(parsed) {
    if (!parsed || typeof parsed !== 'object') return parsed;
    if (Array.isArray(parsed.skillGroups) && !parsed.skills) {
        const skillsObj = {};
        parsed.skillGroups.forEach(g => {
            if (g && g.category && Array.isArray(g.items) && g.items.length) {
                skillsObj[g.category.trim()] = g.items.map(s => String(s).trim()).filter(Boolean);
            }
        });
        parsed.skills = skillsObj;
    }
    return parsed;
}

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
    return normalizeExtractedOutput(JSON.parse(cleaned));
}

function toTitleCaseName(str) {
    const s = String(str || '').trim();
    if (!s) return '';
    if (s === s.toUpperCase() && /[A-Z]/.test(s)) {
        return s.toLowerCase().replace(/\b[a-z]/g, ch => ch.toUpperCase());
    }
    return s;
}

function parseCVTextLocally(rawText) {
    const base = JSON.parse(JSON.stringify(defaultData));
    const lines = String(rawText || '')
        .split('\n')
        .map(l => l.replace(/\s+/g, ' ').trim())
        .filter(line => line && !/^Page\s+\d+\s+of\s+\d+$/i.test(line));

    if (!lines.length) return base;

    const fullText = lines.join('\n');
    const githubMatch = fullText.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/([A-Za-z0-9_.-]+)/i);
    const githubUrl = githubMatch ? `https://github.com/${githubMatch[1].replace(/\.$/, '')}` : (dataCache.profile?.githubUrl || '');

    // 1. Partition lines into sections by ATS CV & LinkedIn PDF heading keywords
    const sectionHeadingPatterns = [
        { key: 'summary', rx: /^(?:professional\s+summary|executive\s+summary|summary|profile|about(?:\s+me)?|tentang\s+saya|ringkasan(?:\s+profil)?|profil(?:\s+singkat)?)$/i },
        { key: 'projects', rx: /^(?:project\s+experiences?|projects?|featured\s+projects?|academic\s+projects?|technical\s+projects?|key\s+projects?|selected\s+projects?|proyek(?:\s+unggulan|\s+akademik)?|pengalaman\s+proyek)$/i },
        { key: 'org_experience', rx: /^(?:organizational\s+experiences?|organization\s+experiences?|organizations?|leadership\s+experiences?|leadership(?:\s+&\s+activities)?|volunteering|volunteer\s+experiences?|pengalaman\s+organisasi|organisasi)$/i },
        { key: 'work_experience', rx: /^(?:work\s+experiences?|professional\s+experiences?|experiences?|internship\s+experiences?|employment\s+history|pengalaman\s+kerja|pengalaman\s+profesional|pengalaman\s+magang|pengalaman)$/i },
        { key: 'education', rx: /^(?:educations?|academic\s+background|academic\s+qualifications?|pendidikan|riwayat\s+pendidikan)$/i },
        { key: 'certifications', rx: /^(?:trainings?\s+&\s+certifications?|certifications?\s+&\s+trainings?|certifications?|certificates?|licenses?\s+&\s+certifications?|courses?\s+&\s+certifications?|honors?\s+&\s+awards?|awards?\s+&\s+certifications?|sertifikasi(?:\s+&\s+pelatihan)?|pelatihan(?:\s+&\s+sertifikasi)?|penghargaan)$/i },
        { key: 'skills', rx: /^(?:skills?|technical\s+skills?|skills?\s+&\s+competencies|core\s+competencies|competencies|tools?\s+&\s+technologies|top\s+skills?|keahlian(?:\s+&\s+kemampuan)?|kemampuan)$/i },
        { key: 'languages', rx: /^(?:languages?|bahasa)$/i }
    ];

    const sections = {
        header: [],
        summary: [],
        projects: [],
        work_experience: [],
        org_experience: [],
        education: [],
        certifications: [],
        skills: [],
        languages: []
    };
    let currentSec = 'header';

    for (const line of lines) {
        const cleanHeader = line.replace(/[:\-–—|•●*#]+$/g, '').trim();
        let matchedKey = null;
        if (cleanHeader.length <= 48) {
            for (const pat of sectionHeadingPatterns) {
                if (pat.rx.test(cleanHeader)) {
                    matchedKey = pat.key;
                    break;
                }
            }
        }
        if (matchedKey) {
            currentSec = matchedKey;
        } else {
            sections[currentSec].push(line);
        }
    }

    // 2. Extract Candidate Name, Contact Line, and Intro Summary (even without a SUMMARY heading)
    let rawName = '';
    const headerSummaryLines = [];
    let detectedRole = '';

    for (let i = 0; i < sections.header.length; i++) {
        const l = sections.header[i];
        const isContactLine = /@|\+\d{2}[\s\d-]{7,}|linkedin\.com|\|\s*linkedin\b/i.test(l);
        if (i === 0 && !isContactLine && l.length <= 55) {
            rawName = l.replace(/\|.*$/, '').trim();
            continue;
        }
        if (isContactLine) continue;
        if (!detectedRole && l.length >= 12 && l.length <= 75 && !/\.$/.test(l)) {
            detectedRole = l;
        } else {
            headerSummaryLines.push(l);
        }
    }

    const candidateName = toTitleCaseName(rawName) || dataCache.profile?.name || base.profile.name;
    const rawSummaryText = (sections.summary.length ? sections.summary : headerSummaryLines).join(' ').replace(/\s+/g, ' ').trim();

    const boldKeywords = str => String(str || '').replace(
        /\b(Politeknik Elektronika Negeri Surabaya(?:\s*\(PENS\))?|PENS|Computer Engineering|Teknik Komputer|Internet of Things(?:\s*\(IoT\))?|IoT(?:\s+development)?|Embedded Systems?|Machine Learning|front-end web development|ESP32|Firebase Realtime Database|C\/C\+\+)\b/gi,
        '**$1**'
    );

    const gpaMatch = fullText.match(/(?:GPA|IPK|Cumulative\s+GPA)\s*[:=]?\s*([0-4]\.\d{1,2}(?:\s*\/\s*4\.00?)?)/i);
    const extractedGpa = gpaMatch
        ? (gpaMatch[1].includes('/') ? gpaMatch[1].replace(/\s+/g, ' ') : `${gpaMatch[1]} / 4.00`)
        : '3.64 / 4.00';

    const curProfile = dataCache.profile || base.profile;
    const isEnglishCV = /\b(graduate|hands-on|experience|education|skills|present|developed|supported|maintained)\b/i.test(fullText);

    let subtitleEn = curProfile.subtitle?.en || base.profile.subtitle.en;
    let subtitleId = curProfile.subtitle?.id || base.profile.subtitle.id;
    if (rawSummaryText) {
        if (isEnglishCV) {
            subtitleEn = boldKeywords(rawSummaryText);
            // Generate clean Indonesian counterpart from key phrases if CV is in English
            subtitleId = boldKeywords(
                rawSummaryText
                    .replace(/^Computer Engineering graduate/i, 'Lulusan Teknik Komputer')
                    .replace(/\bfrom Politeknik Elektronika Negeri Surabaya\b/i, 'dari Politeknik Elektronika Negeri Surabaya')
                    .replace(/\bwith hands-on experience in\b/i, 'dengan pengalaman praktis di bidang')
                    .replace(/\band technical equipment maintenance\./i, 'serta pemeliharaan perangkat teknis.')
                    .replace(/\bSkilled in\b/i, 'Terampil dalam')
                    .replace(/\bsensor integration,\s*and\s*C\/C\+\+\s*programming,/i, 'integrasi sensor, dan pemrograman C/C++,')
                    .replace(/\bwith project experience in solar energy monitoring and load optimization\./i, 'dengan pengalaman proyek pada sistem pemantauan energi surya dan optimasi beban.')
                    .replace(/\bPassionate about learning new technologies and developing practical, reliable solutions to technical challenges\./i, 'Antusias mempelajari teknologi baru dan mengembangkan solusi praktis serta andal untuk tantangan teknis.')
            );
        } else {
            subtitleId = boldKeywords(rawSummaryText);
            subtitleEn = boldKeywords(rawSummaryText);
        }
    }

    if (!detectedRole) {
        if (/front-end|fullstack/i.test(fullText) && /embedded|iot/i.test(fullText)) {
            detectedRole = 'Computer Engineering | Embedded Systems, IoT & Web Development';
        } else {
            detectedRole = curProfile.cardRole?.en || base.profile.cardRole.en;
        }
    }

    // 3. Date Regex covering "Oct 2026 — Present", "Jan — Jun 2025", "Jan 2025 — Jun 2025", "2022 — 2026"
    const monthPat = '(?:Jan(?:uary|uari)?|Feb(?:ruary|ruari)?|Mar(?:ch|et)?|Apr(?:il)?|May|Mei|Jun(?:e|i)?|Jul(?:y|i)?|Aug(?:ust)?|Agu(?:stus)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Okt(?:ober)?|Nov(?:ember)?|Dec(?:ember)?|Des(?:ember)?)';
    const expDateRx = new RegExp(
        `((?:${monthPat}\\.?\\s+(?:20\\d{2}\\s*)?[–—-]\\s*(?:Present|Current|Now|Sekarang|${monthPat}\\.?\\s+20\\d{2}|20\\d{2}))|(?:\\b20\\d{2}\\s*[–—-]\\s*(?:Present|Current|Now|Sekarang|20\\d{2})\\b))`,
        'i'
    );
    const bulletRx = /^[•●▪▸\-*]\s*/;

    // 4. Parse Work Experience & Organizational Experience
    function parseExperienceBlock(blockLines, defaultCategory) {
        const list = [];
        let cur = null;

        for (let i = 0; i < blockLines.length; i++) {
            const line = blockLines[i];
            const isBullet = /^[•●▪▸\-*]\s+/.test(line);
            const dMatch = line.match(expDateRx);

            if (dMatch && !isBullet) {
                if (cur && (cur.role || cur.company)) list.push(cur);
                const dateStr = dMatch[1].replace(/\s+/g, ' ').trim();
                const beforeDate = line.slice(0, dMatch.index).replace(/^[\s|–—,-]+|[\s|–—,-]+$/g, '').trim();
                const afterDate = line.slice(dMatch.index + dMatch[0].length).replace(/^[\s|–—,-]+|[\s|–—,-]+$/g, '').trim();
                const headerRest = (beforeDate + (afterDate ? ' ' + afterDate : '')).trim();

                let role = '';
                let company = '';

                if (headerRest.includes('|')) {
                    const parts = headerRest.split('|').map(p => p.trim()).filter(Boolean);
                    role = parts[0] || '';
                    company = parts.slice(1).join(' | ') || '';
                } else if (headerRest) {
                    role = headerRest;
                    const nextLine = blockLines[i + 1];
                    if (nextLine && !expDateRx.test(nextLine) && !/^[•●▪▸\-*]\s+/.test(nextLine) && nextLine.length <= 95) {
                        company = nextLine.trim();
                        i++;
                    }
                }

                cur = {
                    category: defaultCategory,
                    role: role || 'Engineer',
                    company: company || role,
                    date: dateStr,
                    bullets: []
                };
            } else if (cur) {
                if (isBullet) {
                    const cleanB = line.replace(bulletRx, '').trim();
                    if (cleanB) cur.bullets.push(cleanB);
                } else if (cur.bullets.length > 0) {
                    // Wrapped line continuation of the previous bullet
                    cur.bullets[cur.bullets.length - 1] += ' ' + line.trim();
                } else if (!cur.company || cur.company === cur.role) {
                    cur.company = line.trim();
                } else {
                    cur.bullets.push(line.trim());
                }
            }
        }
        if (cur && (cur.role || cur.company)) list.push(cur);
        return list;
    }

    const parsedWorkExp = parseExperienceBlock(sections.work_experience, 'Work Experience');
    const parsedOrgExp = parseExperienceBlock(sections.org_experience, 'Organizational');
    const parsedExperiences = [...parsedWorkExp, ...parsedOrgExp];

    // 5. Parse Project Experience / Projects
    const parsedProjects = [];
    let currentProj = null;

    for (let i = 0; i < sections.projects.length; i++) {
        const line = sections.projects[i];
        const isBullet = /^[•●▪▸\-*]\s+/.test(line);
        const isTechStackLine = /^(?:tech\s*stack|technologies|tools|stack)\s*[:=-]/i.test(line);
        const dMatch = line.match(expDateRx);

        if (!isBullet && !isTechStackLine && (dMatch || !currentProj)) {
            if (currentProj && currentProj.title) parsedProjects.push(currentProj);
            let rawTitle = dMatch ? line.replace(dMatch[0], '').trim() : line.trim();
            rawTitle = rawTitle.replace(/^[\s|–—,-]+|[\s|–—,-]+$/g, '').trim();

            let badge = 'Featured Project';
            const parenMatch = rawTitle.match(/\(([^)]*(?:Project|Capstone|Thesis|Tugas Akhir|R&D|IoT)[^)]*)\)/i);
            if (parenMatch) {
                badge = parenMatch[1].trim();
            } else if (dMatch) {
                badge = dMatch[1].trim();
            }

            currentProj = {
                badge,
                title: rawTitle,
                bullets: [],
                desc: '',
                tech: [],
                demo: '',
                github: ''
            };
        } else if (currentProj) {
            if (isTechStackLine) {
                const techStr = line.replace(/^(?:tech\s*stack|technologies|tools|stack)\s*[:=-]\s*/i, '').trim();
                currentProj.tech = techStr.split(/[,·•;|]/).map(t => t.trim()).filter(Boolean);
            } else if (isBullet) {
                const cleanB = line.replace(bulletRx, '').trim();
                if (cleanB) currentProj.bullets.push(cleanB);
            } else if (currentProj.bullets.length > 0) {
                currentProj.bullets[currentProj.bullets.length - 1] += ' ' + line.trim();
            } else if (line.length > 10) {
                currentProj.bullets.push(line.trim());
            }
        }
    }
    if (currentProj && currentProj.title) parsedProjects.push(currentProj);

    const knownTechRx = /\b(ESP32|STM32|Arduino(?:\s+IDE)?|Firebase(?:\s+RTDB|\s+Realtime\s+Database)?|Machine Learning|Python|C\+\+|C\s*\/\s*C\+\+|IoT|MQTT|LoRa|Sensor|AWOS|LLWAS|Weather Radar|Web Dashboard)\b/gi;
    parsedProjects.forEach(pr => {
        pr.desc = pr.bullets.join(' ');
        delete pr.bullets;
        if (!pr.tech.length) {
            const matches = [...new Set(((pr.title + ' ' + pr.desc).match(knownTechRx) || []).map(m => m.trim()))];
            pr.tech = matches.length ? matches : ['IoT', 'Embedded Systems'];
        }
    });

    // 6. Parse Education (Supports both "Degree | GPA  Date \n Institution" and "Institution \n Degree")
    const parsedEducation = [];
    let currentEdu = null;
    const instRx = /\b(Politeknik|Polytechnic|Universitas|University|Institut|Institute|SMK|SMA|School|College)\b/i;
    const degreeRx = /\b(Bachelor|Master|Associate|Diploma|Sarjana|D4|D3|S1|S2|S\.Tr|B\.Sc|B\.Eng|Teknik\s+Komputer)\b/i;

    for (let i = 0; i < sections.education.length; i++) {
        const line = sections.education[i];
        const isBullet = /^[•●▪▸\-*]\s+/.test(line);
        const dMatch = line.match(expDateRx);

        if (!isBullet && (dMatch || (!currentEdu && (instRx.test(line) || degreeRx.test(line))))) {
            if (currentEdu && (currentEdu.inst || currentEdu.degree)) parsedEducation.push(currentEdu);
            const period = dMatch ? dMatch[1].trim() : '';
            let rest = dMatch ? line.replace(dMatch[0], '').trim() : line.trim();

            let grade = '';
            const gMatch = rest.match(/\|?\s*((?:GPA|IPK|Grade|Nilai(?:\s+Rata-rata)?)\s*[:=]?\s*[0-9.]+\s*(?:\/\s*[0-9.]+)?)/i);
            if (gMatch) {
                grade = gMatch[1].trim();
                rest = rest.replace(gMatch[0], '').trim();
            }
            rest = rest.replace(/^[\s|–—,-]+|[\s|–—,-]+$/g, '').trim();

            currentEdu = {
                inst: '',
                degree: '',
                period: period || '2022 – 2026',
                grade: grade || '',
                descLines: []
            };

            if (degreeRx.test(rest) && !instRx.test(rest)) {
                currentEdu.degree = rest;
            } else {
                currentEdu.inst = rest;
            }
        } else if (currentEdu) {
            if (!isBullet && !currentEdu.inst && instRx.test(line)) {
                currentEdu.inst = line.trim();
            } else if (!isBullet && !currentEdu.degree && degreeRx.test(line)) {
                currentEdu.degree = line.trim();
            } else if (isBullet) {
                const cleanB = line.replace(bulletRx, '').trim();
                if (cleanB) currentEdu.descLines.push(cleanB);
            } else if (currentEdu.descLines.length > 0) {
                currentEdu.descLines[currentEdu.descLines.length - 1] += ' ' + line.trim();
            } else if (!currentEdu.inst) {
                currentEdu.inst = line.trim();
            } else if (!currentEdu.degree) {
                currentEdu.degree = line.trim();
            } else {
                currentEdu.descLines.push(line.trim());
            }
        }
    }
    if (currentEdu && (currentEdu.inst || currentEdu.degree)) parsedEducation.push(currentEdu);
    parsedEducation.forEach(ed => {
        if (!ed.inst && ed.degree) ed.inst = ed.degree;
        if (!ed.grade) ed.grade = `GPA: ${extractedGpa}`;
        ed.desc = (ed.descLines || []).join('\n');
        delete ed.descLines;
    });

    // 7. Parse Training & Certifications (handles multi-line wrapping and '|' separators)
    const mergedCertLines = [];
    for (const line of sections.certifications) {
        const clean = line.replace(bulletRx, '').trim();
        if (!clean) continue;
        if (mergedCertLines.length > 0 && !clean.includes('|') && !/\b20\d{2}$/.test(mergedCertLines[mergedCertLines.length - 1])) {
            mergedCertLines[mergedCertLines.length - 1] += ' ' + clean;
        } else {
            mergedCertLines.push(clean);
        }
    }

    const parsedCerts = [];
    for (const line of mergedCertLines) {
        if (line.length < 5) continue;
        if (line.includes('|')) {
            const parts = line.split('|').map(p => p.trim()).filter(Boolean);
            parsedCerts.push({
                title: parts[0],
                issuer: parts.slice(1).join(' | ') || 'Certified'
            });
        } else if (line.includes(' - ') || line.includes(' – ') || line.includes(' — ')) {
            const parts = line.split(/\s+[–—-]\s+/).map(p => p.trim()).filter(Boolean);
            parsedCerts.push({
                title: parts[0],
                issuer: parts.slice(1).join(' | ') || 'Certified'
            });
        } else {
            const yearMatch = line.match(/\b(20\d{2})\b/);
            parsedCerts.push({
                title: line,
                issuer: yearMatch ? `Issued ${yearMatch[1]}` : 'Certification & Training'
            });
        }
    }

    // 8. Parse Skills Dynamically (Preserves CV categories like "Embedded Systems & IoT", "Programming Language & Tools", "Languages")
    const parsedSkills = {};
    const mergedSkillLines = [];

    for (const line of sections.skills) {
        const clean = line.replace(bulletRx, '').trim();
        if (!clean) continue;
        // If line has no colon ':' and there is a previous line with ':', it's a wrapped continuation (e.g. "Firebase \n Realtime Database · UART")
        if (!clean.includes(':') && mergedSkillLines.length > 0 && mergedSkillLines[mergedSkillLines.length - 1].includes(':')) {
            mergedSkillLines[mergedSkillLines.length - 1] += ' ' + clean;
        } else {
            mergedSkillLines.push(clean);
        }
    }

    // Also include standalone Languages section if present (e.g. from LinkedIn PDF)
    if (sections.languages.length) {
        mergedSkillLines.push('Languages: ' + sections.languages.join(' · '));
    }

    const uncategorizedSkills = [];
    for (const line of mergedSkillLines) {
        if (line.includes(':')) {
            const colonIdx = line.indexOf(':');
            const catName = line.slice(0, colonIdx).trim();
            const restStr = line.slice(colonIdx + 1).trim();
            const items = restStr
                .split(/[\u00B7•●▪,;|\u2022\u2219]/)
                .map(s => s.trim())
                .filter(s => s && s.length >= 1 && s.length <= 50);
            if (catName && items.length) {
                if (!parsedSkills[catName]) parsedSkills[catName] = [];
                items.forEach(item => {
                    if (!parsedSkills[catName].some(ex => ex.toLowerCase() === item.toLowerCase())) {
                        parsedSkills[catName].push(item);
                    }
                });
            }
        } else {
            line.split(/[\u00B7•●▪,;|\u2022\u2219]/).forEach(tok => {
                const s = tok.trim();
                if (s && s.length >= 1 && s.length <= 45) uncategorizedSkills.push(s);
            });
        }
    }

    if (uncategorizedSkills.length) {
        uncategorizedSkills.forEach(sk => {
            let cat = 'Programming Language & Tools';
            if (/esp32|stm32|arduino|sensor|uart|i2c|spi|iot|firebase|embedded|hardware|pcb|cloud|telemetry/i.test(sk)) {
                cat = 'Embedded Systems & IoT';
            } else if (/english|indonesian|bahasa|mandarin|japanese|native|intermediate|fluent/i.test(sk)) {
                cat = 'Languages';
            } else if (/leadership|team|speaking|communication|problem|management|strategic/i.test(sk)) {
                cat = 'Leadership & Soft Skills';
            }
            if (!parsedSkills[cat]) parsedSkills[cat] = [];
            if (!parsedSkills[cat].some(ex => ex.toLowerCase() === sk.toLowerCase())) {
                parsedSkills[cat].push(sk);
            }
        });
    }

    const totalExtractedSkills = Object.values(parsedSkills).reduce((a, b) => a + b.length, 0);

    // Build dynamic 4 quick stats from the extracted CV content
    const orgHighlight = parsedOrgExp[0]?.role || 'Head of HMCE';
    const orgSub = parsedOrgExp[0]?.date ? `HMCE ${parsedOrgExp[0].date}` : 'HMCE 2025–2026';
    const workCount = parsedWorkExp.length;
    const certCount = parsedCerts.length;

    return {
        profile: {
            name: candidateName,
            githubUrl,
            cardRole: {
                id: detectedRole,
                en: detectedRole
            },
            subtitle: {
                id: subtitleId,
                en: subtitleEn
            },
            stats: [
                { value: extractedGpa, id: 'IPK / GPA (PENS)', en: 'GPA (PENS)' },
                { value: workCount ? `${workCount} Peran` : '1+ Tahun', id: 'Pengalaman Kerja & Industri', en: 'Industry & Tech Experience' },
                { value: orgHighlight.length <= 16 ? orgHighlight : 'Head of HMCE', id: orgSub, en: orgSub },
                { value: certCount ? `${certCount} Sertifikasi` : 'K3 & IBM AI', id: 'Sertifikasi & Pelatihan', en: 'Certifications & Training' }
            ]
        },
        projects: parsedProjects,
        experiences: parsedExperiences,
        skills: totalExtractedSkills > 0 ? parsedSkills : base.skills,
        education: parsedEducation,
        certifications: parsedCerts
    };
}

async function handleAnalyzeCV() {
    const keyInput = document.getElementById('cv-gemini-key');
    const apiKey = keyInput ? keyInput.value.trim() : '';
    const pastedText = (document.getElementById('cv-raw-text-input')?.value || '').trim();
    const isTextMode = activeCVSourceMode === 'text';

    if (isTextMode) {
        if (!pastedText) {
            setCVStatus('Tempelkan (Paste) teks dari profil LinkedIn atau CV Anda terlebih dahulu.', true, false);
            showToast('Teks profil LinkedIn / CV masih kosong.', true);
            return;
        }
    } else if (!selectedCVFile || !selectedCVDataUrl) {
        setCVStatus('Pilih atau tarik file PDF CV / LinkedIn Anda terlebih dahulu.', true, false);
        showToast('Pilih file PDF terlebih dahulu.', true);
        return;
    }

    const sourceText = isTextMode ? pastedText : selectedCVText;

    if (apiKey) {
        sessionStorage.setItem(GEMINI_KEY_STORAGE, apiKey);
    } else {
        sessionStorage.removeItem(GEMINI_KEY_STORAGE);
    }

    const analyzeBtn = document.getElementById('cvAnalyzeBtn');
    const previewPanel = document.getElementById('cvPreviewPanel');
    if (analyzeBtn) analyzeBtn.disabled = true;
    if (previewPanel) previewPanel.style.display = 'none';

    if (!apiKey) {
        setCVStatus('Mengekstrak seluruh section dengan Smart Parser Lokal...', false, true);
        try {
            extractedCVResult = parseCVTextLocally(sourceText);
            setCVStatus('Ekstraksi selesai! Seluruh bagian berhasil dideteksi. Periksa pratinjau di bawah.', false, false);
            renderCVPreview(extractedCVResult);
        } catch (err) {
            setCVStatus('Gagal membaca struktur teks: ' + err.message, true, false);
        } finally {
            if (analyzeBtn) analyzeBtn.disabled = false;
        }
        return;
    }

    setCVStatus('Menganalisis dokumen CV / LinkedIn dengan Gemini 4 Hydrogen...', false, true);

    try {
        const promptText = [
            'You are an expert bilingual (Indonesian & English) technical portfolio data extractor.',
            'Analyze the provided CV / LinkedIn profile (which may be written in Indonesian, English, or a mix of both).',
            'Extract all relevant information into the required JSON schema:',
            '1. For profile.subtitle, profile.cardRole, and profile.stats, always provide BOTH Indonesian (id) and English (en) versions.',
            '2. For experiences, set category to "Work Experience" for professional/internship roles and "Organizational" for organizational/leadership/volunteer roles.',
            '3. For skillGroups, dynamically preserve the exact skill categories present in the CV/LinkedIn (e.g. "Embedded Systems & IoT", "Programming Language & Tools", "Languages").',
            sourceText ? `\nExtracted text layer for reference:\n${sourceText.slice(0, 28000)}` : ''
        ].join('\n');

        const inputBlocks = [];
        if (!isTextMode && selectedCVDataUrl) {
            const base64Pdf = selectedCVDataUrl.split(',')[1] || '';
            if (base64Pdf) {
                inputBlocks.push({
                    type: 'document',
                    data: base64Pdf,
                    mime_type: 'application/pdf'
                });
            }
        }
        inputBlocks.push({
            type: 'text',
            text: promptText
        });

        const endpoint = 'https://generativelanguage.googleapis.com/v1beta/interactions';
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': apiKey
            },
            body: JSON.stringify({
                model: 'gemini-4-hydrogen',
                input: inputBlocks,
                response_format: {
                    type: 'text',
                    mime_type: 'application/json',
                    schema: CV_EXTRACTION_SCHEMA
                }
            })
        });

        if (!response.ok) {
            const errJson = await response.json().catch(() => ({}));
            const errObj = Array.isArray(errJson) ? errJson[0]?.error : errJson?.error;
            const errMsg = (errObj && errObj.message) || `HTTP ${response.status}`;
            throw new Error(errMsg);
        }

        const respData = await response.json();
        extractedCVResult = parseInteractionOutputJson(respData);
        setCVStatus('Ekstraksi dengan Gemini AI selesai! Periksa pratinjau di bawah sebelum menerapkan.', false, false);
        renderCVPreview(extractedCVResult);
    } catch (err) {
        console.warn('Gemini API error, falling back to Smart Local Parser:', err);
        if (sourceText && sourceText.trim()) {
            extractedCVResult = parseCVTextLocally(sourceText);
            setCVStatus(`Diekstrak dengan Smart Parser Lokal (${err.message}). Silakan tinjau hasil lengkapnya di bawah!`, false, false);
            renderCVPreview(extractedCVResult);
            showToast('Berhasil diekstrak dengan Smart Parser Lokal.');
        } else {
            setCVStatus('Gagal menganalisis: ' + err.message, true, false);
            showToast('Gagal menganalisis data.', true);
        }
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
    const workCount = experiences.filter(e => !/org/i.test(e.category || '')).length;
    const orgCount = experiences.filter(e => /org/i.test(e.category || '')).length;
    const education = Array.isArray(data.education) ? data.education : [];
    const certifications = Array.isArray(data.certifications) ? data.certifications : [];
    const skills = data.skills || {};
    const skillCatNames = Object.keys(skills);
    const totalSkills = Object.values(skills).reduce((acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0), 0);
    const updateCvBtnChecked = document.getElementById('cv-update-download-btn')?.checked && activeCVSourceMode === 'pdf';

    const cards = [
        {
            id: 'chk-cv-profile',
            title: 'Profil & Beranda (Auto-Bilingual ID + EN)',
            badge: p.name ? 'Terdeteksi' : 'Kosong',
            checked: Boolean(p.name),
            summary: p.name
                ? `<strong>${esc(p.name)}</strong> — ${esc((p.cardRole && p.cardRole.en) || '')}<br>${esc(((p.subtitle && p.subtitle.en) || '').replace(/\*\*/g, '').slice(0, 155))}...`
                : 'Tidak ada data profil yang terdeteksi.'
        },
        {
            id: 'chk-cv-experiences',
            title: 'Work & Organizational Experience',
            badge: `${workCount} Work · ${orgCount} Org`,
            checked: experiences.length > 0,
            summary: experiences.length
                ? experiences.map(e => `• [${esc(e.category || 'Work')}] <strong>${esc(e.role)}</strong> — ${esc(e.company)} (${esc(e.date)})`).join('<br>')
                : 'Tidak ada pengalaman yang ditemukan.'
        },
        {
            id: 'chk-cv-projects',
            title: 'Project Experience / Proyek Unggulan',
            badge: `${projects.length} item`,
            checked: projects.length > 0,
            summary: projects.length
                ? projects.map(pr => `• <strong>${esc(pr.title)}</strong> [${esc((pr.tech || []).join(', '))}]`).join('<br>')
                : 'Tidak ada proyek spesifik yang ditemukan (biarkan tidak dicentang agar proyek lama tetap aman).'
        },
        {
            id: 'chk-cv-skills',
            title: `Keahlian & Kemampuan (${skillCatNames.length} Kategori Dinamis)`,
            badge: `${totalSkills} skill`,
            checked: totalSkills > 0,
            summary: totalSkills
                ? skillCatNames.map(cat => `• <strong>${esc(cat)}:</strong> ${esc((skills[cat] || []).join(', '))}`).join('<br>')
                : 'Tidak ada daftar skill yang terdeteksi.'
        },
        {
            id: 'chk-cv-education',
            title: 'Pendidikan, Courseworks & Awards',
            badge: `${education.length} item`,
            checked: education.length > 0,
            summary: education.length
                ? education.map(ed => `• <strong>${esc(ed.inst)}</strong> — ${esc(ed.degree)} (${esc(ed.grade)})`).join('<br>')
                : 'Tidak ada riwayat pendidikan yang terdeteksi.'
        },
        {
            id: 'chk-cv-certifications',
            title: 'Training & Certifications',
            badge: `${certifications.length} item`,
            checked: certifications.length > 0,
            summary: certifications.length
                ? certifications.map(c => `• <strong>${esc(c.title)}</strong> (${esc(c.issuer)})`).join('<br>')
                : 'Tidak ada sertifikasi yang terdeteksi.'
        }
    ];

    if (activeCVSourceMode === 'pdf' && selectedCVFile) {
        cards.push({
            id: 'chk-cv-download-file',
            title: 'Tombol "Download CV" di Halaman Utama',
            badge: `${(selectedCVFile.size / 1024).toFixed(0)} KB PDF`,
            checked: Boolean(updateCvBtnChecked && selectedCVDataUrl),
            summary: `Perbarui file unduhan tombol <strong>Download CV</strong> dengan <code>${esc(selectedCVFile.name)}</code>`
        });
    }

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
    if (!requireAdminSession()) return;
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

    // 2. Experiences (Work Experience + Organizational)
    if (check('chk-cv-experiences') && Array.isArray(extractedCVResult.experiences) && extractedCVResult.experiences.length) {
        const mapped = extractedCVResult.experiences.map((item, idx) => ({
            id: nowBase + idx,
            category: (item.category || 'Work Experience').trim(),
            role: (item.role || '').trim(),
            company: (item.company || '').trim(),
            date: (item.date || '').trim(),
            bullets: Array.isArray(item.bullets) ? item.bullets.map(b => String(b).trim()).filter(Boolean) : []
        })).filter(i => i.role || i.company);

        if (isMerge) {
            const existing = dataCache.experiences || [];
            const uniqueNew = mapped.filter(n => !existing.some(ex => tVal(ex.role).toLowerCase() === n.role.toLowerCase() && tVal(ex.company).toLowerCase() === n.company.toLowerCase()));
            dataCache.experiences = [...uniqueNew, ...existing];
        } else {
            dataCache.experiences = mapped;
        }
        activeExpFilter = '__ALL__';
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
            const uniqueNew = mapped.filter(n => !existing.some(ex => tVal(ex.title).toLowerCase() === n.title.toLowerCase()));
            dataCache.projects = [...uniqueNew, ...existing];
        } else {
            dataCache.projects = mapped;
        }
        persistSection('projects');
        renderProjects();
        updatedSections.push('Proyek');
    }

    // 4. Skills (Dynamic Auto-Add Categories)
    if (check('chk-cv-skills') && extractedCVResult.skills) {
        const incomingCategories = Object.keys(extractedCVResult.skills);
        const nextSkills = isMerge ? JSON.parse(JSON.stringify(dataCache.skills || {})) : {};
        incomingCategories.forEach(cat => {
            const incoming = Array.isArray(extractedCVResult.skills[cat])
                ? extractedCVResult.skills[cat].map(s => String(s).trim()).filter(Boolean)
                : [];
            if (!incoming.length) return;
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
            const uniqueNew = mapped.filter(n => !existing.some(ex => tVal(ex.inst).toLowerCase() === n.inst.toLowerCase()));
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
            const uniqueNew = mapped.filter(n => !existing.some(ex => tVal(ex.title).toLowerCase() === n.title.toLowerCase()));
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
        showToast(`Portofolio diperbarui (${updatedSections.join(', ')}).`);
    } else {
        showToast('Tidak ada bagian yang dipilih untuk diperbarui.', true);
    }
}
