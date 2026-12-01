        // Render functions (all user text passed through esc())
        // ---------------------------------------------------------------
        function renderSection(key) {
            if (key === 'projects') renderProjects();
            else if (key === 'docs') renderDocs();
            else if (key === 'experiences') renderExperiences();
            else if (key === 'skills') renderSkills();
            else if (key === 'education') renderEducation();
            else if (key === 'certifications') renderCertifications();
            else if (key === 'profile') renderProfile();
        }

        function renderAll() { Object.keys(defaultData).forEach(renderSection); }

        function renderProjects() {
            const list = dataCache.projects || [];
            document.getElementById('projects-container').innerHTML = list.map(item => {
                const demoUrl = safeUrl(item.demo);
                const githubUrl = safeUrl(item.github);
                const techList = Array.isArray(item.tech) ? item.tech : [];
                return `
                <div class="project-card">
                    <div class="card-actions">
                        <button class="btn-icon-item btn-edit-item" onclick="openEditModal('project', ${Number(item.id)})" title="Edit"><i class="fa-solid fa-pen"></i></button>
                        <button class="btn-icon-item btn-del-item" onclick="deleteItem('projects', ${Number(item.id)})" title="Hapus"><i class="fa-solid fa-trash"></i></button>
                    </div>
                    <div>
                        <span class="project-badge">${esc(item.badge)}</span>
                        <h3 class="project-title">${esc(item.title)}</h3>
                        <p class="project-desc">${esc(item.desc)}</p>
                    </div>
                    <div class="tech-stack">${techList.map(t => `<span class="tech-pill">${esc(t)}</span>`).join('')}</div>
                    ${(demoUrl || githubUrl) ? `<div class="project-links">
                        ${demoUrl ? `<a href="${esc(demoUrl)}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> Demo</a>` : ''}
                        ${githubUrl ? `<a href="${esc(githubUrl)}" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> GitHub</a>` : ''}
                    </div>` : ''}
                </div>
            `;
            }).join('');
        }

        let activeDocFilter = '__ALL__';
        function renderDocs() {
            const list = dataCache.docs || [];
            const allLabel = (typeof currentLang !== 'undefined' && currentLang === 'en') ? 'All' : 'Semua';
            const categories = ['__ALL__', ...new Set(list.map(d => d.category).filter(Boolean))];
            if (activeDocFilter !== '__ALL__' && !categories.includes(activeDocFilter)) {
                activeDocFilter = '__ALL__';
            }
            document.getElementById('docs-filters').innerHTML = categories.map(c => {
                const label = c === '__ALL__' ? allLabel : c;
                return `
                <button class="filter-chip ${c === activeDocFilter ? 'active' : ''}" data-category="${esc(c)}" onclick="setDocFilter(this.dataset.category)">${esc(label)}</button>
            `;
            }).join('');

            const filtered = activeDocFilter === '__ALL__' ? list : list.filter(d => d.category === activeDocFilter);
            document.getElementById('docs-container').innerHTML = filtered.map(item => {
                const imgUrl = safeUrl(item.img, true);
                return `
                <div class="doc-card">
                    <div class="card-actions">
                        <button class="btn-icon-item btn-edit-item" onclick="openEditModal('doc', ${Number(item.id)})" title="Edit"><i class="fa-solid fa-pen"></i></button>
                        <button class="btn-icon-item btn-del-item" onclick="deleteItem('docs', ${Number(item.id)})" title="Hapus"><i class="fa-solid fa-trash"></i></button>
                    </div>
                    <div class="doc-img-box" onclick="openLightboxById(${Number(item.id)})">
                        <img src="${esc(imgUrl)}" alt="${esc(item.title)}">
                    </div>
                    <div class="doc-content">
                        <span class="doc-category">${esc(item.category)}</span>
                        <h4 class="doc-title">${esc(item.title)}</h4>
                        <p class="doc-caption">${esc(item.caption)}</p>
                    </div>
                </div>
            `;
            }).join('');
        }

        function setDocFilter(cat) { activeDocFilter = cat || '__ALL__'; renderDocs(); }

        function openLightbox(img, title, caption) {
            document.getElementById('lightbox-img').src = safeUrl(img, true);
            document.getElementById('lightbox-img').alt = title || '';
            document.getElementById('lightbox-caption').textContent = (title || '') + (caption ? ' — ' + caption : '');
            document.getElementById('lightbox').classList.add('active');
        }
        function openLightboxById(id) {
            const item = (dataCache.docs || []).find(d => d.id === Number(id));
            if (!item) return;
            openLightbox(item.img, item.title, item.caption);
        }
        function closeLightbox() { document.getElementById('lightbox').classList.remove('active'); }

        let activeExpFilter = '__ALL__';
        function inferExpCategory(item) {
            if (item && item.category) return item.category;
            const combined = `${item?.role || ''} ${item?.company || ''}`;
            if (/hmce|himpunan|bem|genbi|organisasi|organization|division|committee|volunteer|ketua|staff/i.test(combined)) {
                return 'Organizational';
            }
            return 'Work Experience';
        }

        function setExpFilter(cat) {
            activeExpFilter = cat || '__ALL__';
            renderExperiences();
        }

        function renderExperiences() {
            const list = dataCache.experiences || [];
            const allLabel = (typeof currentLang !== 'undefined' && currentLang === 'en') ? 'All' : 'Semua';
            const categories = ['__ALL__', ...new Set(list.map(inferExpCategory).filter(Boolean))];
            if (activeExpFilter !== '__ALL__' && !categories.includes(activeExpFilter)) {
                activeExpFilter = '__ALL__';
            }
            const filterContainer = document.getElementById('experience-filters');
            if (filterContainer) {
                filterContainer.innerHTML = categories.map(c => {
                    const label = c === '__ALL__' ? allLabel : c;
                    return `<button class="filter-chip ${c === activeExpFilter ? 'active' : ''}" data-category="${esc(c)}" onclick="setExpFilter(this.dataset.category)">${esc(label)}</button>`;
                }).join('');
            }

            const filtered = activeExpFilter === '__ALL__' ? list : list.filter(item => inferExpCategory(item) === activeExpFilter);
            document.getElementById('experience-container').innerHTML = filtered.map(item => {
                const bullets = Array.isArray(item.bullets) ? item.bullets : [];
                const cat = inferExpCategory(item);
                const isOrg = /org|volunteer|himpunan/i.test(cat);
                return `
                <div class="timeline-item">
                    <div class="timeline-dot"></div>
                    <div class="timeline-card">
                        <div class="card-actions">
                            <button class="btn-icon-item btn-edit-item" onclick="openEditModal('exp', ${Number(item.id)})" title="Edit"><i class="fa-solid fa-pen"></i></button>
                            <button class="btn-icon-item btn-del-item" onclick="deleteItem('experiences', ${Number(item.id)})" title="Hapus"><i class="fa-solid fa-trash"></i></button>
                        </div>
                        <div class="timeline-card-header">
                            <div><h3 class="timeline-role">${esc(item.role)}</h3><div class="timeline-company">${esc(item.company)}</div></div>
                            <div class="timeline-meta-right">
                                <span class="timeline-badge ${isOrg ? 'org' : ''}">${esc(cat)}</span>
                                <span class="timeline-date">${esc(item.date)}</span>
                            </div>
                        </div>
                        <div class="timeline-desc"><ul style="padding-left: 20px; list-style: disc;">
                            ${bullets.map(b => `<li style="margin-bottom: 4px;">${esc(b)}</li>`).join('')}
                        </ul></div>
                    </div>
                </div>
            `;
            }).join('');
        }

        function renderSkills() {
            const skillMap = dataCache.skills || {};
            const categories = Object.keys(skillMap);
            const datalist = document.getElementById('skill-category-list');
            if (datalist) {
                const defaultCats = ['Embedded Systems & IoT', 'Programming Language & Tools', 'Languages', 'Hardware & Embedded', 'IoT, Cloud & Data', 'Leadership & Soft Skills'];
                const allCats = [...new Set([...categories, ...defaultCats])];
                datalist.innerHTML = allCats.map(c => `<option value="${esc(c)}"></option>`).join('');
            }
            document.getElementById('skills-container').innerHTML = categories.map(cat => `
                <div class="skill-group">
                    <div class="skill-group-header">
                        <h3 class="skill-group-title"><i class="fa-solid fa-code-branch"></i> ${esc(cat)}</h3>
                        <button class="btn-del-skill-cat" data-cat="${esc(cat)}" onclick="deleteSkillCategory(this.dataset.cat)" title="Hapus Kategori"><i class="fa-solid fa-trash"></i></button>
                    </div>
                    <div class="skill-tags">
                        ${(skillMap[cat] || []).map(s => `
                            <span class="skill-tag">${esc(s)}
                                <span class="btn-del-tag" data-cat="${esc(cat)}" data-skill="${esc(s)}" onclick="deleteSkill(this.dataset.cat, this.dataset.skill)">&times;</span>
                            </span>
                        `).join('')}
                    </div>
                </div>
            `).join('');
        }

        function formatEduDesc(desc) {
            if (!desc) return '';
            const lines = String(desc).split('\n').map(l => l.replace(/^[•●▪▸\-*]\s*/, '').trim()).filter(Boolean);
            return lines.map(l => {
                const escaped = esc(l).replace(/^([A-Za-z\s&]+:)/, '<strong style="color:var(--text-primary);">$1</strong>');
                return `<div style="margin-top: 4px;">• ${escaped}</div>`;
            }).join('');
        }

        function renderEducation() {
            const list = dataCache.education || [];
            document.getElementById('education-container').innerHTML = list.map(item => `
                <div class="edu-card">
                    <div class="card-actions">
                        <button class="btn-icon-item btn-edit-item" onclick="openEditModal('edu', ${Number(item.id)})" title="Edit"><i class="fa-solid fa-pen"></i></button>
                        <button class="btn-icon-item btn-del-item" onclick="deleteItem('education', ${Number(item.id)})" title="Hapus"><i class="fa-solid fa-trash"></i></button>
                    </div>
                    <h3 class="edu-title">${esc(item.inst)}</h3>
                    <div class="edu-inst">${esc(item.degree)}</div>
                    <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 4px;">${esc(item.period)}</div>
                    <div class="edu-score"><i class="fa-solid fa-award"></i> ${esc(item.grade)}</div>
                    ${item.desc ? `<div style="font-size: 0.82rem; color: var(--text-secondary); margin-top: 6px; line-height: 1.55;">${formatEduDesc(item.desc)}</div>` : ''}
                </div>
            `).join('');
        }

        function renderCertifications() {
            const list = dataCache.certifications;
            document.getElementById('cert-container').innerHTML = list.map(item => `
                <div class="cert-card">
                    <div class="card-actions">
                        <button class="btn-icon-item btn-edit-item" onclick="openEditModal('cert', ${item.id})" title="Edit"><i class="fa-solid fa-pen"></i></button>
                        <button class="btn-icon-item btn-del-item" onclick="deleteItem('certifications', ${item.id})" title="Hapus"><i class="fa-solid fa-trash"></i></button>
                    </div>
                    <h3 class="cert-title">${esc(item.title)}</h3>
                    <div class="cert-issuer">${esc(item.issuer)}</div>
                </div>
            `).join('');
        }

        function richText(text) {
            // Supports simple **bold** formatting while escaping all other HTML.
            return esc(text || '').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
        }

        let activeCvBlobUrl = null;
        function dataUrlToPdfBlobUrl(dataUrl) {
            try {
                const base64Part = String(dataUrl).split(',')[1];
                if (!base64Part) return '';
                const binary = atob(base64Part);
                const bytes = new Uint8Array(binary.length);
                for (let i = 0; i < binary.length; i++) {
                    bytes[i] = binary.charCodeAt(i);
                }
                const blob = new Blob([bytes], { type: 'application/pdf' });
                return URL.createObjectURL(blob);
            } catch (err) {
                console.warn('Gagal membuat Blob URL untuk CV PDF:', err);
                return '';
            }
        }

        function renderProfile() {
            const p = dataCache.profile || {};
            const defaults = defaultData.profile;
            const badge = p.badge || defaults.badge;
            const greeting = p.greeting || defaults.greeting;
            const subtitle = p.subtitle || defaults.subtitle;
            const cardRole = p.cardRole || defaults.cardRole;
            const stats = Array.isArray(p.stats) && p.stats.length ? p.stats : defaults.stats;
            const avatarBox = document.getElementById('avatarBox');
            const validAvatar = safeUrl(p.avatarUrl, true);
            avatarBox.innerHTML = validAvatar
                ? `<img src="${esc(validAvatar)}" alt="Foto Profil" style="width:100%;height:100%;object-fit:cover;">`
                : `<i class="fa-solid fa-user-astronaut"></i>`;

            document.getElementById('heroBadgeText').textContent = badge[currentLang] || badge.id || defaults.badge[currentLang];
            document.getElementById('heroGreetingText').textContent = greeting[currentLang] || greeting.id || defaults.greeting[currentLang];
            document.getElementById('heroNameText').textContent = p.name || defaults.name;
            document.getElementById('heroSubtitleText').innerHTML = richText(subtitle[currentLang] || subtitle.id || defaults.subtitle[currentLang]);
            document.getElementById('profileCardName').textContent = p.cardName || p.name || defaults.cardName;
            document.getElementById('profileCardRole').textContent = cardRole[currentLang] || cardRole.id || defaults.cardRole[currentLang];

            document.getElementById('profileQuickStats').innerHTML = stats.slice(0, 4).map(st => `
                <div class="stat-item"><div class="val">${esc(st.value)}</div><div class="lbl">${esc(st[currentLang] || st.id || '')}</div></div>
            `).join('');

            const githubLink = document.getElementById('githubSocialLink');
            const validGithub = safeUrl(p.githubUrl);
            if (validGithub) { githubLink.href = validGithub; githubLink.style.display = 'flex'; }
            else { githubLink.style.display = 'none'; }

            const cvBtn = document.getElementById('cvDownloadBtn');
            const validCv = safeUrl(p.cvUrl, false, true);
            if (activeCvBlobUrl) {
                URL.revokeObjectURL(activeCvBlobUrl);
                activeCvBlobUrl = null;
            }
            if (validCv) {
                if (validCv.startsWith('data:application/pdf')) {
                    activeCvBlobUrl = dataUrlToPdfBlobUrl(validCv);
                    if (activeCvBlobUrl) {
                        cvBtn.href = activeCvBlobUrl;
                        cvBtn.setAttribute('download', p.cvFileName || 'CV-Fathurrahman-Firdaus.pdf');
                        cvBtn.style.display = 'inline-flex';
                    } else {
                        cvBtn.style.display = 'none';
                    }
                } else {
                    cvBtn.href = validCv;
                    cvBtn.removeAttribute('download');
                    cvBtn.style.display = 'inline-flex';
                }
            } else {
                cvBtn.style.display = 'none';
            }
        }

        function openProfileModal() {
            const p = dataCache.profile || {};
            const d = defaultData.profile;
            const badge = p.badge || d.badge;
            const greeting = p.greeting || d.greeting;
            const subtitle = p.subtitle || d.subtitle;
            const cardRole = p.cardRole || d.cardRole;
            const stats = Array.isArray(p.stats) && p.stats.length ? p.stats : d.stats;

            const avatarUrlInput = document.getElementById('pf-avatar-url');
            const avatarFileInput = document.getElementById('pf-avatar-file');
            if (avatarFileInput) avatarFileInput.value = '';
            if (p.avatarUrl && String(p.avatarUrl).startsWith('data:')) {
                avatarUrlInput.value = '';
                avatarUrlInput.dataset.existingDataUrl = p.avatarUrl;
                avatarUrlInput.placeholder = 'Foto upload tersimpan (isi URL atau pilih file baru untuk mengganti)';
            } else {
                avatarUrlInput.value = p.avatarUrl || '';
                avatarUrlInput.dataset.existingDataUrl = '';
                avatarUrlInput.placeholder = 'https://... (URL foto)';
            }

            const cvUrlInput = document.getElementById('pf-cv-url');
            const cvFileInput = document.getElementById('pf-cv-file');
            if (cvFileInput) cvFileInput.value = '';
            if (p.cvUrl && String(p.cvUrl).startsWith('data:')) {
                cvUrlInput.value = '';
                cvUrlInput.dataset.existingDataUrl = p.cvUrl;
                cvUrlInput.dataset.existingFileName = p.cvFileName || 'CV-Fathurrahman-Firdaus.pdf';
                cvUrlInput.placeholder = `File PDF tersimpan: ${p.cvFileName || 'CV.pdf'} (isi URL atau pilih PDF baru untuk mengganti)`;
            } else {
                cvUrlInput.value = p.cvUrl || '';
                cvUrlInput.dataset.existingDataUrl = '';
                cvUrlInput.dataset.existingFileName = '';
                cvUrlInput.placeholder = 'https://... (atau kosongkan jika upload file PDF)';
            }

            document.getElementById('pf-github-url').value = p.githubUrl || '';
            document.getElementById('pf-badge-id').value = badge.id || '';
            document.getElementById('pf-badge-en').value = badge.en || '';
            document.getElementById('pf-greeting-id').value = greeting.id || '';
            document.getElementById('pf-greeting-en').value = greeting.en || '';
            document.getElementById('pf-name').value = p.name || d.name;
            document.getElementById('pf-subtitle-id').value = subtitle.id || '';
            document.getElementById('pf-subtitle-en').value = subtitle.en || '';
            document.getElementById('pf-card-name').value = p.cardName || d.cardName;
            document.getElementById('pf-card-role-id').value = cardRole.id || '';
            document.getElementById('pf-card-role-en').value = cardRole.en || '';
            for (let i = 0; i < 4; i++) {
                const st = stats[i] || d.stats[i];
                document.getElementById(`pf-stat${i+1}-value`).value = st.value || '';
                document.getElementById(`pf-stat${i+1}-id`).value = st.id || '';
                document.getElementById(`pf-stat${i+1}-en`).value = st.en || '';
            }
            openModal('modal-profile');
        }

        function readFileAsDataUrlPromise(file) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = evt => resolve(evt.target.result);
                reader.onerror = err => reject(err);
                reader.readAsDataURL(file);
            });
        }

        async function handleSaveProfile(e) {
            e.preventDefault();
            const fileInput = document.getElementById('pf-avatar-file');
            const avatarUrlEl = document.getElementById('pf-avatar-url');
            const urlInput = avatarUrlEl.value.trim();
            const fallbackAvatar = avatarUrlEl.dataset.existingDataUrl || '';

            const cvFileInput = document.getElementById('pf-cv-file');
            const cvUrlEl = document.getElementById('pf-cv-url');
            const cvUrlInput = cvUrlEl.value.trim();
            const fallbackCv = cvUrlEl.dataset.existingDataUrl || '';
            const fallbackCvName = cvUrlEl.dataset.existingFileName || '';

            let finalAvatarUrl = urlInput || fallbackAvatar;
            if (fileInput && fileInput.files && fileInput.files[0]) {
                finalAvatarUrl = await readFileAsDataUrlPromise(fileInput.files[0]);
            }

            let finalCvUrl = cvUrlInput || fallbackCv;
            let finalCvFileName = cvUrlInput ? '' : fallbackCvName;
            if (cvFileInput && cvFileInput.files && cvFileInput.files[0]) {
                finalCvUrl = await readFileAsDataUrlPromise(cvFileInput.files[0]);
                finalCvFileName = cvFileInput.files[0].name;
            }

            const stats = [];
            for (let i = 1; i <= 4; i++) {
                stats.push({
                    value: document.getElementById(`pf-stat${i}-value`).value.trim(),
                    id: document.getElementById(`pf-stat${i}-id`).value.trim(),
                    en: document.getElementById(`pf-stat${i}-en`).value.trim()
                });
            }
            dataCache.profile = {
                avatarUrl: finalAvatarUrl || '',
                cvUrl: finalCvUrl || '',
                cvFileName: finalCvFileName || '',
                githubUrl: document.getElementById('pf-github-url').value.trim(),
                badge: {
                    id: document.getElementById('pf-badge-id').value.trim(),
                    en: document.getElementById('pf-badge-en').value.trim()
                },
                greeting: {
                    id: document.getElementById('pf-greeting-id').value.trim(),
                    en: document.getElementById('pf-greeting-en').value.trim()
                },
                name: document.getElementById('pf-name').value.trim(),
                subtitle: {
                    id: document.getElementById('pf-subtitle-id').value.trim(),
                    en: document.getElementById('pf-subtitle-en').value.trim()
                },
                cardName: document.getElementById('pf-card-name').value.trim(),
                cardRole: {
                    id: document.getElementById('pf-card-role-id').value.trim(),
                    en: document.getElementById('pf-card-role-en').value.trim()
                },
                stats
            };
            persistSection('profile');
            renderProfile();
            closeModal('modal-profile');
            e.target.reset();
            showToast('Profil & beranda disimpan.');
        }

        // ---------------------------------------------------------------
