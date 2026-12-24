/**
 * Умная поисковая система (мини-энциклопедия физики 7 класса).
 * Понимает естественные вопросы: «что такое Ньютон», «буква p с хвостиком»,
 * «ро», «как найти скорость», «сила воды», «ρ vs p», «КПД», «рычаг» и т.д.
 */
window.SmartSearch = {
  HISTORY_KEY: 'physics7_search_history',

  normalize(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/ё/g, 'е')
      .replace(/[?!.,;:()«»"']/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  },

  stripQuestionPrefixes(q) {
    return q
      .replace(/^(что такое|кто такой|кто такая|как найти|как вычислить|чему равна|чему равен|формула для|формула|закон|объясни|покажи|расскажи про|про)\s+/i, '')
      .trim();
  },

  getHistory() {
    try {
      const raw = localStorage.getItem(this.HISTORY_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  },

  addHistory(query) {
    const clean = String(query || '').trim();
    if (!clean || clean.length < 2) return;
    let hist = this.getHistory().filter((h) => h.toLowerCase() !== clean.toLowerCase());
    hist.unshift(clean);
    hist = hist.slice(0, 6);
    try {
      localStorage.setItem(this.HISTORY_KEY, JSON.stringify(hist));
    } catch (e) {}
  },

  clearHistory() {
    try {
      localStorage.removeItem(this.HISTORY_KEY);
    } catch (e) {}
  },

  highlight(text, query) {
    const safe = window.MathRender.escapeHtml(text || '');
    const core = this.stripQuestionPrefixes(this.normalize(query));
    if (!core || core.length < 2) return safe;
    const words = core.split(' ').filter((w) => w.length >= 2);
    if (words.length === 0) return safe;
    const escapedWords = words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    try {
      const re = new RegExp(`(${escapedWords.join('|')})`, 'gi');
      return safe.replace(re, '<mark class="search-hl">$1</mark>');
    } catch (e) {
      return safe;
    }
  },

  scoreText(text, fullQ, coreQ, words) {
    const t = this.normalize(text);
    if (!t) return 0;
    let score = 0;
    if (fullQ && t === fullQ) score += 120;
    else if (coreQ && t === coreQ) score += 110;
    else if (fullQ && t.includes(fullQ)) score += 65;
    else if (coreQ && coreQ.length >= 2 && t.includes(coreQ)) score += 50;

    words.forEach((w) => {
      if (w.length < 2) return;
      if (t === w) score += 45;
      else if (t.startsWith(w)) score += 26;
      else if (t.includes(w)) score += 16;
      else if (w.length >= 4 && t.includes(w.slice(0, w.length - 1))) score += 8;
    });
    return score;
  },

  /**
   * Выполняет умный поиск по всем разделам базы знаний.
   */
  search(rawQuery) {
    const fullQ = this.normalize(rawQuery);
    if (!fullQ) return { exact: [], concepts: [], symbols: [], formulas: [], warnings: [], related: [] };

    const coreQ = this.stripQuestionPrefixes(fullQ);
    const words = coreQ.split(' ').filter(Boolean);

    const formulas = window.PHYSICS_FORMULAS || [];
    const concepts = window.PHYSICS_CONCEPTS || [];
    const symbols = window.PHYSICS_SYMBOLS || [];

    // Специальная обработка «ρ vs p»
    const warnings = [];
    if (/(ρ|ро|плотн).*(p|пэ|давл)|(p|пэ|давл).*(ρ|ро|плотн)|vs/.test(fullQ)) {
      warnings.push({
        title: 'ρ («ро») vs p («пэ») — не перепутай!',
        text: 'Греческая ρ (с плавным хвостиком) — это ПЛОТНОСТЬ вещества (кг/м³). Латинская малая p — это ДАВЛЕНИЕ (Па). А заглавная P — это ВЕС тела (Н).'
      });
    }

    // 1. Поиск по понятиям и учёным
    const conceptHits = concepts.map((c) => {
      let s = 0;
      s += this.scoreText(c.title, fullQ, coreQ, words) * 1.3;
      s += this.scoreText(c.shortTitle, fullQ, coreQ, words) * 1.4;
      s += this.scoreText(c.plainExplanation, fullQ, coreQ, words) * 0.45;
      s += this.scoreText(c.unit, fullQ, coreQ, words) * 0.6;
      (c.aliases || []).forEach((al) => {
        s = Math.max(s, this.scoreText(al, fullQ, coreQ, words) * 1.6);
      });
      return { item: c, score: s };
    }).filter((x) => x.score >= 16).sort((a, b) => b.score - a.score);

    // 2. Поиск по символам и греческим буквам
    const symbolHits = symbols.map((sym) => {
      let s = 0;
      s += this.scoreText(sym.symbol, fullQ, coreQ, words) * 1.6;
      s += this.scoreText(sym.name, fullQ, coreQ, words) * 1.5;
      s += this.scoreText(sym.meaning, fullQ, coreQ, words) * 1.2;
      (sym.aliases || []).forEach((al) => {
        s = Math.max(s, this.scoreText(al, fullQ, coreQ, words) * 1.65);
      });
      return { item: sym, score: s };
    }).filter((x) => x.score >= 18).sort((a, b) => b.score - a.score);

    // 3. Поиск по формулам
    const formulaHits = formulas.map((f) => {
      let s = 0;
      s += this.scoreText(f.title, fullQ, coreQ, words) * 1.3;
      s += this.scoreText(f.shortName, fullQ, coreQ, words) * 1.35;
      s += this.scoreText(f.plain, fullQ, coreQ, words) * 1.0;
      s += this.scoreText(f.summary, fullQ, coreQ, words) * 0.55;
      s += this.scoreText(f.explanation, fullQ, coreQ, words) * 0.35;
      (f.aliases || []).forEach((al) => {
        s = Math.max(s, this.scoreText(al, fullQ, coreQ, words) * 1.55);
      });
      return { item: f, score: s };
    }).filter((x) => x.score >= 14).sort((a, b) => b.score - a.score);

    // Добавляем предупреждение символа, если нашёлся символ с dontConfuseWith
    if (symbolHits.length > 0 && symbolHits[0].item.dontConfuseWith && warnings.length === 0) {
      warnings.push({
        title: symbolHits[0].item.dontConfuseWith.title,
        text: symbolHits[0].item.dontConfuseWith.explanation
      });
    }

    // Если точных совпадений мало — подбираем похожие темы
    const nothingFound = conceptHits.length === 0 && symbolHits.length === 0 && formulaHits.length === 0;
    const related = nothingFound ? formulas.slice(0, 4) : [];

    return {
      concepts: conceptHits.slice(0, 4).map((x) => x.item),
      symbols: symbolHits.slice(0, 3).map((x) => x.item),
      formulas: formulaHits.slice(0, 8).map((x) => x.item),
      warnings,
      related,
      nothingFound
    };
  }
};
