/* ═══════════════════════════════════════════
     ThemeManager — SRP
     Responsabilidade: alternar e persistir o tema
  ═══════════════════════════════════════════ */
  class ThemeManager {
    constructor(btn) {
      this._btn  = btn;
      this._root = document.documentElement;

      const saved = this._load();
      this._apply(saved ?? this._sysPref());
      this._btn.addEventListener('click', () => this._toggle());
    }

    _sysPref() {
      return matchMedia('(prefers-color-scheme: dark)').matches
        ? CONFIG.theme.dark
        : CONFIG.theme.light;
    }

    _load()   { try { return localStorage.getItem(CONFIG.theme.storageKey); } catch { return null; } }
    _save(t)  { try { localStorage.setItem(CONFIG.theme.storageKey, t); }    catch {} }

    _apply(theme) {
      const { dark, light, metaSelector, paperDark, paperLight } = CONFIG.theme;

      this._root.setAttribute('data-theme', theme);
      this._btn.textContent = theme === dark ? '☀️' : '🌙';
      this._btn.setAttribute('aria-label',
        theme === dark ? 'Ativar tema claro' : 'Ativar tema escuro');

      // Atualiza theme-color da barra do browser mobile
      document.querySelector(metaSelector)
        ?.setAttribute('content', theme === dark ? paperDark : paperLight);

      this._save(theme);
    }

    _toggle() {
      const current = this._root.getAttribute('data-theme');
      this._apply(current === CONFIG.theme.dark ? CONFIG.theme.light : CONFIG.theme.dark);
    }
  }
