/* ═══════════════════════════════════════════
     ResultView — SRP
     Responsabilidade: atualizar o card QR na tela
  ═══════════════════════════════════════════ */
  class ResultView {
    constructor({ stage, canvas, placeholder, label, actions }) {
      this._stage       = stage;
      this._canvas      = canvas;
      this._placeholder = placeholder;
      this._label       = label;
      this._actions     = actions;
    }

    show(text) {
      const { css, animation, breakpoints } = CONFIG;

      // Mostra canvas, esconde placeholder
      this._placeholder.style.display = 'none';
      this._canvas.classList.add(css.canvasVisible);

      // Trunca label longa
      this._label.textContent = text.length > CONFIG.qr.labelMaxChars
        ? text.slice(0, CONFIG.qr.labelMaxChars) + '…'
        : text;

      // Mostra botões de ação
      this._actions.classList.remove(css.actionsHidden);

      // Animação de entrada
      this._canvas.classList.remove(css.animPop);
      void this._canvas.offsetHeight; // força reflow para reiniciar animação
      this._canvas.classList.add(css.animPop);

      // Scan line temporária
      this._stage.classList.add(css.stageScanning);
      setTimeout(() => this._stage.classList.remove(css.stageScanning), animation.scanDuration);

      // No mobile, faz scroll suave até o QR
      if (window.innerWidth < breakpoints.desktop) {
        setTimeout(
          () => this._stage.scrollIntoView({ behavior: 'smooth', block: 'center' }),
          animation.scrollDelay
        );
      }
    }
  }
