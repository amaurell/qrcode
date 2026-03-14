/* ═══════════════════════════════════════════
     ToastNotifier — SRP
     Responsabilidade: exibir feedback temporário
  ═══════════════════════════════════════════ */
  class ToastNotifier {
    constructor(el) {
      this._el    = el;
      this._timer = null;
    }

    show(message, duration = CONFIG.animation.toastDuration) {
      if (message) this._el.textContent = message;
      this._el.classList.add(CONFIG.css.toastVisible);
      clearTimeout(this._timer);
      this._timer = setTimeout(
        () => this._el.classList.remove(CONFIG.css.toastVisible),
        duration
      );
    }
  }
