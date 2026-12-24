/**
 * Главный контроллер Physics 7 Lab.
 * Связывает дизайн, темы, живой фон, умный поиск, карточки, модалки,
 * конвертер единиц, шпаргалку, избранное и тренажёр.
 */
(function () {
  const FAV_KEY = 'physics7_favorites';
  const THEME_KEY = 'physics7_theme';

  let activeTab = 'formulas';
  let activeCategory = 'all';
  let favorites = loadFavorites();
  let bgEngine = null;
  let toastTimer = null;

  /* ---------- Утилиты ---------- */
  function loadFavorites() {
    try {
      const raw = localStorage.getItem(FAV_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveFavorites() {
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(favorites));
    } catch (e) {}
  }

  function toggleFavorite(id, btnEl) {
    const idx = favorites.indexOf(id);
    if (idx === -1) {
      favorites.push(id);
      showToast('Добавлено в избранное ⭐');
    } else {
      favorites.splice(idx, 1);
      showToast('Убрано из избранного');
    }
    saveFavorites();
    updateFavBadge();
    if (btnEl) {
      btnEl.classList.toggle('active', favorites.includes(id));
      btnEl.classList.remove('pop');
      void btnEl.offsetWidth;
      btnEl.classList.add('pop');
    }
    if (activeTab === 'favorites') {
      renderTabContent();
    }
  }

  function updateFavBadge() {
    const badge = document.getElementById('favCountBadge');
    if (!badge) return;
    badge.textContent = favorites.length;
    badge.style.display = favorites.length > 0 ? 'inline-flex' : 'none';
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 2300);
  }
  window.showToast = showToast;

  function copyFormula(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(`Скопировано: ${text}`),
        () => fallbackCopy(text)
      );
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(`Скопировано: ${text}`);
    } catch (e) {
      showToast('Не удалось скопировать');
    }
    document.body.removeChild(ta);
  }

  /* ---------- Тема с плавной волной ---------- */
  function initTheme() {
    let saved = 'dark';
    try {
      saved = localStorage.getItem(THEME_KEY) || 'dark';
    } catch (e) {}
    document.documentElement.setAttribute('data-theme', saved);
    updateThemeBtn(saved);
  }

  function updateThemeBtn(theme) {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;
    const isDark = theme === 'dark';
    btn.setAttribute('aria-label', isDark ? 'Включить светлую тему' : 'Включить тёмную тему');
    btn.title = isDark ? 'Светлая тема («Чистый лист науки»)' : 'Тёмная тема («Ночная лаборатория»)';
    btn.innerHTML = isDark
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg><span class="theme-lbl">Светлая</span>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg><span class="theme-lbl">Тёмная</span>`;
  }

  function toggleTheme(e) {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    const apply = () => {
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem(THEME_KEY, next); } catch (err) {}
      updateThemeBtn(next);
      if (bgEngine && bgEngine.settings.paused) bgEngine.renderFrame(0);
    };

    const rect = e && e.currentTarget ? e.currentTarget.getBoundingClientRect() : null;
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 60;
    const y = rect ? rect.top + rect.height / 2 : 30;
    const maxR = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const transition = document.startViewTransition(apply);
      transition.ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${maxR}px at ${x}px ${y}px)`] },
          { duration: 520, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
        );
      }).catch(() => {});
    } else {
      // Фоллбэк: мягкая волна-оверлей
      const wave = document.createElement('div');
      wave.className = 'theme-wave';
      wave.style.left = `${x}px`;
      wave.style.top = `${y}px`;
      wave.style.background = next === 'light' ? 'rgba(250, 247, 240, 0.92)' : 'rgba(11, 15, 28, 0.92)';
      document.body.appendChild(wave);
      requestAnimationFrame(() => wave.classList.add('expand'));
      setTimeout(apply, 190);
      setTimeout(() => wave.remove(), 580);
    }
  }

  /* ---------- Скользящий индикатор вкладок ---------- */
  function moveTabIndicator() {
    const nav = document.getElementById('tabsNav');
    const indicator = document.getElementById('tabIndicator');
    const activeBtn = nav ? nav.querySelector(`.tab-btn[data-tab="${activeTab}"]`) : null;
    if (!nav || !indicator || !activeBtn) return;

    const navRect = nav.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const scrollLeft = nav.scrollLeft || 0;
    indicator.style.width = `${btnRect.width}px`;
    indicator.style.transform = `translateX(${btnRect.left - navRect.left + scrollLeft}px)`;
  }

  function switchTab(tabId) {
    activeTab = tabId;
    document.querySelectorAll('.tab-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === tabId);
    });
    moveTabIndicator();
    renderTabContent();

    const main = document.getElementById('mainContent');
    if (main && window.scrollY > 360) {
      main.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  /* ---------- 3D наклон и блик на карточках ---------- */
  function attachCardTilt(root) {
    if (window.matchMedia('(hover: none)').matches) return;
    root.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        const rx = (0.5 - py) * 7;
        const ry = (px - 0.5) * 9;
        card.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
        card.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
        card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* ---------- Каскадное появление ---------- */
  function observeReveal(root) {
    const items = root.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in-view'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('in-view');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    items.forEach((el, i) => {
      el.style.transitionDelay = `${Math.min((i % 8) * 45, 320)}ms`;
      io.observe(el);
    });
  }

  /* ---------- Рендер карточки формулы ---------- */
  function formulaCardHTML(f) {
    const cat = (window.PHYSICS_CATEGORIES || []).find((c) => c.id === f.category) || {};
    const isFav = favorites.includes(f.id);
    const diffDots = [1, 2, 3, 4].map((d) => `<span class="diff-dot ${d <= f.difficulty ? 'on' : ''}"></span>`).join('');
    return `
      <article class="formula-card tilt-card reveal" data-open-formula="${f.id}" style="--card-accent:${cat.accent || '#38bdf8'};--card-accent-soft:${cat.accentSoft || 'rgba(56,189,248,0.12)'}">
        <div class="card-sheen"></div>
        <div class="fc-head">
          <span class="fc-cat-badge">${cat.icon || '📘'} ${cat.shortTitle || ''}</span>
          <div class="fc-actions" onclick="event.stopPropagation()">
            <button type="button" class="icon-mini-btn copy-btn" data-copy-formula="${window.MathRender.escapeHtml(f.plain)}" title="Копировать формулу">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
            </button>
            <button type="button" class="icon-mini-btn fav-btn ${isFav ? 'active' : ''}" data-fav-id="${f.id}" title="В избранное">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            </button>
          </div>
        </div>

        <h3 class="fc-card-title">${window.MathRender.escapeHtml(f.title)}</h3>

        <div class="fc-math-box">
          ${window.MathRender.render(f.latex, f.plain, true)}
        </div>

        <p class="fc-card-summary">${window.MathRender.escapeHtml(f.summary)}</p>

        <div class="fc-foot">
          <span class="diff-wrap" title="Сложность ${f.difficulty} из 4">${diffDots}</span>
          <span class="open-hint">Подробнее + калькулятор →</span>
        </div>
      </article>
    `;
  }

  function bindFormulaCardEvents(container) {
    container.querySelectorAll('[data-open-formula]').forEach((card) => {
      card.addEventListener('click', () => openFormulaModal(card.dataset.openFormula));
    });
    container.querySelectorAll('[data-copy-formula]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        copyFormula(btn.dataset.copyFormula);
      });
    });
    container.querySelectorAll('[data-fav-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(btn.dataset.favId, btn);
        const svg = btn.querySelector('svg');
        if (svg) svg.setAttribute('fill', favorites.includes(btn.dataset.favId) ? 'currentColor' : 'none');
      });
    });
    attachCardTilt(container);
    observeReveal(container);
  }

  /* ---------- Модальное окно формулы ---------- */
  function openFormulaModal(id) {
    const f = (window.PHYSICS_FORMULAS || []).find((x) => x.id === id);
    if (!f) return;
    const cat = (window.PHYSICS_CATEGORIES || []).find((c) => c.id === f.category) || {};
    const modal = document.getElementById('formulaModal');
    const body = document.getElementById('formulaModalBody');
    const isFav = favorites.includes(f.id);

    let activeDerived = 0;

    const renderModal = () => {
      const derived = f.derived || [];
      const curD = derived[activeDerived] || { latex: f.latex, plain: f.plain, label: 'Основная' };

      body.innerHTML = `
        <div class="modal-top">
          <span class="fc-cat-badge" style="--card-accent:${cat.accent};--card-accent-soft:${cat.accentSoft}">${cat.icon || ''} ${cat.title || ''}</span>
          <div class="modal-top-actions">
            <button type="button" class="btn-ghost btn-sm" id="modalCopyBtn">📋 Копировать</button>
            <button type="button" class="btn-ghost btn-sm ${isFav ? 'is-fav' : ''}" id="modalFavBtn">
              ${favorites.includes(f.id) ? '★ В избранном' : '☆ В избранное'}
            </button>
          </div>
        </div>

        <h2 class="modal-title">${window.MathRender.escapeHtml(f.title)}</h2>

        <div class="modal-formula-hero" style="--card-accent:${cat.accent || '#38bdf8'}">
          ${window.MathRender.render(curD.latex, curD.plain, true)}
        </div>

        ${derived.length > 1 ? `
          <div class="derived-switcher">
            <span class="ds-label">Выведенные формулы:</span>
            <div class="ds-pills">
              ${derived.map((d, i) => `
                <button type="button" class="ds-pill ${i === activeDerived ? 'active' : ''}" data-didx="${i}">
                  ${d.label}
                </button>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <div class="modal-vars">
          <h4>Обозначения и единицы СИ</h4>
          <div class="vars-grid">
            ${(f.variables || []).map((v) => `
              <div class="var-chip">
                <span class="var-sym">${window.MathRender.render(v.latex || v.symbol, v.symbol, false)}</span>
                <span class="var-info">
                  <strong>${window.MathRender.escapeHtml(v.name)}</strong>
                  <small>${window.MathRender.escapeHtml(v.unit)}</small>
                </span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="modal-explain">
          <h4>Простыми словами</h4>
          <p>${window.MathRender.escapeHtml(f.explanation)}</p>
        </div>

        ${f.example ? `
          <div class="modal-example">
            <h4>Пример задачи с решением</h4>
            <p class="ex-given">${window.MathRender.escapeHtml(f.example.given)}</p>
            <ol class="ex-steps">
              ${f.example.steps.map((s) => `<li>${window.MathRender.escapeHtml(s)}</li>`).join('')}
            </ol>
            <div class="ex-answer">Ответ: <strong>${window.MathRender.escapeHtml(f.example.answer)}</strong></div>
          </div>
        ` : ''}

        <div id="modalCalculatorMount"></div>
      `;

      body.querySelectorAll('[data-didx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeDerived = parseInt(btn.dataset.didx, 10);
          renderModal();
        });
      });

      body.querySelector('#modalCopyBtn').addEventListener('click', () => copyFormula(curD.plain));
      body.querySelector('#modalFavBtn').addEventListener('click', () => {
        toggleFavorite(f.id);
        body.querySelector('#modalFavBtn').textContent = favorites.includes(f.id) ? '★ В избранном' : '☆ В избранное';
        // обновим звездочки на фоне
        document.querySelectorAll(`.fav-btn[data-fav-id="${f.id}"]`).forEach((b) => {
          const on = favorites.includes(f.id);
          b.classList.toggle('active', on);
          const svg = b.querySelector('svg');
          if (svg) svg.setAttribute('fill', on ? 'currentColor' : 'none');
        });
      });

      window.FormulaCalculator.mount(body.querySelector('#modalCalculatorMount'), f);
    };

    renderModal();
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('open');
    if (!document.querySelector('.modal-backdrop.open')) {
      document.body.style.overflow = '';
    }
  }

  /* ---------- Вкладки контента ---------- */
  function renderTabContent() {
    const root = document.getElementById('tabContent');
    if (!root) return;

    if (activeTab === 'formulas') renderFormulasTab(root);
    else if (activeTab === 'units') renderUnitsTab(root);
    else if (activeTab === 'symbols') renderSymbolsTab(root);
    else if (activeTab === 'concepts') renderConceptsTab(root);
    else if (activeTab === 'facts') renderFactsTab(root);
    else if (activeTab === 'cheatsheet') renderCheatsheetTab(root);
    else if (activeTab === 'trainer') window.PhysicsTrainer.mount(root);
    else if (activeTab === 'favorites') renderFavoritesTab(root);
  }

  function renderFormulasTab(root) {
    const cats = window.PHYSICS_CATEGORIES || [];
    const all = window.PHYSICS_FORMULAS || [];
    const list = activeCategory === 'all' ? all : all.filter((f) => f.category === activeCategory);

    root.innerHTML = `
      <div class="category-bar">
        <button type="button" class="cat-chip ${activeCategory === 'all' ? 'active' : ''}" data-cat="all">
          ✨ Все разделы <span class="cat-count">${all.length}</span>
        </button>
        ${cats.map((c) => {
          const count = all.filter((f) => f.category === c.id).length;
          return `
            <button type="button" class="cat-chip ${activeCategory === c.id ? 'active' : ''}" data-cat="${c.id}" style="--chip-accent:${c.accent}">
              ${c.icon} ${c.shortTitle} <span class="cat-count">${count}</span>
            </button>
          `;
        }).join('')}
      </div>

      ${activeCategory !== 'all' ? (() => {
        const c = cats.find((x) => x.id === activeCategory);
        return c ? `<div class="cat-banner" style="--card-accent:${c.accent}"><span class="cb-icon">${c.icon}</span><div><h3>${c.title}</h3><p>${c.description}</p></div></div>` : '';
      })() : ''}

      <div class="formulas-grid">
        ${list.map(formulaCardHTML).join('')}
      </div>
    `;

    root.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.cat;
        renderFormulasTab(root);
      });
    });

    bindFormulaCardEvents(root);
  }

  function renderUnitsTab(root) {
    const data = window.PHYSICS_UNITS || { measurementRules: [], groups: [] };
    root.innerHTML = `
      <section class="units-rules-grid">
        ${data.measurementRules.map((r) => `
          <div class="info-card tilt-card reveal">
            <div class="card-sheen"></div>
            <span class="fc-cat-badge">📏 Измерения</span>
            <h3>${window.MathRender.escapeHtml(r.title)}</h3>
            <div class="fc-math-box">${window.MathRender.render(r.latex, r.plain, true)}</div>
            <p>${window.MathRender.escapeHtml(r.description)}</p>
            <div class="mini-example">💡 ${window.MathRender.escapeHtml(r.example)}</div>
          </div>
        `).join('')}
      </section>

      <section class="unit-converter-card reveal">
        <div class="uc-head">
          <h3>⚡ Интерактивный переводчик в систему СИ</h3>
          <p>Введи число и выбери величину — мгновенный перевод!</p>
        </div>
        <div class="uc-controls">
          <select id="ucGroup" class="uc-select">
            ${data.groups.map((g) => `<option value="${g.id}">${g.icon} ${g.title} → ${g.siUnit}</option>`).join('')}
          </select>
          <input id="ucVal" type="number" step="any" value="1" class="uc-input" inputmode="decimal" />
          <select id="ucUnit" class="uc-select"></select>
          <div class="uc-result" id="ucResult">—</div>
        </div>
      </section>

      <section class="units-grid">
        ${data.groups.map((g) => `
          <div class="unit-card reveal">
            <div class="unit-card-head">
              <span>${g.icon}</span>
              <h4>${g.title}</h4>
              <span class="si-badge">СИ: ${g.siUnit}</span>
            </div>
            <ul class="unit-list">
              ${g.items.map((it) => `<li><span>${it.from}</span><strong>${it.to}</strong></li>`).join('')}
            </ul>
            <p class="unit-tip">💡 ${g.tip}</p>
          </div>
        `).join('')}
      </section>
    `;

    const groupSel = root.querySelector('#ucGroup');
    const unitSel = root.querySelector('#ucUnit');
    const valInp = root.querySelector('#ucVal');
    const resBox = root.querySelector('#ucResult');

    const fillUnits = () => {
      const g = data.groups.find((x) => x.id === groupSel.value);
      if (!g) return;
      const selectable = g.items.filter((i) => !i.hideInSelect);
      unitSel.innerHTML = selectable.map((i, idx) => `<option value="${idx}">${i.label}</option>`).join('');
      calc();
    };

    const calc = () => {
      const g = data.groups.find((x) => x.id === groupSel.value);
      if (!g) return;
      const selectable = g.items.filter((i) => !i.hideInSelect);
      const u = selectable[parseInt(unitSel.value, 10)] || selectable[0];
      const num = parseFloat(String(valInp.value).replace(',', '.'));
      if (isNaN(num)) {
        resBox.textContent = '—';
        return;
      }
      const out = num * u.factor;
      resBox.textContent = `= ${window.FormulaCalculator.formatNum(out)} ${g.siUnit}`;
    };

    groupSel.addEventListener('change', fillUnits);
    unitSel.addEventListener('change', calc);
    valInp.addEventListener('input', calc);
    fillUnits();

    attachCardTilt(root);
    observeReveal(root);
  }

  function renderSymbolsTab(root) {
    const syms = window.PHYSICS_SYMBOLS || [];
    root.innerHTML = `
      <div class="section-intro">
        <h2>Греческий алфавит и главные ловушки «Не путай!»</h2>
        <p>Научись уверенно читать и писать символы физики, чтобы никогда не путать плотность ρ с давлением p.</p>
      </div>
      <div class="symbols-grid">
        ${syms.map((s) => `
          <article class="symbol-card tilt-card reveal">
            <div class="card-sheen"></div>
            <div class="sym-top">
              <div class="sym-glyph">${window.MathRender.escapeHtml(s.symbol)}</div>
              <div class="sym-meta">
                <h3>${window.MathRender.escapeHtml(s.name)} <span class="sym-trans">${window.MathRender.escapeHtml(s.transcription)}</span></h3>
                <span class="sym-alpha">${window.MathRender.escapeHtml(s.alphabet)} буква</span>
              </div>
            </div>
            <p class="sym-meaning"><strong>Обозначает:</strong> ${window.MathRender.escapeHtml(s.meaning)} <small>(${window.MathRender.escapeHtml(s.unit)})</small></p>
            <p class="sym-write">✍️ <strong>Как писать:</strong> ${window.MathRender.escapeHtml(s.howToWrite)}</p>
            ${s.dontConfuseWith ? `
              <div class="dont-confuse-box">
                <div class="dc-title">⚠️ ${window.MathRender.escapeHtml(s.dontConfuseWith.title)}</div>
                <p>${window.MathRender.escapeHtml(s.dontConfuseWith.explanation)}</p>
              </div>
            ` : ''}
          </article>
        `).join('')}
      </div>
    `;
    attachCardTilt(root);
    observeReveal(root);
  }

  function renderConceptsTab(root) {
    const list = window.PHYSICS_CONCEPTS || [];
    root.innerHTML = `
      <div class="section-intro">
        <h2>Понятия, единицы СИ и великие учёные</h2>
        <p>Объяснения «на пальцах» — без скучного канцелярита и сложных определений.</p>
      </div>
      <div class="concepts-grid">
        ${list.map((c) => `
          <article class="concept-card tilt-card reveal">
            <div class="card-sheen"></div>
            <div class="concept-top">
              <span class="fc-cat-badge">${window.MathRender.escapeHtml(c.badge)}</span>
              <span class="concept-years">${window.MathRender.escapeHtml(c.years)}</span>
            </div>
            <h3>${window.MathRender.escapeHtml(c.title)}</h3>
            <div class="concept-unit-pill">${window.MathRender.escapeHtml(c.unit)}</div>
            <p class="concept-desc">${window.MathRender.escapeHtml(c.plainExplanation)}</p>
            <div class="mini-example">✨ ${window.MathRender.escapeHtml(c.keyFact)}</div>
            ${c.relatedFormulas && c.relatedFormulas.length ? `
              <div class="related-links">
                ${c.relatedFormulas.map((fid) => {
                  const f = (window.PHYSICS_FORMULAS || []).find((x) => x.id === fid);
                  return f ? `<button type="button" class="mini-link-pill" data-open-formula="${f.id}">${f.shortName}</button>` : '';
                }).join('')}
              </div>
            ` : ''}
          </article>
        `).join('')}
      </div>
    `;
    bindFormulaCardEvents(root);
  }

  function renderFactsTab(root) {
    const facts = window.PHYSICS_FACTS || [];
    root.innerHTML = `
      <div class="section-intro">
        <h2>Удивительная физика вокруг нас</h2>
        <p>Короткие факты, которые тихо всплывают на живом фоне и помогают запомнить законы навсегда.</p>
      </div>
      <div class="facts-grid">
        ${facts.map((fact) => `
          <article class="fact-card tilt-card reveal">
            <div class="card-sheen"></div>
            <span class="fc-cat-badge">✦ ${window.MathRender.escapeHtml(fact.category)}</span>
            <h3>${window.MathRender.escapeHtml(fact.title)}</h3>
            <p>${window.MathRender.escapeHtml(fact.text)}</p>
          </article>
        `).join('')}
      </div>
    `;
    attachCardTilt(root);
    observeReveal(root);
  }

  function renderCheatsheetTab(root) {
    const cats = window.PHYSICS_CATEGORIES || [];
    const all = window.PHYSICS_FORMULAS || [];
    root.innerHTML = `
      <div class="cheatsheet-head">
        <div>
          <h2>Шпаргалка по физике · 7 класс</h2>
          <p>Компактная таблица всех формул для быстрого повторения перед контрольной или печати в PDF.</p>
        </div>
        <button type="button" class="btn-primary no-print" id="printCheatBtn">🖨 Распечатать / PDF</button>
      </div>

      <div class="cheatsheet-table-wrap">
        <table class="cheatsheet-table">
          <thead>
            <tr>
              <th>Раздел</th>
              <th>Название</th>
              <th>Формула</th>
              <th>Главный смысл</th>
            </tr>
          </thead>
          <tbody>
            ${cats.map((c) => {
              const items = all.filter((f) => f.category === c.id);
              return items.map((f, idx) => `
                <tr>
                  <td class="cs-cat">${idx === 0 ? `${c.icon} ${c.shortTitle}` : ''}</td>
                  <td class="cs-name">
                    <button type="button" class="cs-link" data-open-formula="${f.id}">${window.MathRender.escapeHtml(f.title)}</button>
                  </td>
                  <td class="cs-math">${window.MathRender.render(f.latex, f.plain, false)}</td>
                  <td class="cs-desc">${window.MathRender.escapeHtml(f.summary)}</td>
                </tr>
              `).join('');
            }).join('')}
          </tbody>
        </table>
      </div>
    `;

    root.querySelector('#printCheatBtn').addEventListener('click', () => window.print());
    root.querySelectorAll('[data-open-formula]').forEach((el) => {
      el.addEventListener('click', () => openFormulaModal(el.dataset.openFormula));
    });
  }

  function renderFavoritesTab(root) {
    const favs = (window.PHYSICS_FORMULAS || []).filter((f) => favorites.includes(f.id));
    if (favs.length === 0) {
      root.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">⭐</div>
          <h3>Пока в избранном пусто</h3>
          <p>Нажми на звёздочку на любой формуле, чтобы собрать свою личную подборку к контрольной.</p>
          <button type="button" class="btn-primary" id="goToFormulasBtn">Перейти к формулам</button>
        </div>
      `;
      root.querySelector('#goToFormulasBtn').addEventListener('click', () => switchTab('formulas'));
      return;
    }
    root.innerHTML = `
      <div class="section-intro">
        <h2>Твоё избранное (${favs.length})</h2>
        <p>Сохранённые формулы хранятся прямо в браузере и всегда под рукой.</p>
      </div>
      <div class="formulas-grid">${favs.map(formulaCardHTML).join('')}</div>
    `;
    bindFormulaCardEvents(root);
  }

  /* ---------- Умный поиск (Ctrl+K / /) ---------- */
  function openSearchModal(initialQuery = '') {
    const modal = document.getElementById('searchModal');
    const inp = document.getElementById('searchModalInput');
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    inp.value = initialQuery;
    renderSearchResults(initialQuery);
    setTimeout(() => inp.focus(), 40);
  }

  function renderSearchResults(query) {
    const out = document.getElementById('searchResults');
    const q = String(query || '').trim();

    if (!q) {
      const history = window.SmartSearch.getHistory();
      out.innerHTML = `
        ${history.length ? `
          <div class="sr-section">
            <div class="sr-head">
              <span>Недавние поиски</span>
              <button type="button" class="sr-clear-btn" id="clearHistBtn">Очистить</button>
            </div>
            <div class="sr-chips">
              ${history.map((h) => `<button type="button" class="sr-chip" data-sr-q="${window.MathRender.escapeHtml(h)}">🕒 ${window.MathRender.escapeHtml(h)}</button>`).join('')}
            </div>
          </div>
        ` : ''}
        <div class="sr-section">
          <div class="sr-head"><span>Попробуй спросить</span></div>
          <div class="sr-chips">
            ${['что такое Ньютон', 'ро', 'буква p с хвостиком', 'ρ vs p', 'как найти скорость', 'сила воды', 'закон Архимеда', 'КПД', 'рычаг', 'Паскаль'].map((s) => `
              <button type="button" class="sr-chip" data-sr-q="${s}">✨ ${s}</button>
            `).join('')}
          </div>
        </div>
      `;
      out.querySelectorAll('[data-sr-q]').forEach((b) => {
        b.addEventListener('click', () => {
          const inp = document.getElementById('searchModalInput');
          inp.value = b.dataset.srQ;
          renderSearchResults(b.dataset.srQ);
          window.SmartSearch.addHistory(b.dataset.srQ);
        });
      });
      const clearBtn = out.querySelector('#clearHistBtn');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          window.SmartSearch.clearHistory();
          renderSearchResults('');
        });
      }
      return;
    }

    const res = window.SmartSearch.search(q);
    let html = '';

    if (res.warnings.length > 0) {
      html += res.warnings.map((w) => `
        <div class="sr-warning">
          <strong>⚠️ ${window.MathRender.escapeHtml(w.title)}</strong>
          <p>${window.MathRender.escapeHtml(w.text)}</p>
        </div>
      `).join('');
    }

    if (res.concepts.length > 0) {
      html += `<div class="sr-section"><div class="sr-head"><span>Энциклопедия понятий и учёных</span></div>`;
      html += res.concepts.map((c) => `
        <div class="sr-answer-card">
          <div class="sra-top">
            <span class="fc-cat-badge">${window.MathRender.escapeHtml(c.badge)}</span>
            <span class="sra-unit">${window.MathRender.escapeHtml(c.unit)}</span>
          </div>
          <h4>${window.SmartSearch.highlight(c.title, q)}</h4>
          <p>${window.SmartSearch.highlight(c.plainExplanation, q)}</p>
          ${c.relatedFormulas && c.relatedFormulas.length ? `
            <div class="related-links">
              ${c.relatedFormulas.map((fid) => {
                const f = (window.PHYSICS_FORMULAS || []).find((x) => x.id === fid);
                return f ? `<button type="button" class="mini-link-pill" data-sr-formula="${f.id}">${f.shortName}</button>` : '';
              }).join('')}
            </div>
          ` : ''}
        </div>
      `).join('');
      html += `</div>`;
    }

    if (res.symbols.length > 0) {
      html += `<div class="sr-section"><div class="sr-head"><span>Символы и греческие буквы</span></div>`;
      html += res.symbols.map((s) => `
        <div class="sr-symbol-row">
          <div class="sr-sym-glyph">${window.MathRender.escapeHtml(s.symbol)}</div>
          <div>
            <strong>${window.SmartSearch.highlight(s.name, q)} ${window.MathRender.escapeHtml(s.transcription)}</strong>
            <p>${window.SmartSearch.highlight(s.meaning, q)} · <small>${window.MathRender.escapeHtml(s.unit)}</small></p>
          </div>
        </div>
      `).join('');
      html += `</div>`;
    }

    if (res.formulas.length > 0) {
      html += `<div class="sr-section"><div class="sr-head"><span>Формулы</span></div>`;
      html += res.formulas.map((f) => `
        <button type="button" class="sr-formula-row" data-sr-formula="${f.id}">
          <div class="srf-text">
            <strong>${window.SmartSearch.highlight(f.title, q)}</strong>
            <small>${window.SmartSearch.highlight(f.summary, q)}</small>
          </div>
          <div class="srf-math">${window.MathRender.render(f.latex, f.plain, false)}</div>
        </button>
      `).join('');
      html += `</div>`;
    }

    if (res.nothingFound) {
      html += `
        <div class="sr-empty">
          <strong>По запросу «${window.MathRender.escapeHtml(q)}» точного совпадения нет.</strong>
          <p>Попробуй сформулировать проще — или посмотри популярные разделы:</p>
          <div class="sr-section">
            ${res.related.map((f) => `
              <button type="button" class="sr-formula-row" data-sr-formula="${f.id}">
                <div class="srf-text"><strong>${window.MathRender.escapeHtml(f.title)}</strong></div>
                <div class="srf-math">${window.MathRender.render(f.latex, f.plain, false)}</div>
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }

    out.innerHTML = html;
    out.querySelectorAll('[data-sr-formula]').forEach((el) => {
      el.addEventListener('click', () => {
        window.SmartSearch.addHistory(q);
        closeModal('searchModal');
        openFormulaModal(el.dataset.srFormula);
      });
    });
  }

  /* ---------- Настройки фона ---------- */
  function initSettings() {
    const btn = document.getElementById('settingsToggle');
    const pop = document.getElementById('settingsPopover');
    if (!btn || !pop || !bgEngine) return;

    const speedInp = document.getElementById('bgSpeed');
    const jitterInp = document.getElementById('bgJitter');
    const densityInp = document.getElementById('bgDensity');
    const factsChk = document.getElementById('bgFacts');
    const pauseChk = document.getElementById('bgPause');

    const syncUI = () => {
      speedInp.value = bgEngine.settings.speed;
      jitterInp.value = bgEngine.settings.jitter;
      densityInp.value = bgEngine.settings.density;
      factsChk.checked = !!bgEngine.settings.showFacts;
      pauseChk.checked = !!bgEngine.settings.paused;
    };
    syncUI();

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      pop.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
      if (!pop.contains(e.target) && e.target !== btn) pop.classList.remove('open');
    });

    speedInp.addEventListener('input', () => bgEngine.updateSettings({ speed: parseFloat(speedInp.value) }));
    jitterInp.addEventListener('input', () => bgEngine.updateSettings({ jitter: parseFloat(jitterInp.value) }));
    densityInp.addEventListener('input', () => bgEngine.updateSettings({ density: parseFloat(densityInp.value) }));
    factsChk.addEventListener('change', () => bgEngine.updateSettings({ showFacts: factsChk.checked }));
    pauseChk.addEventListener('change', () => bgEngine.updateSettings({ paused: pauseChk.checked }));
  }

  /* ---------- Инициализация ---------- */
  function init() {
    initTheme();
    bgEngine = new window.PhysicsCanvasBg('physicsBgCanvas');
    initSettings();
    updateFavBadge();

    document.getElementById('themeToggle').addEventListener('click', toggleTheme);

    // Вкладки
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });
    window.addEventListener('resize', moveTabIndicator);

    // Кнопка поиска в хедере и hero
    document.getElementById('headerSearchBtn').addEventListener('click', () => openSearchModal(''));
    document.getElementById('heroSearchTrigger').addEventListener('click', () => openSearchModal(''));
    document.querySelectorAll('[data-quick-search]').forEach((chip) => {
      chip.addEventListener('click', () => {
        window.SmartSearch.addHistory(chip.dataset.quickSearch);
        openSearchModal(chip.dataset.quickSearch);
      });
    });

    // Поле внутри модалки поиска
    const searchInp = document.getElementById('searchModalInput');
    let searchTimer = null;
    searchInp.addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => renderSearchResults(searchInp.value), 60);
    });
    searchInp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && searchInp.value.trim()) {
        window.SmartSearch.addHistory(searchInp.value.trim());
      }
    });

    // Закрытие модалок
    document.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', () => closeModal(el.dataset.closeModal));
    });
    document.querySelectorAll('.modal-backdrop').forEach((bd) => {
      bd.addEventListener('click', (e) => {
        if (e.target === bd) closeModal(bd.id);
      });
    });

    // Горячие клавиши: / и Ctrl+K / Cmd+K и Esc
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      const isInput = tag === 'input' || tag === 'textarea' || tag === 'select';
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearchModal('');
      } else if (e.key === '/' && !isInput && !document.querySelector('.modal-backdrop.open')) {
        e.preventDefault();
        openSearchModal('');
      } else if (e.key === 'Escape') {
        closeModal('searchModal');
        closeModal('formulaModal');
        const pop = document.getElementById('settingsPopover');
        if (pop) pop.classList.remove('open');
      }
    });

    // Первый рендер
    renderTabContent();
    requestAnimationFrame(moveTabIndicator);

    // Если KaTeX подгрузится чуть позже с CDN — тихо перерисуем формулы
    if (!window.MathRender.isReady()) {
      window.addEventListener('load', () => {
        if (window.MathRender.isReady()) {
          renderTabContent();
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
