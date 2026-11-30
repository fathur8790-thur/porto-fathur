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
