/**
 * Безопасная обёртка над KaTeX с красивым запасным выводом без интернета.
 */
window.MathRender = {
  isReady() {
    return typeof window.katex !== 'undefined' && typeof window.katex.renderToString === 'function';
  },

  /**
   * Возвращает HTML-строку для формулы.
   * @param {string} latex - LaTeX-строка
   * @param {string} plainFallback - запасная читаемая строка
   * @param {boolean} displayMode - крупный блочный режим
   */
  render(latex, plainFallback = '', displayMode = false) {
    if (this.isReady() && latex) {
      try {
        return window.katex.renderToString(latex, {
          displayMode,
          throwOnError: false,
          strict: false,
          trust: false
        });
      } catch (err) {
        // Если KaTeX не смог разобрать выражение — тихо откатываемся
      }
    }
    const text = plainFallback || this.latexToReadable(latex || '');
    return `<span class="math-fallback ${displayMode ? 'math-fallback-block' : ''}">${this.escapeHtml(text)}</span>`;
  },

  /**
   * Простой преобразователь LaTeX → читаемый текст (на случай полного офлайна).
   */
  latexToReadable(s) {
    return s
      .replace(/\\text\{([^}]*)\}/g, '$1')
      .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1) / ($2)')
      .replace(/\\sqrt\{([^}]*)\}/g, '√($1)')
      .replace(/\\rho/g, 'ρ')
      .replace(/\\eta/g, 'η')
      .replace(/\\mu/g, 'μ')
      .replace(/\\Delta/g, 'Δ')
      .replace(/\\nu/g, 'ν')
      .replace(/\\alpha/g, 'α')
      .replace(/\\beta/g, 'β')
      .replace(/\\cdot/g, ' · ')
      .replace(/\\iff/g, ' ⇔ ')
      .replace(/\\implies/g, ' ⇒ ')
      .replace(/\\quad/g, '  ')
      .replace(/\\;/g, ' ')
      .replace(/\\%/g, '%')
      .replace(/\\_/g, '_')
      .replace(/\\|\{|\}/g, '')
      .trim();
  },

  escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
};
