/* ═══════════════════════════════════════════
     QRCodeRenderer — SRP / OCP
     Responsabilidade: renderizar o QR no canvas
  ═══════════════════════════════════════════ */
  class QRCodeRenderer {
    constructor(canvas) {
      if (!(canvas instanceof HTMLCanvasElement))
        throw new TypeError('QRCodeRenderer requer HTMLCanvasElement');
      this._canvas     = canvas;
      this._hasContent = false;
    }

    render({ text, size, dark, light }) {
      new QRious({
        element:    this._canvas,
        value:      text,
        size:       size,
        foreground: dark,
        background: light,
        level:      CONFIG.qr.errorLevel,
      });
      this._hasContent = true;
    }

    get hasContent() { return this._hasContent; }
    getDataURL()     { return this._canvas.toDataURL('image/png'); }
    toBlob(cb)       { this._canvas.toBlob(cb, 'image/png'); }
  }
