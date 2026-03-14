/* ═══════════════════════════════════════════
     QRGeneratorApp — Orquestrador (DIP)
     Responsabilidade: conectar as dependências e
     coordenar o fluxo de geração.
  ═══════════════════════════════════════════ */
  class QRGeneratorApp {
    constructor({ form, renderer, formReader, resultView, exporter, btnDownload, btnCopy }) {
      this._form       = form;
      this._renderer   = renderer;
      this._formReader = formReader;
      this._resultView = resultView;
      this._exporter   = exporter;

      this._bindEvents(btnDownload, btnCopy);
    }

    _bindEvents(btnDownload, btnCopy) {
      this._form.addEventListener('submit', e => {
        e.preventDefault();
        this._generate();
      });

      // Enter no textarea (sem Shift) dispara o formulário
      this._form.querySelector('textarea').addEventListener('keydown', e => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          this._form.requestSubmit();
        }
      });

      btnDownload.addEventListener('click', () => this._exporter.download());
      btnCopy.addEventListener('click',     () => this._exporter.copyToClipboard());
    }

    _generate() {
      const data = this._formReader.read();

      if (!InputSanitizer.isValid(data.text)) {
        this._formReader.showError();
        return;
      }

      this._renderer.render(data);
      this._resultView.show(data.text);
    }
  }
