/* ═══════════════════════════════════════════
     InputSanitizer — SRP / OWASP A03
     Responsabilidade: sanitizar e validar entrada
  ═══════════════════════════════════════════ */
  class InputSanitizer {
    static sanitize(raw) {
      if (typeof raw !== 'string') return '';
      return raw
        .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '') // remove control chars
        .slice(0, CONFIG.qr.maxLength)
        .trim();
    }

    static isValid(text) {
      return typeof text === 'string'
        && text.length > 0
        && text.length <= CONFIG.qr.maxLength;
    }
  }
