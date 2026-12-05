        // Localization helpers (backward-compatible with plain strings/arrays)
        // ---------------------------------------------------------------
        function getActiveLang() {
            return (typeof currentLang !== 'undefined' && currentLang === 'id') ? 'id' : 'en';
        }

        function tVal(val) {
            if (val === undefined || val === null) return '';
            if (typeof val === 'object' && !Array.isArray(val)) {
                const lang = getActiveLang();
                const picked = val[lang] !== undefined ? val[lang] : (val.en !== undefined ? val.en : val.id);
                return typeof picked === 'string' ? picked : '';
            }
            return String(val);
        }

        function tArr(val) {
            if (Array.isArray(val)) return val;
            if (val && typeof val === 'object') {
                const lang = getActiveLang();
                const picked = val[lang] !== undefined ? val[lang] : (val.en !== undefined ? val.en : val.id);
                return Array.isArray(picked) ? picked : [];
            }
            return [];
        }

        function asList(val) {
            if (Array.isArray(val)) return val.filter(Boolean);
            if (val && typeof val === 'object' && val._empty !== true) return Object.values(val).filter(Boolean);
            return [];
        }

        // Render functions (all user text passed through esc())
        // ---------------------------------------------------------------
        function renderSection(key) {
            try {
                if (key === 'projects') renderProjects();
                else if (key === 'docs') renderDocs();
                else if (key === 'experiences') renderExperiences();
                else if (key === 'skills') renderSkills();
                else if (key === 'education') renderEducation();
                else if (key === 'certifications') renderCertifications();
                else if (key === 'profile') renderProfile();
            } catch (err) {
                console.error('Render error in section "' + key + '":', err);
            }
        }

        function renderAll() { Object.keys(defaultData).forEach(renderSection); }

        let activeProjectFilter = '__ALL__';
        function inferProjectGroup(item) {
            const raw = `${tVal(item?.badge)} ${tVal(item?.category)}`;
            if (/personal|mandiri|independent|side/i.test(raw)) return 'Personal Project';
            if (/final|tugas\s*akhir|capstone|thesis|skripsi/i.test(raw)) return 'Final Project';
            const prefix = tVal(item?.badge).split(/[·|\/]/)[0].trim();
            return prefix || 'Project';
        }

        function formatProjectGroupLabel(group) {
            const lang = getActiveLang();
            if (group === 'Final Project') return lang === 'id' ? 'Tugas Akhir' : 'Final Project';
            if (group === 'Personal Project') return lang === 'id' ? 'Proyek Mandiri' : 'Personal Project';
            return group;
        }

        function setProjectFilter(group) {
            activeProjectFilter = group || '__ALL__';
            renderProjects();
        }

        function renderProjects() {
            const list = asList(dataCache.projects);
            const lang = getActiveLang();
            const allLabel = lang === 'id' ? 'Semua' : 'All';
            const techLabel = lang === 'id' ? 'Teknologi & Stack' : 'Tech Stack';
            const visitLabel = lang === 'id' ? 'Kunjungi Website' : 'Visit Project';

            const groups = ['__ALL__', ...new Set(list.map(inferProjectGroup).filter(Boolean))];
            if (activeProjectFilter !== '__ALL__' && !groups.includes(activeProjectFilter)) {
                activeProjectFilter = '__ALL__';
            }
            const filterContainer = document.getElementById('projects-filters');
            if (filterContainer) {
                if (groups.length > 2) {
                    filterContainer.style.display = 'flex';
                    filterContainer.innerHTML = groups.map(g => {
                        const count = g === '__ALL__' ? list.length : list.filter(i => inferProjectGroup(i) === g).length;
                        const label = g === '__ALL__' ? allLabel : formatProjectGroupLabel(g);
                        return `<button class="filter-chip ${g === activeProjectFilter ? 'active' : ''}" data-category="${esc(g)}" onclick="setProjectFilter(this.dataset.category)">${esc(label)} <span class="chip-count">${count}</span></button>`;
                    }).join('');
                } else {
                    filterContainer.style.display = 'none';
                    filterContainer.innerHTML = '';
                }
            }

            const filtered = activeProjectFilter === '__ALL__' ? list : list.filter(item => inferProjectGroup(item) === activeProjectFilter);
            const emptyMsg = lang === 'id' ? 'Belum ada proyek yang ditampilkan.' : 'No projects to display yet.';
            if (!filtered.length) {
                document.getElementById('projects-container').innerHTML = `<div class="empty-section-note">${esc(emptyMsg)}</div>`;
                return;
            }

            document.getElementById('projects-container').innerHTML = filtered.map(item => {
                const demoUrl = safeUrl(item.demo);
                const githubUrl = safeUrl(item.github);
                const techList = Array.isArray(item.tech) ? item.tech : [];
                const badge = tVal(item.badge);
                const isPersonal = inferProjectGroup(item) === 'Personal Project';
                const period = tVal(item.period);
                const title = tVal(item.title);
                const descRaw = tVal(item.desc);
                const descLines = descRaw.split('\n').map(l => l.replace(/^[•●▪▸\-*]\s*/, '').trim()).filter(Boolean);
                const descHtml = descLines.length > 1
                    ? `<ul class="project-bullets">${descLines.map(l => `<li>${esc(l)}</li>`).join('')}</ul>`
                    : `<p class="project-desc">${esc(descRaw)}</p>`;
                const titleHtml = demoUrl
                    ? `<a class="project-title-link" href="${esc(demoUrl)}" target="_blank" rel="noopener noreferrer">${esc(title)}</a>`
                    : esc(title);
                return `
                <div class="project-card">
                    <div class="card-actions">
                        <button class="btn-icon-item btn-edit-item" onclick="openEditModal('project', ${Number(item.id)})" title="Edit"><i class="fa-solid fa-pen"></i></button>
                        <button class="btn-icon-item btn-del-item" onclick="deleteItem('projects', ${Number(item.id)})" title="Hapus"><i class="fa-solid fa-trash"></i></button>
                    </div>
                    <div class="project-main">
                        <div class="project-meta-top">
                            <span class="project-badge ${isPersonal ? 'personal' : ''}">${esc(badge)}</span>
                            ${period ? `<span class="project-period"><i class="fa-regular fa-calendar"></i> ${esc(period)}</span>` : ''}
                        </div>
                        <h3 class="project-title">${titleHtml}</h3>
                        ${descHtml}
                    </div>
                    <div class="project-aside">
                        <div class="project-tech-label">${esc(techLabel)}</div>
                        <div class="tech-stack">${techList.map(t => `<span class="tech-pill">${esc(t)}</span>`).join('')}</div>
                        ${(demoUrl || githubUrl) ? `<div class="project-links">
                            ${demoUrl ? `<a class="project-link-btn primary" href="${esc(demoUrl)}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-arrow-up-right-from-square"></i> ${esc(visitLabel)}</a>` : ''}
                            ${githubUrl ? `<a class="project-link-btn" href="${esc(githubUrl)}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-github"></i> GitHub</a>` : ''}
                        </div>` : ''}
                    </div>
                </div>
            `;
            }).join('');
        }

        let activeDocFilter = '__ALL__';
        function renderDocs() {
            const list = asList(dataCache.docs);
            const allLabel = getActiveLang() === 'id' ? 'Semua' : 'All';
            const categories = ['__ALL__', ...new Set(list.map(d => tVal(d.category)).filter(Boolean))];
            if (activeDocFilter !== '__ALL__' && !categories.includes(activeDocFilter)) {
                activeDocFilter = '__ALL__';
            }
            document.getElementById('docs-filters').innerHTML = categories.map(c => {
                const label = c === '__ALL__' ? allLabel : c;
                return `
                <button class="filter-chip ${c === activeDocFilter ? 'active' : ''}" data-category="${esc(c)}" onclick="setDocFilter(this.dataset.category)">${esc(label)}</button>
            `;
            }).join('');

            const filtered = activeDocFilter === '__ALL__' ? list : list.filter(d => tVal(d.category) === activeDocFilter);
            const emptyMsg = getActiveLang() === 'id' ? 'Belum ada item dokumentasi.' : 'No documentation items yet.';
            if (!filtered.length) {
                document.getElementById('docs-container').innerHTML = `<div class="empty-section-note">${esc(emptyMsg)}</div>`;
                return;
            }
            document.getElementById('docs-container').innerHTML = filtered.map(item => {
                const imgUrl = safeUrl(item.img, true);
                const cat = tVal(item.category);
                const title = tVal(item.title);
                const caption = tVal(item.caption);
                const docId = Number(item.id);
                return `
                <div class="doc-card">
                    <div class="doc-img-box" onclick="openLightboxById(${docId})">
                        <img src="${esc(imgUrl)}" alt="${esc(title)}">
                    </div>
                    <div class="doc-content">
                        <span class="doc-category">${esc(cat)}</span>
                        <h4 class="doc-title">${esc(title)}</h4>
                        <p class="doc-caption">${esc(caption)}</p>
                        <div class="doc-admin-bar">
                            <button type="button" class="doc-admin-btn edit" onclick="openEditModal('doc', ${docId})"><i class="fa-solid fa-pen"></i> Edit</button>
                            <button type="button" class="doc-admin-btn del" onclick="deleteItem('docs', ${docId})"><i class="fa-solid fa-trash"></i> Hapus</button>
                        </div>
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
            const item = (dataCache.docs || []).find(d => Number(d.id) === Number(id));
            if (!item) return;
            openLightbox(item.img, tVal(item.title), tVal(item.caption));
        }
        function closeLightbox() { document.getElementById('lightbox').classList.remove('active'); }

        let activeExpFilter = '__ALL__';
        function inferExpCategory(item) {
            if (item && item.category) return tVal(item.category);
            const combined = `${tVal(item?.role)} ${tVal(item?.company)}`;
            if (/hmce|himpunan|bem|genbi|organisasi|organization|division|committee|volunteer|ketua|staff/i.test(combined)) {
                return 'Organizational';
            }
            return 'Work Experience';
        }

        function formatExpCategoryLabel(cat) {
            const lang = getActiveLang();
            if (cat === 'Work Experience') return lang === 'id' ? 'Pengalaman Kerja' : 'Work Experience';
            if (cat === 'Organizational') return lang === 'id' ? 'Organisasi' : 'Organizational';
            return cat;
        }

        function setExpFilter(cat) {
            activeExpFilter = cat || '__ALL__';
            renderExperiences();
        }

        function renderExperiences() {
            const list = asList(dataCache.experiences);
            const allLabel = getActiveLang() === 'id' ? 'Semua' : 'All';
            const categories = ['__ALL__', ...new Set(list.map(inferExpCategory).filter(Boolean))];
            if (activeExpFilter !== '__ALL__' && !categories.includes(activeExpFilter)) {
                activeExpFilter = '__ALL__';
            }
            const filterContainer = document.getElementById('experience-filters');
            if (filterContainer) {
                filterContainer.innerHTML = categories.map(c => {
                    const count = c === '__ALL__' ? list.length : list.filter(i => inferExpCategory(i) === c).length;
                    const label = c === '__ALL__' ? allLabel : formatExpCategoryLabel(c);
                    return `<button class="filter-chip ${c === activeExpFilter ? 'active' : ''}" data-category="${esc(c)}" onclick="setExpFilter(this.dataset.category)">${esc(label)} <span class="chip-count">${count}</span></button>`;
                }).join('');
            }

            const filtered = activeExpFilter === '__ALL__' ? list : list.filter(item => inferExpCategory(item) === activeExpFilter);
            const emptyMsg = getActiveLang() === 'id' ? 'Belum ada pengalaman yang ditampilkan.' : 'No experience entries yet.';
            if (!filtered.length) {
                document.getElementById('experience-container').innerHTML = `<div class="empty-section-note">${esc(emptyMsg)}</div>`;
                return;
            }
            document.getElementById('experience-container').innerHTML = filtered.map(item => {
                const bullets = tArr(item.bullets);
                const cat = inferExpCategory(item);
                const catDisplay = formatExpCategoryLabel(cat);
                const isOrg = /org|volunteer|himpunan/i.test(cat);
                return `
                <div class="timeline-item ${isOrg ? 'is-org' : ''}">
                    <div class="timeline-dot"></div>
                    <div class="timeline-card">
                        <div class="card-actions">
                            <button class="btn-icon-item btn-edit-item" onclick="openEditModal('exp', ${Number(item.id)})" title="Edit"><i class="fa-solid fa-pen"></i></button>
                            <button class="btn-icon-item btn-del-item" onclick="deleteItem('experiences', ${Number(item.id)})" title="Hapus"><i class="fa-solid fa-trash"></i></button>
                        </div>
                        <div class="timeline-card-header">
                            <div><h3 class="timeline-role">${esc(tVal(item.role))}</h3><div class="timeline-company">${esc(tVal(item.company))}</div></div>
                            <div class="timeline-meta-right">
                                <span class="timeline-badge ${isOrg ? 'org' : ''}">${esc(catDisplay)}</span>
                                <span class="timeline-date">${esc(tVal(item.date))}</span>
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

        function getSkillCategoryIcon(cat) {
            const c = String(cat || '').toLowerCase();
            if (/embedded|hardware|iot/.test(c)) return 'fa-microchip';
            if (/program|code|tool|web|software/.test(c)) return 'fa-code';
            if (/leader|soft|manage|comm/.test(c)) return 'fa-users-gear';
            if (/lang|bahasa/.test(c)) return 'fa-language';
            if (/cloud|data|ai|ml/.test(c)) return 'fa-cloud';
            return 'fa-code-branch';
        }

        function renderSkills() {
            const skillMap = dataCache.skills || {};
            const categories = Object.keys(skillMap);
            const datalist = document.getElementById('skill-category-list');
            if (datalist) {
                const defaultCats = ['Embedded Systems & IoT', 'Programming Language & Tools', 'Leadership & Soft Skills', 'Languages'];
                const allCats = [...new Set([...categories, ...defaultCats])];
                datalist.innerHTML = allCats.map(c => `<option value="${esc(c)}"></option>`).join('');
            }
            document.getElementById('skills-container').innerHTML = categories.map(cat => `
                <div class="skill-group">
                    <div class="skill-group-header">
                        <h3 class="skill-group-title"><i class="fa-solid ${getSkillCategoryIcon(cat)}"></i> ${esc(cat)}</h3>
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
                const courseMatch = l.match(/^(Relevant\s+Courseworks?|Courseworks?|Fokus(?:\s+Studi)?|Mata\s+Kuliah)\s*:\s*(.+)$/i);
                if (courseMatch) {
                    const label = courseMatch[1].trim();
                    const items = courseMatch[2].split(',').map(s => s.trim()).filter(Boolean);
                    return `
                        <div class="edu-section-block">
                            <div class="edu-section-label"><i class="fa-solid fa-book-open"></i> ${esc(label)}</div>
                            <div class="edu-tags">${items.map(it => `<span class="edu-tag">${esc(it)}</span>`).join('')}</div>
                        </div>
                    `;
                }
                const awardMatch = l.match(/^(Awards?|Penghargaan|Honors?)\s*:\s*(.+)$/i);
                if (awardMatch) {
                    const label = awardMatch[1].trim();
                    const detail = awardMatch[2].trim();
                    return `
                        <div class="edu-award-box">
                            <div class="edu-award-icon"><i class="fa-solid fa-trophy"></i></div>
                            <div>
                                <div class="edu-award-label">${esc(label)}</div>
                                <div class="edu-award-text">${esc(detail)}</div>
                            </div>
                        </div>
                    `;
                }
                const escaped = esc(l).replace(/^([A-Za-z\s&]+:)/, '<strong style="color:var(--text-primary);">$1</strong>');
                return `<div class="edu-plain-line">• ${escaped}</div>`;
            }).join('');
        }

        function renderEducation() {
            const list = asList(dataCache.education);
            document.getElementById('education-container').innerHTML = list.map(item => {
                const descText = tVal(item.desc);
                return `
                <div class="edu-card">
                    <div class="card-actions">
                        <button class="btn-icon-item btn-edit-item" onclick="openEditModal('edu', ${Number(item.id)})" title="Edit"><i class="fa-solid fa-pen"></i></button>
                        <button class="btn-icon-item btn-del-item" onclick="deleteItem('education', ${Number(item.id)})" title="Hapus"><i class="fa-solid fa-trash"></i></button>
                    </div>
                    <div class="edu-header-top">
                        <h3 class="edu-title">${esc(tVal(item.inst))}</h3>
                        <span class="edu-period-pill"><i class="fa-regular fa-calendar"></i> ${esc(tVal(item.period))}</span>
                    </div>
                    <div class="edu-inst">${esc(tVal(item.degree))}</div>
                    <div class="edu-score"><i class="fa-solid fa-award"></i> ${esc(tVal(item.grade))}</div>
                    ${descText ? `<div class="edu-details">${formatEduDesc(descText)}</div>` : ''}
                </div>
            `;
            }).join('');
        }

        function renderCertifications() {
            const list = asList(dataCache.certifications);
            document.getElementById('cert-container').innerHTML = list.map(item => {
                const rawIssuer = tVal(item.issuer);
                const parts = rawIssuer.split('|').map(p => p.trim()).filter(Boolean);
                let issuerName = rawIssuer;
                let issuerYear = '';
                if (parts.length >= 2 && /^(?:19|20)\d{2}(?:\s*[–—-]\s*(?:19|20)\d{2})?$/.test(parts[parts.length - 1])) {
                    issuerYear = parts.pop();
                    issuerName = parts.join(' · ');
                }
                return `
                <div class="cert-card">
                    <div class="card-actions">
                        <button class="btn-icon-item btn-edit-item" onclick="openEditModal('cert', ${Number(item.id)})" title="Edit"><i class="fa-solid fa-pen"></i></button>
                        <button class="btn-icon-item btn-del-item" onclick="deleteItem('certifications', ${Number(item.id)})" title="Hapus"><i class="fa-solid fa-trash"></i></button>
                    </div>
                    <div class="cert-row">
                        <div class="cert-main">
                            <h3 class="cert-title">${esc(tVal(item.title))}</h3>
                            <div class="cert-issuer">${esc(issuerName)}</div>
                        </div>
                        ${issuerYear ? `<span class="cert-year">${esc(issuerYear)}</span>` : ''}
                    </div>
                </div>
            `;
            }).join('');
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
            const lang = getActiveLang();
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

            document.getElementById('heroBadgeText').textContent = badge[lang] || badge.en || badge.id || defaults.badge[lang];
            document.getElementById('heroGreetingText').textContent = greeting[lang] || greeting.en || greeting.id || defaults.greeting[lang];
            document.getElementById('heroNameText').textContent = p.name || defaults.name;
            document.getElementById('heroSubtitleText').innerHTML = richText(subtitle[lang] || subtitle.en || subtitle.id || defaults.subtitle[lang]);
            document.getElementById('profileCardName').textContent = p.cardName || p.name || defaults.cardName;
            document.getElementById('profileCardRole').textContent = cardRole[lang] || cardRole.en || cardRole.id || defaults.cardRole[lang];

            const locEl = document.getElementById('profileCardLocation');
            if (locEl) {
                const locText = tVal(p.location) || tVal(defaults.location);
                if (locText) {
                    locEl.innerHTML = `<i class="fa-solid fa-location-dot"></i> <span>${esc(locText)}</span>`;
                    locEl.style.display = 'inline-flex';
                } else {
                    locEl.style.display = 'none';
                }
            }

            document.getElementById('profileQuickStats').innerHTML = stats.slice(0, 4).map(st => `
                <div class="stat-item"><div class="val">${esc(st.value)}</div><div class="lbl">${esc(st[lang] || st.en || st.id || '')}</div></div>
            `).join('');

            const githubLink = document.getElementById('githubSocialLink');
            const validGithub = safeUrl(p.githubUrl);
            if (validGithub) { githubLink.href = validGithub; githubLink.style.display = 'flex'; }
            else { githubLink.style.display = 'none'; }

            const cvBtn = document.getElementById('cvDownloadBtn');
            const rawCv = p.cvUrl !== undefined ? p.cvUrl : defaults.cvUrl;
            const validCv = safeUrl(rawCv, false, true);
            if (activeCvBlobUrl) {
                URL.revokeObjectURL(activeCvBlobUrl);
                activeCvBlobUrl = null;
            }
            if (validCv) {
                if (validCv.startsWith('data:application/pdf')) {
                    activeCvBlobUrl = dataUrlToPdfBlobUrl(validCv);
                    if (activeCvBlobUrl) {
                        cvBtn.href = activeCvBlobUrl;
                        cvBtn.setAttribute('download', p.cvFileName || 'CV_Fathurrahman_Firdaus_Eng_2026.pdf');
                        cvBtn.style.display = 'inline-flex';
                    } else {
                        cvBtn.style.display = 'none';
                    }
                } else if (/^https?:\/\//i.test(validCv)) {
                    cvBtn.href = validCv;
                    cvBtn.removeAttribute('download');
                    cvBtn.style.display = 'inline-flex';
                } else {
                    cvBtn.href = validCv;
                    cvBtn.setAttribute('download', p.cvFileName || validCv.split('/').pop() || 'CV_Fathurrahman_Firdaus_Eng_2026.pdf');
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
                cvUrlInput.dataset.existingFileName = p.cvFileName || 'CV_Fathurrahman_Firdaus_Eng_2026.pdf';
                cvUrlInput.placeholder = `File PDF tersimpan: ${p.cvFileName || 'CV.pdf'} (isi URL atau pilih PDF baru untuk mengganti)`;
            } else {
                cvUrlInput.value = p.cvUrl || '';
                cvUrlInput.dataset.existingDataUrl = '';
                cvUrlInput.dataset.existingFileName = '';
                cvUrlInput.placeholder = 'CV_Fathurrahman_Firdaus_Eng_2026.pdf atau https://...';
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
            if (typeof requireAdminSession === 'function' && !requireAdminSession()) return;
            const fileInput = document.getElementById('pf-avatar-file');
            const avatarUrlEl = document.getElementById('pf-avatar-url');
            const urlInput = avatarUrlEl.value.trim();
            const fallbackAvatar = avatarUrlEl.dataset.existingDataUrl || '';

            const cvFileInput = document.getElementById('pf-cv-file');
            const cvUrlEl = document.getElementById('pf-cv-url');
            const cvUrlInput = cvUrlEl.value.trim();
            const fallbackCv = cvUrlEl.dataset.existingDataUrl || '';
            const fallbackCvName = cvUrlEl.dataset.existingFileName || '';

            let finalAvatarUrl = urlInput ? safeUrl(urlInput, true) : fallbackAvatar;
            if (urlInput && !finalAvatarUrl) {
                showToast('URL foto profil harus menggunakan http(s):// yang valid.', true);
                return;
            }
            if (fileInput && fileInput.files && fileInput.files[0]) {
                const check = validateUploadFile(fileInput.files[0], 'image');
                if (!check.ok) {
                    showToast(check.error, true);
                    return;
                }
                finalAvatarUrl = await readFileAsDataUrlPromise(fileInput.files[0]);
            }

            let finalCvUrl = cvUrlInput ? safeUrl(cvUrlInput, false, true) : fallbackCv;
            if (cvUrlInput && !finalCvUrl) {
                showToast('Link CV harus berupa URL https:// atau path file .pdf yang aman.', true);
                return;
            }
            let finalCvFileName = cvUrlInput
                ? (/\.pdf$/i.test(cvUrlInput) ? cvUrlInput.split('/').pop() : '')
                : fallbackCvName;
            if (cvFileInput && cvFileInput.files && cvFileInput.files[0]) {
                const check = validateUploadFile(cvFileInput.files[0], 'pdf');
                if (!check.ok) {
                    showToast(check.error, true);
                    return;
                }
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
            const prevLocation = (dataCache.profile && dataCache.profile.location) || defaultData.profile.location;
            dataCache.profile = {
                avatarUrl: finalAvatarUrl || '',
                cvUrl: finalCvUrl || '',
                cvFileName: finalCvFileName || '',
                githubUrl: document.getElementById('pf-github-url').value.trim(),
                location: prevLocation,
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
