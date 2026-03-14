/* ═══════════════════════════════════════════
     QRExporter — SRP
     Responsabilidade: exportar o QR (download / clipboard)
  ═══════════════════════════════════════════ */
  class QRExporter {
    constructor(renderer, toaster) {
      this._renderer = renderer;
      this._toaster  = toaster;
    }

    download() {
      if (!this._renderer.hasContent) return;
      const a = document.createElement('a');
      a.download = 'qrcode.png';
      a.href     = this._renderer.getDataURL();
      a.click();
    }

    async copyToClipboard() {
      if (!this._renderer.hasContent) return;
      try {
        const blob = await new Promise((res, rej) =>
          this._renderer.toBlob(b => b ? res(b) : rej(new Error('toBlob falhou')))
        );
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        this._toaster.show('✓ Copiado!');
      } catch {
        // Fallback: se Clipboard API não disponível, faz download
        this.download();
        this._toaster.show('⬇ Baixando...');
      }
    }
  }
