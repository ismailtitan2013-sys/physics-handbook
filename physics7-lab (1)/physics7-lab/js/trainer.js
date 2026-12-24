/**
 * Интерактивный «Тренажёр»: 3D флэш-карточки + мини-тест с сохранением прогресса.
 */
window.PhysicsTrainer = {
  STATS_KEY: 'physics7_trainer_stats',

  loadStats() {
    try {
      const raw = localStorage.getItem(this.STATS_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { answered: 0, correct: 0, streak: 0, bestStreak: 0, learnedCards: [] };
  },

  saveStats(stats) {
    try {
      localStorage.setItem(this.STATS_KEY, JSON.stringify(stats));
    } catch (e) {}
  },

  mount(container) {
    if (!container) return;
    let mode = 'quiz'; // 'quiz' | 'flashcards'
    let stats = this.loadStats();

    // Quiz state
    let quizFilter = 'all';
    let currentQ = 0;
    let deck = [];
    let selectedOption = null;

    // Flashcards state
    let cardCat = 'all';
    let cardIndex = 0;
    let isFlipped = false;

    const buildQuizDeck = () => {
      const all = window.PHYSICS_QUIZ || [];
      const filtered = quizFilter === 'all' ? all : all.filter((q) => q.type === quizFilter);
      deck = [...filtered].sort(() => Math.random() - 0.5);
      currentQ = 0;
      selectedOption = null;
    };

    const getFlashcards = () => {
      const all = window.PHYSICS_FORMULAS || [];
      return cardCat === 'all' ? all : all.filter((f) => f.category === cardCat);
    };

    buildQuizDeck();

    const render = () => {
      const accuracy = stats.answered > 0 ? Math.round((stats.correct / stats.answered) * 100) : 0;

      container.innerHTML = `
        <div class="trainer-wrap">
          <div class="trainer-stats-bar">
            <div class="stat-chip">
              <span class="stat-val">${stats.answered}</span>
              <span class="stat-lbl">ответов</span>
            </div>
            <div class="stat-chip">
              <span class="stat-val">${accuracy}%</span>
              <span class="stat-lbl">точность</span>
            </div>
            <div class="stat-chip stat-accent">
              <span class="stat-val">🔥 ${stats.streak}</span>
              <span class="stat-lbl">серия</span>
            </div>
            <div class="stat-chip">
              <span class="stat-val">🏆 ${stats.bestStreak}</span>
              <span class="stat-lbl">рекорд</span>
            </div>
            <div class="stat-chip">
              <span class="stat-val">${stats.learnedCards.length}/${(window.PHYSICS_FORMULAS || []).length}</span>
              <span class="stat-lbl">карточек выучено</span>
            </div>
          </div>

          <div class="trainer-mode-switch">
            <button type="button" class="mode-btn ${mode === 'quiz' ? 'active' : ''}" data-trainer-mode="quiz">
              🎯 Мини-тест
            </button>
            <button type="button" class="mode-btn ${mode === 'flashcards' ? 'active' : ''}" data-trainer-mode="flashcards">
              🃏 Флэш-карточки (3D)
            </button>
            <button type="button" class="mode-reset-btn" id="resetTrainerStats" title="Сбросить прогресс">
              ↺ Сброс
            </button>
          </div>

          <div id="trainerStage"></div>
        </div>
      `;

      container.querySelectorAll('[data-trainer-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          mode = btn.dataset.trainerMode;
          render();
        });
      });

      const resetBtn = container.querySelector('#resetTrainerStats');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          stats = { answered: 0, correct: 0, streak: 0, bestStreak: 0, learnedCards: [] };
          this.saveStats(stats);
          buildQuizDeck();
          render();
          if (window.showToast) window.showToast('Прогресс тренажёра сброшен');
        });
      }

      const stage = container.querySelector('#trainerStage');
      if (mode === 'quiz') renderQuiz(stage);
      else renderFlashcards(stage);
    };

    const renderQuiz = (stage) => {
      if (deck.length === 0) {
        stage.innerHTML = `<div class="empty-state">Нет вопросов в этой категории.</div>`;
        return;
      }

      const q = deck[currentQ % deck.length];
      const progress = Math.round(((currentQ % deck.length) + 1) / deck.length * 100);

      stage.innerHTML = `
        <div class="quiz-filters">
          ${[
            ['all', 'Смешанный'],
            ['formula', 'Формулы'],
            ['unit', 'Единицы СИ'],
            ['quantity', 'Величины'],
            ['scientist', 'Учёные']
          ].map(([id, label]) => `
            <button type="button" class="filter-chip ${quizFilter === id ? 'active' : ''}" data-qf="${id}">${label}</button>
          `).join('')}
        </div>

        <div class="quiz-card">
          <div class="quiz-progress-track">
            <div class="quiz-progress-bar" style="width:${progress}%"></div>
          </div>
          <div class="quiz-meta">Вопрос ${(currentQ % deck.length) + 1} из ${deck.length}</div>
          <h3 class="quiz-question">${window.MathRender.escapeHtml(q.question)}</h3>

          <div class="quiz-options">
            ${q.options.map((opt, idx) => {
              let cls = 'quiz-opt';
              if (selectedOption !== null) {
                if (idx === q.correct) cls += ' correct';
                else if (idx === selectedOption) cls += ' wrong';
                else cls += ' dim';
              }
              const content = q.isLatex
                ? window.MathRender.render(opt, window.MathRender.latexToReadable(opt), false)
                : window.MathRender.escapeHtml(opt);
              return `<button type="button" class="${cls}" data-opt="${idx}" ${selectedOption !== null ? 'disabled' : ''}>${content}</button>`;
            }).join('')}
          </div>

          ${selectedOption !== null ? `
            <div class="quiz-feedback ${selectedOption === q.correct ? 'ok' : 'err'}">
              <strong>${selectedOption === q.correct ? '✨ Точно в цель!' : '💡 Почти! Запомни:'}</strong>
              <p>${window.MathRender.escapeHtml(q.explanation)}</p>
              <button type="button" class="btn-primary" id="nextQuestionBtn">Следующий вопрос →</button>
            </div>
          ` : ''}
        </div>
      `;

      stage.querySelectorAll('[data-qf]').forEach((btn) => {
        btn.addEventListener('click', () => {
          quizFilter = btn.dataset.qf;
          buildQuizDeck();
          render();
        });
      });

      stage.querySelectorAll('[data-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (selectedOption !== null) return;
          selectedOption = parseInt(btn.dataset.opt, 10);
          stats.answered += 1;
          if (selectedOption === q.correct) {
            stats.correct += 1;
            stats.streak += 1;
            if (stats.streak > stats.bestStreak) stats.bestStreak = stats.streak;
          } else {
            stats.streak = 0;
          }
          this.saveStats(stats);
          render();
        });
      });

      const nextBtn = stage.querySelector('#nextQuestionBtn');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          currentQ = (currentQ + 1) % deck.length;
          selectedOption = null;
          render();
        });
      }
    };

    const renderFlashcards = (stage) => {
      const cards = getFlashcards();
      if (cards.length === 0) return;
      const safeIdx = ((cardIndex % cards.length) + cards.length) % cards.length;
      const card = cards[safeIdx];
      const isLearned = stats.learnedCards.includes(card.id);
      const cats = window.PHYSICS_CATEGORIES || [];

      stage.innerHTML = `
        <div class="quiz-filters">
          <button type="button" class="filter-chip ${cardCat === 'all' ? 'active' : ''}" data-cc="all">Все темы</button>
          ${cats.map((c) => `
            <button type="button" class="filter-chip ${cardCat === c.id ? 'active' : ''}" data-cc="${c.id}">${c.icon} ${c.shortTitle}</button>
          `).join('')}
        </div>

        <div class="flashcard-scene">
          <div class="flashcard-3d ${isFlipped ? 'is-flipped' : ''}" id="flashcardEl" role="button" tabindex="0" aria-label="Нажмите, чтобы перевернуть карточку">
            <div class="flashcard-face flashcard-front">
              <span class="fc-badge">Вопрос · ${safeIdx + 1} / ${cards.length}</span>
              <h3 class="fc-title">${window.MathRender.escapeHtml(card.title)}</h3>
              <p class="fc-hint">${window.MathRender.escapeHtml(card.summary)}</p>
              <span class="fc-tap">Нажми, чтобы увидеть формулу ↻</span>
            </div>
            <div class="flashcard-face flashcard-back">
              <span class="fc-badge">Ответ</span>
              <div class="fc-formula">
                ${window.MathRender.render(card.latex, card.plain, true)}
              </div>
              <p class="fc-hint">${window.MathRender.escapeHtml(card.explanation)}</p>
              <span class="fc-tap">Нажми, чтобы вернуть ↺</span>
            </div>
          </div>
        </div>

        <div class="flashcard-controls">
          <button type="button" class="btn-ghost" id="fcPrev">← Назад</button>
          <button type="button" class="btn-learn ${isLearned ? 'learned' : ''}" id="fcLearn">
            ${isLearned ? '✓ Выучено' : 'Отметить как выученное'}
          </button>
          <button type="button" class="btn-primary" id="fcNext">Дальше →</button>
        </div>
      `;

      stage.querySelectorAll('[data-cc]').forEach((btn) => {
        btn.addEventListener('click', () => {
          cardCat = btn.dataset.cc;
          cardIndex = 0;
          isFlipped = false;
          render();
        });
      });

      const fc = stage.querySelector('#flashcardEl');
      const flip = () => {
        isFlipped = !isFlipped;
        fc.classList.toggle('is-flipped', isFlipped);
      };
      fc.addEventListener('click', flip);
      fc.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          flip();
        }
      });

      stage.querySelector('#fcPrev').addEventListener('click', () => {
        cardIndex -= 1;
        isFlipped = false;
        render();
      });
      stage.querySelector('#fcNext').addEventListener('click', () => {
        cardIndex += 1;
        isFlipped = false;
        render();
      });
      stage.querySelector('#fcLearn').addEventListener('click', () => {
        if (isLearned) {
          stats.learnedCards = stats.learnedCards.filter((id) => id !== card.id);
        } else {
          stats.learnedCards.push(card.id);
        }
        this.saveStats(stats);
        render();
      });
    };

    render();
  }
};
