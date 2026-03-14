/* ═══════════════════════════════════════════
     FormReader — SRP / OWASP A03
     Responsabilidade: ler, validar e sinalizar erros no formulário
  ═══════════════════════════════════════════ */
  class FormReader {
    static COLOR_RE = /^#[0-9A-Fa-f]{6}$/;

    constructor({ input, sizeSelect, darkInput, lightInput, charCounter, errorEl }) {
      this._input      = input;
      this._size       = sizeSelect;
      this._dark       = darkInput;
      this._light      = lightInput;
      this._counter    = charCounter;
      this._errorEl    = errorEl;

      this._input.addEventListener('input', () => this._onInput());
    }

    _onInput() {
      // Defesa em profundidade: limita no JS também
      if (this._input.value.length > CONFIG.qr.maxLength)
        this._input.value = this._input.value.slice(0, CONFIG.qr.maxLength);

      this._counter.textContent = `${this._input.value.length} / ${CONFIG.qr.maxLength}`;
      this._clearError();
    }

    read() {
      return {
        text:  InputSanitizer.sanitize(this._input.value),
        size:  this._parseSize(),
        dark:  this._parseColor(this._dark.value,  CONFIG.qr.defaultDark),
        light: this._parseColor(this._light.value, CONFIG.qr.defaultLight),
      };
    }

    _parseSize() {
      const v = parseInt(this._size.value, 10);
      // Whitelist: rejeita valores não permitidos (OWASP A03)
      return CONFIG.qr.allowedSizes.includes(v) ? v : CONFIG.qr.defaultSize;
    }

    _parseColor(raw, fallback) {
      return FormReader.COLOR_RE.test(raw) ? raw : fallback;
    }

    showError() {
      this._errorEl.classList.remove(CONFIG.css.hidden);
      this._input.setAttribute('aria-invalid', 'true');
      this._input.focus();
    }

    _clearError() {
      this._errorEl.classList.add(CONFIG.css.hidden);
      this._input.removeAttribute('aria-invalid');
    }
  }
