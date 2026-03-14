/* ═══════════════════════════════════════════
     CONFIG — edite aqui para mudar comportamento
     sem precisar vasculhar o restante do código.
  ═══════════════════════════════════════════ */
  const CONFIG = Object.freeze({
    qr: {
      maxLength:    500,
      defaultSize:  200,
      allowedSizes: [128, 200, 300, 400],
      errorLevel:   'H',
      defaultDark:  '#16213e',
      defaultLight: '#ffffff',
      labelMaxChars: 38,
    },
    breakpoints: {
      desktop: 700,   // px — mesmo valor do CSS
    },
    animation: {
      scanDuration:  2200, // ms
      toastDuration: 2200, // ms
      scrollDelay:   150,  // ms
    },
    theme: {
      storageKey: 'qr-theme',
      dark:  'dark',
      light: 'light',
      metaSelector: 'meta[name="theme-color"][media*="light"]',
      paperLight: '#f0f4ff',
      paperDark:  '#0b0d1a',
    },
    /* IDs do DOM — altere aqui se renomear elementos no HTML */
    ids: {
      app:          'app',
      form:         'qr-form',
      input:        'qr-input',
      sizeSelect:   'qr-size',
      darkColor:    'qr-dark',
      lightColor:   'qr-light',
      charCount:    'char-count',
      inputError:   'input-error',
      canvas:       'qr-canvas',
      stage:        'qr-stage',
      placeholder:  'qr-placeholder',
      label:        'qr-label',
      actions:      'qr-actions',
      btnGenerate:  'gen-btn',
      btnDownload:  'btn-download',
      btnCopy:      'btn-copy',
      themeToggle:  'theme-toggle',
      toast:        'toast',
    },
    /* Classes CSS — altere aqui se renomear no CSS */
    css: {
      canvasVisible:   'qr-canvas--visible',
      actionsHidden:   'qr-card__actions--hidden',
      stageScanning:   'qr-stage--scanning',
      animPop:         'anim-pop',
      toastVisible:    'toast--visible',
      hidden:          'hidden',
    },
  });
