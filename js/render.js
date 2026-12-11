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

        function normalizeCredibleText(str) {
            return String(str || '')
                .replace(/S\.Tr\.T\.Kom/gi, 'S.Tr.T.')
                .replace(/\bVibe\s+Coder\s+/gi, '')
                .replace(/Realitionship/gi, 'Relationship');
        }

        // Render functions (all user text passed through esc())
        // ---------------------------------------------------------------
        function renderSection(key) {
            try {
                if (key === 'projects') renderProjects();
                else if (key === 'docs') renderDocs();
                else if (key === 'experiences') {
                    renderExperiences();
                    renderProfileStats();
                }
                else if (key === 'skills') renderSkills();
                else if (key === 'tools') renderTools();
                else if (key === 'education') renderEducation();
                else if (key === 'certifications') renderCertifications();
                else if (key === 'profile') renderProfile();
            } catch (err) {
                console.error('Render error in section "' + key + '":', err);
            }
        }

        function renderAll() {
            Object.keys(defaultData).forEach(renderSection);
        }

        // 02 Sliding Tab Indicator + Arrow Key Navigation (Interruptible)
        // ---------------------------------------------------------------
        function positionTabIndicator(container, instant = false) {
            if (!container) return;
            const ind = container.querySelector('.tab-indicator');
            const active = container.querySelector('[role="tab"][aria-selected="true"]');
            if (!ind || !active) return;
            if (instant) ind.style.transition = 'none';
            ind.style.width = active.offsetWidth + 'px';
            ind.style.height = active.offsetHeight + 'px';
            ind.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop}px)`;
            ind.classList.add('ready');
            if (instant) {
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        ind.style.transition = '';
                    });
                });
            }
        }

        function syncSlidingFilterTabs(container, items, activeValue, onSelect, minItems = 2) {
            if (!container) return;
            if (!items || items.length < minItems) {
                container.style.display = 'none';
                container.innerHTML = '';
                container.dataset.tabSig = '';
                container.classList.remove('has-indicator');
                return;
            }
            container.style.display = 'inline-flex';
            container.setAttribute('role', 'tablist');
            container.classList.add('has-indicator');

            const sig = items.map(it => `${it.value}::${it.label}::${it.count ?? ''}`).join('|');
            if (container.dataset.tabSig !== sig) {
                container.dataset.tabSig = sig;
                container.innerHTML = `<span class="tab-indicator" aria-hidden="true"></span>` + items.map(it => {
                    const selected = it.value === activeValue;
                    const countHtml = it.count !== undefined ? ` <span class="chip-count">${esc(it.count)}</span>` : '';
                    return `<button type="button" role="tab" class="filter-chip ${selected ? 'active' : ''}" aria-selected="${selected ? 'true' : 'false'}" tabindex="${selected ? '0' : '-1'}" data-category="${esc(it.value)}">${esc(it.label)}${countHtml}</button>`;
                }).join('');

                const tabs = [...container.querySelectorAll('[role="tab"]')];
                tabs.forEach((btn, idx) => {
                    btn.addEventListener('click', () => onSelect(btn.dataset.category));
                    btn.addEventListener('keydown', e => {
                        let next = -1;
                        if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
                        else if (e.key === 'ArrowLeft') next = (idx + tabs.length - 1) % tabs.length;
                        else if (e.key === 'Home') next = 0;
                        else if (e.key === 'End') next = tabs.length - 1;
                        if (next >= 0) {
                            e.preventDefault();
                            onSelect(tabs[next].dataset.category);
                            tabs[next].focus();
                        }
                    });
                });
                positionTabIndicator(container, true);
            } else {
                const tabs = [...container.querySelectorAll('[role="tab"]')];
                tabs.forEach(btn => {
                    const selected = btn.dataset.category === activeValue;
                    btn.classList.toggle('active', selected);
                    btn.setAttribute('aria-selected', selected ? 'true' : 'false');
                    btn.tabIndex = selected ? 0 : -1;
                });
                positionTabIndicator(container, false);
            }
        }

        window.addEventListener('resize', () => {
            document.querySelectorAll('.filter-chips.has-indicator').forEach(c => positionTabIndicator(c, true));
        });
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => {
                document.querySelectorAll('.filter-chips.has-indicator').forEach(c => positionTabIndicator(c, true));
            });
        }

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
            const visitLabel = lang === 'id' ? 'Kunjungi Website' : 'Visit Website';

            const groups = ['__ALL__', ...new Set(list.map(inferProjectGroup).filter(Boolean))];
            if (activeProjectFilter !== '__ALL__' && !groups.includes(activeProjectFilter)) {
                activeProjectFilter = '__ALL__';
            }
            const filterContainer = document.getElementById('projects-filters');
            const projectTabItems = groups.map(g => ({
                value: g,
                label: g === '__ALL__' ? allLabel : formatProjectGroupLabel(g),
                count: g === '__ALL__' ? list.length : list.filter(i => inferProjectGroup(i) === g).length
            }));
            syncSlidingFilterTabs(filterContainer, projectTabItems, activeProjectFilter, setProjectFilter, 3);

            const filtered = activeProjectFilter === '__ALL__' ? list : list.filter(item => inferProjectGroup(item) === activeProjectFilter);
            const emptyMsg = lang === 'id' ? 'Belum ada proyek yang ditampilkan.' : 'No projects to display yet.';
            const container = document.getElementById('projects-container');
            if (!container) return;
            if (!filtered.length) {
                container.innerHTML = `<div class="empty-section-note">${esc(emptyMsg)}</div>`;
                return;
            }

            container.innerHTML = filtered.map((item, idx) => {
                const demoUrl = safeUrl(item.demo);
                const githubUrl = safeUrl(item.github);
                const imgUrl = safeUrl(item.image || item.img, true);
                const techList = Array.isArray(item.tech) ? item.tech : [];
                const badge = tVal(item.badge);
                const period = tVal(item.period);
                const title = tVal(item.title);
                const descRaw = tVal(item.desc);
                const descLines = descRaw.split('\n').map(l => l.replace(/^[•●▪▸\-*]\s*/, '').trim()).filter(Boolean);
                const descHtml = descLines.length > 1
                    ? `<ul class="project-bullets">${descLines.slice(0, 3).map(l => `<li>${esc(l)}</li>`).join('')}</ul>`
                    : `<p class="project-desc">${esc(descRaw)}</p>`;
                const titleHtml = demoUrl
                    ? `<a class="project-title-link" href="${esc(demoUrl)}" target="_blank" rel="noopener noreferrer">${esc(title)}</a>`
                    : esc(title);
                const prjCode = `PRJ-${String(idx + 1).padStart(2, '0')}`;
                const isHardware = /\b(?:iot|esp32|solar|embedded|ml|hardware|sensor|cart)\b/i.test(`${badge} ${techList.join(' ')}`);
                const visualHtml = imgUrl
                    ? `<img src="${esc(imgUrl)}" alt="${esc(title)}" loading="lazy">`
                    : `<div class="project-visual-fallback" aria-hidden="true">
                            <div class="project-fallback-top">
                                <span class="project-fallback-id">${esc(prjCode)}</span>
                                <span class="project-fallback-icon">${svgIcon(isHardware ? 'cpu' : 'code')}</span>
                            </div>
                            <div class="project-fallback-bottom">
                                <span class="project-fallback-label">${esc(badge || 'Project')}</span>
                            </div>
                       </div>`;

                return `
                <article class="project-card">
                    <div class="card-actions">
                        <button type="button" class="btn-icon-item btn-edit-item" onclick="openEditModal('project', ${Number(item.id)})" title="Edit" aria-label="Edit project">${svgIcon('pencil')}</button>
                        <button type="button" class="btn-icon-item btn-del-item" onclick="deleteItem('projects', ${Number(item.id)}, this)" title="Hapus" aria-label="Delete project">${svgIcon('trash')}</button>
                    </div>
                    <div class="project-visual">${visualHtml}</div>
                    <div class="project-body">
                        <div class="project-meta-top">
                            <span class="project-badge">${esc(badge)}</span>
                            ${period ? `<span class="project-period">${esc(period)}</span>` : ''}
                        </div>
                        <h3 class="project-title">${titleHtml}</h3>
                        ${descHtml}
                        <div class="project-footer">
                            <div class="tech-stack">${techList.map(t => `<span class="tech-pill">${esc(t)}</span>`).join('')}</div>
                            ${(demoUrl || githubUrl) ? `<div class="project-links">
                                ${demoUrl ? `<a class="project-link-btn primary" href="${esc(demoUrl)}" target="_blank" rel="noopener noreferrer"><span>${esc(visitLabel)}</span> ${svgIcon('arrow-up-right')}</a>` : ''}
                                ${githubUrl ? `<a class="project-link-btn" href="${esc(githubUrl)}" target="_blank" rel="noopener noreferrer"><span>GitHub</span> ${svgIcon('arrow-up-right')}</a>` : ''}
                            </div>` : ''}
                        </div>
                    </div>
                </article>`;
            }).join('');
        }

        let activeDocFilter = '__ALL__';
        function renderDocs() {
            const list = asList(dataCache.docs);
            const docsSection = document.getElementById('docs');
            if (docsSection) {
                docsSection.hidden = (list.length === 0 && !adminMode);
            }
            if (list.length === 0 && !adminMode) return;

            const lang = getActiveLang();
            const allLabel = lang === 'id' ? 'Semua' : 'All';
            const categories = ['__ALL__', ...new Set(list.map(d => tVal(d.category)).filter(Boolean))];
            if (activeDocFilter !== '__ALL__' && !categories.includes(activeDocFilter)) {
                activeDocFilter = '__ALL__';
            }
            const filtersEl = document.getElementById('docs-filters');
            const docTabItems = categories.map(c => ({
                value: c,
                label: c === '__ALL__' ? allLabel : c
            }));
            syncSlidingFilterTabs(filtersEl, docTabItems, activeDocFilter, setDocFilter, 3);

            const filtered = activeDocFilter === '__ALL__' ? list : list.filter(d => tVal(d.category) === activeDocFilter);
            const container = document.getElementById('docs-container');
            if (!container) return;
            if (!filtered.length) {
                const emptyMsg = lang === 'id'
                    ? 'Belum ada foto dokumentasi. Bagian ini otomatis tersembunyi bagi pengunjung publik sampai Anda menambahkan minimal 1 item.'
                    : 'No documentation photos yet. This section stays hidden from public visitors until at least one item is added.';
                container.innerHTML = `<div class="empty-section-note">${esc(emptyMsg)}</div>`;
                return;
            }
            container.innerHTML = filtered.map(item => {
                const imgUrl = safeUrl(item.img, true);
                const cat = tVal(item.category);
                const title = tVal(item.title);
                const caption = tVal(item.caption);
                const docId = Number(item.id);
                return `
                <article class="doc-card">
                    <div class="doc-img-box" onclick="openLightboxById(${docId})">
                        <img src="${esc(imgUrl)}" alt="${esc(title)}" loading="lazy">
                    </div>
                    <div class="doc-content">
                        <span class="doc-category">${esc(cat)}</span>
                        <h3 class="doc-title">${esc(title)}</h3>
                        <p class="doc-caption">${esc(caption)}</p>
                        <div class="doc-admin-bar">
                            <button type="button" class="doc-admin-btn edit" onclick="openEditModal('doc', ${docId})">${svgIcon('pencil')} Edit</button>
                            <button type="button" class="doc-admin-btn del" onclick="deleteItem('docs', ${docId}, this)">${svgIcon('trash')} Hapus</button>
                        </div>
                    </div>
                </article>`;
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
            const item = asList(dataCache.docs).find(d => Number(d.id) === Number(id));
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
            const lang = getActiveLang();
            const allLabel = lang === 'id' ? 'Semua' : 'All';
            const categories = ['__ALL__', ...new Set(list.map(inferExpCategory).filter(Boolean))];
            if (activeExpFilter !== '__ALL__' && !categories.includes(activeExpFilter)) {
                activeExpFilter = '__ALL__';
            }
            const filterContainer = document.getElementById('experience-filters');
            const expTabItems = categories.map(c => ({
                value: c,
                label: c === '__ALL__' ? allLabel : formatExpCategoryLabel(c),
                count: c === '__ALL__' ? list.length : list.filter(i => inferExpCategory(i) === c).length
            }));
            syncSlidingFilterTabs(filterContainer, expTabItems, activeExpFilter, setExpFilter, 2);

            const filtered = activeExpFilter === '__ALL__' ? list : list.filter(item => inferExpCategory(item) === activeExpFilter);
            const container = document.getElementById('experience-container');
            if (!container) return;
            const emptyMsg = lang === 'id' ? 'Belum ada pengalaman yang ditampilkan.' : 'No experience entries yet.';
            if (!filtered.length) {
                container.innerHTML = `<div class="empty-section-note">${esc(emptyMsg)}</div>`;
                return;
            }
            container.innerHTML = filtered.map(item => {
                const bullets = tArr(item.bullets);
                const cat = inferExpCategory(item);
                const catDisplay = formatExpCategoryLabel(cat);
                const isOrg = /org|volunteer|himpunan/i.test(cat);
                return `
                <article class="timeline-item ${isOrg ? 'is-org' : ''}">
                    <div class="timeline-dot" aria-hidden="true"></div>
                    <div class="timeline-card">
                        <div class="card-actions">
                            <button type="button" class="btn-icon-item btn-edit-item" onclick="openEditModal('exp', ${Number(item.id)})" title="Edit" aria-label="Edit experience">${svgIcon('pencil')}</button>
                            <button type="button" class="btn-icon-item btn-del-item" onclick="deleteItem('experiences', ${Number(item.id)}, this)" title="Hapus" aria-label="Delete experience">${svgIcon('trash')}</button>
                        </div>
                        <div class="timeline-card-header">
                            <div>
                                <h3 class="timeline-role">${esc(tVal(item.role))}</h3>
                                <div class="timeline-company">${esc(tVal(item.company))}</div>
                            </div>
                            <div class="timeline-meta-right">
                                <span class="timeline-badge ${isOrg ? 'org' : ''}">${esc(catDisplay)}</span>
                                <span class="timeline-date">${esc(tVal(item.date))}</span>
                            </div>
                        </div>
                        <div class="timeline-desc">
                            <ul>
                                ${bullets.map(b => `<li>${esc(b)}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                </article>`;
            }).join('');
        }

        function getSkillCategoryIcon(cat) {
            const c = String(cat || '').toLowerCase();
            if (/embedded|hardware|iot/.test(c)) return 'cpu';
            if (/program|code|tool|web|software/.test(c)) return 'code';
            if (/leader|soft|standard|kepemimpinan|work/.test(c)) return 'shield';
            return 'layers';
        }

        function formatSkillCategoryTitle(cat) {
            const lang = getActiveLang();
            if (lang !== 'id') return cat;
            const c = String(cat || '').toLowerCase();
            if (c === 'web & software development') return 'Pengembangan Web & Software';
            if (c === 'programming language & tools') return 'Pemrograman & Tools';
            if (c === 'leadership & work standards' || c === 'leadership & soft skills') return 'Kepemimpinan & Standar Kerja';
            return cat;
        }

        function formatLanguageItem(raw) {
            const lang = getActiveLang();
            const s = String(raw || '').trim();
            if (lang === 'id') {
                if (/indonesian\s*\(native\)/i.test(s)) return 'Bahasa Indonesia — Native';
                if (/english\s*\(intermediate\)/i.test(s)) return 'Bahasa Inggris — Menengah (Intermediate)';
            } else {
                if (/indonesian\s*\(native\)/i.test(s)) return 'Indonesian — Native';
                if (/english\s*\(intermediate\)/i.test(s)) return 'English — Intermediate';
            }
            return s;
        }

        function renderSkills() {
            const skillMap = dataCache.skills || {};
            const allKeys = Object.keys(skillMap);
            const langKeys = allKeys.filter(k => /^languages?$|^bahasa$/i.test(k.trim()));
            const techKeys = allKeys.filter(k => !/^languages?$|^bahasa$/i.test(k.trim()));

            const datalist = document.getElementById('skill-category-list');
            if (datalist) {
                const defaultCats = ['Embedded Systems & IoT', 'Web & Software Development', 'Leadership & Work Standards', 'Languages'];
                const allCats = [...new Set([...allKeys, ...defaultCats])];
                datalist.innerHTML = allCats.map(c => `<option value="${esc(c)}"></option>`).join('');
            }

            const container = document.getElementById('skills-container');
            if (container) {
                container.innerHTML = techKeys.map(cat => `
                    <div class="skill-group">
                        <div class="skill-group-header">
                            <h3 class="skill-group-title">${svgIcon(getSkillCategoryIcon(cat))} <span>${esc(formatSkillCategoryTitle(cat))}</span></h3>
                            <button type="button" class="btn-del-skill-cat" data-cat="${esc(cat)}" onclick="deleteSkillCategory(this.dataset.cat)" title="Hapus Kategori" aria-label="Delete skill category">${svgIcon('trash')}</button>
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

            const langBarHost = document.getElementById('skills-languages');
            if (langBarHost) {
                const langItems = langKeys.flatMap(k => (skillMap[k] || []).map(s => ({ cat: k, raw: s })));
                if (langItems.length) {
                    const langHeading = getActiveLang() === 'id' ? 'Bahasa' : 'Languages';
                    langBarHost.innerHTML = `
                        <div class="skills-lang-bar">
                            <span class="skills-lang-label">${svgIcon('globe')} <span>${esc(langHeading)}</span></span>
                            <div class="skills-lang-items">
                                ${langItems.map(item => `
                                    <span class="skills-lang-pill">
                                        <span>${esc(formatLanguageItem(item.raw))}</span>
                                        <span class="btn-del-tag" data-cat="${esc(item.cat)}" data-skill="${esc(item.raw)}" onclick="deleteSkill(this.dataset.cat, this.dataset.skill)" style="display:${adminMode ? 'inline' : 'none'};color:var(--danger);cursor:pointer;font-weight:700;">&times;</span>
                                    </span>
                                `).join('')}
                            </div>
                        </div>`;
                } else {
                    langBarHost.innerHTML = '';
                }
            }
        }

        const ALLOWED_TOOL_ICONS = new Set([
            'vscode', 'arduino', 'terminal', 'orbit', 'workflow',
            'git-branch', 'database', 'triangle', 'cpu', 'code',
            'wrench', 'sparkles', 'layers', 'sliders', 'globe'
        ]);

        let activeToolFilter = '__ALL__';

        function formatToolCategoryLabel(cat) {
            const lang = getActiveLang();
            const raw = String(cat || '').trim();
            if (lang === 'id') {
                if (/^design\s*&\s*docs$/i.test(raw)) return 'Desain & Dokumentasi';
            }
            return raw;
        }

        function resolveToolIcon(item) {
            const explicit = String(item?.icon || '').trim();
            if (explicit && explicit !== 'auto' && ALLOWED_TOOL_ICONS.has(explicit)) {
                return explicit;
            }
            const nameProbe = tVal(item?.name).toLowerCase();
            if (/vs\s*code|visual\s*studio\s*code/.test(nameProbe)) return 'vscode';
            if (/arduino|esp32|platformio|stm32|mcu/.test(nameProbe)) return 'arduino';
            if (/kicad|proteus|altium|eagle|oscilloscope|multimeter|saleae/.test(nameProbe)) return 'cpu';
            if (/codex|terminal|cli|bash|powershell|zsh|shell|warp|iterm/.test(nameProbe)) return 'terminal';
            if (/orca|worktree|orchestr|docker|n8n|make|zapier/.test(nameProbe)) return 'workflow';
            if (/antigravity|claude|cursor|copilot|gemini|openai|chatgpt|windsurf|\bai\b|agent/.test(nameProbe)) return 'orbit';
            if (/git|github|gitlab|bitbucket/.test(nameProbe)) return 'git-branch';
            if (/firebase|supabase|postgres|mysql|mongo|sqlite|redis|database|\bdb\b/.test(nameProbe)) return 'database';
            if (/vercel|netlify|cloudflare|railway|render|fly\.io/.test(nameProbe)) return 'triangle';

            const catProbe = tVal(item?.category).toLowerCase();
            if (/embedded|hardware|iot/.test(catProbe)) return 'cpu';
            if (/ide|editor|code/.test(catProbe)) return 'code';
            if (/ai|agent/.test(catProbe)) return 'orbit';
            if (/workflow|orchestr|devops/.test(catProbe)) return 'workflow';
            if (/vcs|git/.test(catProbe)) return 'git-branch';
            if (/cloud|deploy|database|backend/.test(catProbe)) return 'database';
            return 'wrench';
        }

        function setToolFilter(cat) {
            activeToolFilter = cat || '__ALL__';
            renderTools();
        }

        function renderTools() {
            const list = asList(dataCache.tools);
            const lang = getActiveLang();
            const allLabel = lang === 'id' ? 'Semua' : 'All';

            const datalist = document.getElementById('tool-category-list');
            if (datalist) {
                const defaultCats = ['IDE & Embedded', 'AI & Workflow', 'VCS & Cloud', 'Design & Docs'];
                const existingCats = list.map(t => tVal(t.category).trim()).filter(Boolean);
                const allCats = [...new Set([...existingCats, ...defaultCats])];
                datalist.innerHTML = allCats.map(c => `<option value="${esc(c)}"></option>`).join('');
            }

            const categories = ['__ALL__', ...new Set(list.map(t => tVal(t.category).trim()).filter(Boolean))];
            if (activeToolFilter !== '__ALL__' && !categories.includes(activeToolFilter)) {
                activeToolFilter = '__ALL__';
            }

            const filterContainer = document.getElementById('tools-filters');
            const toolTabItems = categories.map(c => ({
                value: c,
                label: c === '__ALL__' ? allLabel : formatToolCategoryLabel(c),
                count: c === '__ALL__' ? list.length : list.filter(i => tVal(i.category).trim() === c).length
            }));
            syncSlidingFilterTabs(filterContainer, toolTabItems, activeToolFilter, setToolFilter, 3);

            const filtered = activeToolFilter === '__ALL__'
                ? list
                : list.filter(item => tVal(item.category).trim() === activeToolFilter);

            const container = document.getElementById('tools-container');
            if (!container) return;
            if (!filtered.length) {
                const emptyMsg = lang === 'id' ? 'Belum ada tools yang ditampilkan.' : 'No tools to display yet.';
                container.innerHTML = `<div class="empty-section-note">${esc(emptyMsg)}</div>`;
                return;
            }

            container.innerHTML = filtered.map(item => {
                const toolId = Number(item.id);
                const name = tVal(item.name);
                const cat = tVal(item.category).trim();
                const catLabel = formatToolCategoryLabel(cat);
                const role = tVal(item.role);
                const iconName = resolveToolIcon(item);
                return `
                <article class="tool-card">
                    <div class="card-actions">
                        <button type="button" class="btn-icon-item btn-edit-item" onclick="openEditModal('tool', ${toolId})" title="Edit" aria-label="Edit tool">${svgIcon('pencil')}</button>
                        <button type="button" class="btn-icon-item btn-del-item" onclick="deleteItem('tools', ${toolId}, this)" title="Hapus" aria-label="Delete tool">${svgIcon('trash')}</button>
                    </div>
                    <div class="tool-card-top">
                        <span class="tool-icon-box" aria-hidden="true">${svgIcon(iconName)}</span>
                        ${cat ? `<span class="tool-cat-pill" title="${esc(catLabel)}">${esc(catLabel)}</span>` : ''}
                    </div>
                    <h4 class="tool-name">${esc(name)}</h4>
                    ${role ? `<p class="tool-role">${esc(role)}</p>` : ''}
                </article>`;
            }).join('');
        }

        function formatEduDesc(desc) {
            if (!desc) return '';
            const lang = getActiveLang();
            const lines = String(desc).split('\n').map(l => l.replace(/^[•●▪▸\-*]\s*/, '').trim()).filter(Boolean);
            return lines.map(l => {
                const courseMatch = l.match(/^(Relevant\s+Courseworks?|Courseworks?|Fokus(?:\s+Studi)?|Mata\s+Kuliah(?:\s+Relevan)?)\s*:\s*(.+)$/i);
                if (courseMatch) {
                    const label = lang === 'id' ? 'Mata Kuliah Relevan' : 'Relevant Courseworks';
                    const items = courseMatch[2].split(',').map(s => s.trim()).filter(Boolean);
                    return `
                        <div>
                            <div class="edu-section-label">${esc(label)}</div>
                            <div class="edu-tags">${items.map(it => `<span class="edu-tag">${esc(it)}</span>`).join('')}</div>
                        </div>
                    `;
                }
                const awardMatch = l.match(/^(Awards?|Penghargaan|Honors?)\s*:\s*(.+)$/i);
                if (awardMatch) {
                    const label = lang === 'id' ? 'Penghargaan' : 'Honors & Scholarship';
                    const detail = awardMatch[2].trim();
                    return `
                        <div class="edu-award-quote">
                            <div class="edu-award-label">${esc(label)}</div>
                            <div class="edu-award-text">${esc(detail)}</div>
                        </div>
                    `;
                }
                return `<div class="edu-plain-line">${esc(l)}</div>`;
            }).join('');
        }

        function renderEducation() {
            const list = asList(dataCache.education);
            const container = document.getElementById('education-container');
            if (!container) return;
            container.innerHTML = list.map(item => {
                const descText = tVal(item.desc);
                const degreeText = normalizeCredibleText(tVal(item.degree));
                return `
                <article class="edu-card">
                    <div class="card-actions">
                        <button type="button" class="btn-icon-item btn-edit-item" onclick="openEditModal('edu', ${Number(item.id)})" title="Edit" aria-label="Edit education">${svgIcon('pencil')}</button>
                        <button type="button" class="btn-icon-item btn-del-item" onclick="deleteItem('education', ${Number(item.id)}, this)" title="Hapus" aria-label="Delete education">${svgIcon('trash')}</button>
                    </div>
                    <div class="edu-header-top">
                        <h3 class="edu-title">${esc(tVal(item.inst))}</h3>
                        <span class="edu-period">${esc(tVal(item.period))}</span>
                    </div>
                    <div class="edu-degree">${esc(degreeText)}</div>
                    <div class="edu-grade">${esc(tVal(item.grade))}</div>
                    ${descText ? `<div class="edu-details">${formatEduDesc(descText)}</div>` : ''}
                </article>`;
            }).join('');
        }

        function renderCertifications() {
            const list = asList(dataCache.certifications);
            const container = document.getElementById('cert-container');
            if (!container) return;
            if (!list.length) {
                const emptyMsg = getActiveLang() === 'id' ? 'Belum ada sertifikasi.' : 'No certifications yet.';
                container.innerHTML = `<div class="empty-section-note">${esc(emptyMsg)}</div>`;
                return;
            }
            container.innerHTML = `<div class="cert-list">${list.map(item => {
                const rawIssuer = tVal(item.issuer);
                const parts = rawIssuer.split('|').map(p => p.trim()).filter(Boolean);
                let issuerName = rawIssuer;
                let issuerYear = '';
                if (parts.length >= 2 && /^(?:19|20)\d{2}(?:\s*[–—-]\s*(?:19|20)\d{2})?$/.test(parts[parts.length - 1])) {
                    issuerYear = parts.pop();
                    issuerName = parts.join(' · ');
                }
                const title = normalizeCredibleText(tVal(item.title));
                return `
                <div class="cert-item">
                    <div class="card-actions">
                        <button type="button" class="btn-icon-item btn-edit-item" onclick="openEditModal('cert', ${Number(item.id)})" title="Edit" aria-label="Edit certification">${svgIcon('pencil')}</button>
                        <button type="button" class="btn-icon-item btn-del-item" onclick="deleteItem('certifications', ${Number(item.id)}, this)" title="Hapus" aria-label="Delete certification">${svgIcon('trash')}</button>
                    </div>
                    <div class="cert-row">
                        <div class="cert-main">
                            <h3 class="cert-title">${esc(title)}</h3>
                            <div class="cert-issuer">${esc(issuerName)}</div>
                        </div>
                        ${issuerYear ? `<span class="cert-year">${esc(issuerYear)}</span>` : ''}
                    </div>
                </div>`;
            }).join('')}</div>`;
        }

        function richText(text) {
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

        function renderProfileStats() {
            const host = document.getElementById('profileQuickStats');
            if (!host) return;
            const p = dataCache.profile || {};
            const defaults = defaultData.profile;
            const lang = getActiveLang();
            const rawStats = Array.isArray(p.stats) && p.stats.length ? p.stats : defaults.stats;
            const workCount = asList(dataCache.experiences).filter(item => inferExpCategory(item) === 'Work Experience').length;

            const normalized = rawStats.slice(0, 4).map((st, idx) => {
                let val = normalizeCredibleText(st.value || '');
                let lbl = normalizeCredibleText(st[lang] || st.en || st.id || '');

                // Dynamically compute experience count so Hero never contradicts the Experience list
                const isRoleStat = /\broles?\b|\bpengalaman\b|\bintern\b|\bbmkg\b/i.test(`${val} ${lbl}`);
                if (isRoleStat && workCount > 0) {
                    val = lang === 'id' ? `${workCount} Pengalaman` : `${workCount} Roles`;
                    if (workCount >= 3 && !/lebih|r&d/i.test(lbl)) {
                        lbl = lang === 'id' ? 'R&D IoT, Fullstack & BMKG' : 'IoT R&D, Fullstack & BMKG';
                    }
                }
                // Normalize GPA label spacing
                if (idx === 0 && /S\.Tr\.T\./i.test(lbl)) {
                    lbl = lang === 'id' ? 'S.Tr.T. Teknik Komputer, PENS' : 'S.Tr.T. Computer Engineering, PENS';
                }
                return { val, lbl };
            });

            host.innerHTML = normalized.map(st => `
                <div class="stat-item">
                    <div class="val">${esc(st.val)}</div>
                    <div class="lbl">${esc(st.lbl)}</div>
                </div>
            `).join('');
        }

        function applyCvButtonTarget(btn, validCv, fileName) {
            if (!btn) return;
            if (!validCv) {
                btn.style.display = 'none';
                return;
            }
            if (validCv.startsWith('data:application/pdf') && activeCvBlobUrl) {
                btn.href = activeCvBlobUrl;
                btn.setAttribute('download', fileName || 'CV_Fathurrahman_Firdaus_Eng_2026.pdf');
                btn.style.display = 'inline-flex';
            } else if (/^https?:\/\//i.test(validCv)) {
                btn.href = validCv;
                btn.removeAttribute('download');
                btn.style.display = 'inline-flex';
            } else {
                btn.href = validCv;
                btn.setAttribute('download', fileName || validCv.split('/').pop() || 'CV_Fathurrahman_Firdaus_Eng_2026.pdf');
                btn.style.display = 'inline-flex';
            }
        }

        function renderProfile() {
            const p = dataCache.profile || {};
            const defaults = defaultData.profile;
            const lang = getActiveLang();
            const badge = p.badge || defaults.badge;
            const subtitle = p.subtitle || defaults.subtitle;
            const cardRole = p.cardRole || defaults.cardRole;

            const avatarBox = document.getElementById('avatarBox');
            const validAvatar = safeUrl(p.avatarUrl, true);
            if (avatarBox) {
                avatarBox.innerHTML = validAvatar
                    ? `<img src="${esc(validAvatar)}" alt="Fathurrahman Firdaus">`
                    : svgIcon('user');
            }

            const kickerEl = document.getElementById('heroKickerText');
            if (kickerEl) {
                const rawBadge = badge[lang] || badge.en || badge.id || '';
                const isLegacyStatusPill = /open\s+for\s+job/i.test(rawBadge);
                kickerEl.textContent = isLegacyStatusPill ? defaults.badge[lang] : rawBadge;
            }

            const heroNameEl = document.getElementById('heroNameText');
            if (heroNameEl) {
                const fullName = (p.cardName && p.cardName.length > (p.name || '').length)
                    ? p.cardName
                    : (p.name || defaults.name);
                heroNameEl.textContent = fullName;
            }

            const subtitleEl = document.getElementById('heroSubtitleText');
            if (subtitleEl) {
                const rawSub = normalizeCredibleText(subtitle[lang] || subtitle.en || subtitle.id || defaults.subtitle[lang]);
                subtitleEl.innerHTML = richText(rawSub);
            }

            const cardNameEl = document.getElementById('profileCardName');
            if (cardNameEl) cardNameEl.textContent = p.cardName || p.name || defaults.cardName;

            const cardRoleEl = document.getElementById('profileCardRole');
            if (cardRoleEl) {
                cardRoleEl.textContent = normalizeCredibleText(cardRole[lang] || cardRole.en || cardRole.id || defaults.cardRole[lang]);
            }

            const locEl = document.getElementById('profileCardLocation');
            if (locEl) {
                const locText = tVal(p.location) || tVal(defaults.location);
                if (locText) {
                    locEl.innerHTML = `${svgIcon('map-pin')} <span>${esc(locText)}</span>`;
                    locEl.style.display = 'inline-flex';
                } else {
                    locEl.style.display = 'none';
                }
            }

            renderProfileStats();

            const validGithub = safeUrl(p.githubUrl || defaults.githubUrl);
            const githubLink = document.getElementById('githubSocialLink');
            if (githubLink) {
                if (validGithub) { githubLink.href = validGithub; githubLink.style.display = 'inline-flex'; }
                else { githubLink.style.display = 'none'; }
            }
            const contactGithubRow = document.getElementById('contactGithubRow');
            const contactGithubLink = document.getElementById('contactGithubLink');
            const contactGithubLabel = document.getElementById('contactGithubLabel');
            if (contactGithubRow && contactGithubLink) {
                if (validGithub) {
                    contactGithubLink.href = validGithub;
                    if (contactGithubLabel) contactGithubLabel.textContent = validGithub.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');
                    contactGithubRow.style.display = 'flex';
                } else {
                    contactGithubRow.style.display = 'none';
                }
            }

            const rawCv = p.cvUrl !== undefined ? p.cvUrl : defaults.cvUrl;
            const validCv = safeUrl(rawCv, false, true);
            if (activeCvBlobUrl) {
                URL.revokeObjectURL(activeCvBlobUrl);
                activeCvBlobUrl = null;
            }
            if (validCv && validCv.startsWith('data:application/pdf')) {
                activeCvBlobUrl = dataUrlToPdfBlobUrl(validCv);
            }
            applyCvButtonTarget(document.getElementById('cvDownloadBtn'), validCv, p.cvFileName);
            applyCvButtonTarget(document.getElementById('mobileCvDownloadBtn'), validCv, p.cvFileName);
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
                document.getElementById(`pf-stat${i + 1}-value`).value = st.value || '';
                document.getElementById(`pf-stat${i + 1}-id`).value = st.id || '';
                document.getElementById(`pf-stat${i + 1}-en`).value = st.en || '';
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
                name: document.getElementById('pf-name').value.trim() || defaultData.profile.name,
                subtitle: {
                    id: document.getElementById('pf-subtitle-id').value.trim(),
                    en: document.getElementById('pf-subtitle-en').value.trim()
                },
                cardName: document.getElementById('pf-card-name').value.trim() || defaultData.profile.cardName,
                cardRole: {
                    id: document.getElementById('pf-card-role-id').value.trim(),
                    en: document.getElementById('pf-card-role-en').value.trim()
                },
                stats
            };
            persistSection('profile');
            renderProfile();
            closeModal('modal-profile');
            showToast('Perubahan beranda disimpan.');
        }
