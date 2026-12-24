/**
 * Универсальный пошаговый мини-калькулятор для любой формулы из базы.
 */
window.FormulaCalculator = {
  formatNum(n) {
    if (!isFinite(n)) return '∞';
    if (Math.abs(n) === 0) return '0';
    if (Math.abs(n) >= 100000 || (Math.abs(n) < 0.001 && Math.abs(n) > 0)) {
      return n.toExponential(2).replace('.', ',');
    }
    const rounded = Math.round(n * 10000) / 10000;
    return String(rounded).replace('.', ',');
  },

  /**
   * Рендерит интерактивный калькулятор внутрь контейнера.
   */
  mount(container, formula) {
    if (!container || !formula || !formula.derived || formula.derived.length === 0) return;

    let activeIndex = 0;

    const render = () => {
      const mode = formula.derived[activeIndex];
      const inputs = formula.variables.filter((v) => v.key !== mode.target);

      container.innerHTML = `
        <div class="calc-card">
          <div class="calc-header">
            <span class="calc-title">🧮 Пошаговый калькулятор</span>
            <span class="calc-sub">Выбери, что нужно найти</span>
          </div>

          <div class="calc-mode-pills">
            ${formula.derived.map((d, idx) => `
              <button type="button" class="calc-pill ${idx === activeIndex ? 'active' : ''}" data-calc-mode="${idx}">
                ${d.label}
              </button>
            `).join('')}
          </div>

          <div class="calc-formula-preview">
            ${window.MathRender.render(mode.latex, mode.plain, false)}
          </div>

          <div class="calc-inputs-grid">
            ${inputs.map((inp) => `
              <label class="calc-field">
                <span class="calc-field-label">
                  <strong>${inp.symbol}</strong> — ${inp.name}
                  <small>(${inp.unit})</small>
                </span>
                <input
                  type="number"
                  step="any"
                  inputmode="decimal"
                  class="calc-input"
                  data-var="${inp.key}"
                  value="${inp.default}"
                />
              </label>
            `).join('')}
          </div>

          <div class="calc-result" id="calcResultBox"></div>
        </div>
      `;

      const updateResult = () => {
        const vals = {};
        formula.variables.forEach((v) => { vals[v.key] = v.default; });
        container.querySelectorAll('.calc-input').forEach((el) => {
          const parsed = parseFloat(String(el.value).replace(',', '.'));
          vals[el.dataset.var] = isNaN(parsed) ? 0 : parsed;
        });

        const resultBox = container.querySelector('#calcResultBox');
        const targetMeta = formula.variables.find((v) => v.key === mode.target);
        let value = NaN;
        try {
          value = mode.compute(vals);
        } catch (e) {
          value = NaN;
        }

        if (!isFinite(value)) {
          resultBox.innerHTML = `<div class="calc-error">Проверь значения (на ноль делить нельзя, под корнем должно быть ≥ 0).</div>`;
          return;
        }

        const formatted = this.formatNum(value);
        const unit = targetMeta ? targetMeta.unit : '';
        const targetSym = targetMeta ? targetMeta.symbol : mode.label;
        const stepExpr = typeof mode.formulaText === 'function' ? mode.formulaText(vals) : mode.plain;

        resultBox.innerHTML = `
          <div class="calc-step">
            <span class="calc-step-label">Подстановка:</span>
            <code>${targetSym} = ${stepExpr}</code>
          </div>
          <div class="calc-answer">
            <span>Ответ:</span>
            <strong>${targetSym} = ${formatted} ${unit}</strong>
          </div>
        `;
      };

      container.querySelectorAll('[data-calc-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeIndex = parseInt(btn.dataset.calcMode, 10);
          render();
        });
      });

      container.querySelectorAll('.calc-input').forEach((inp) => {
        inp.addEventListener('input', updateResult);
      });

      updateResult();
    };

    render();
  }
};
