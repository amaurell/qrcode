/* ═══════════════════════════════════════════
     bootstrap — Composição de dependências (DIP)
     Único lugar que conhece os IDs do DOM.
     Para adicionar/remover funcionalidades,
     edite apenas aqui e as classes envolvidas.
  ═══════════════════════════════════════════ */
  function bootstrap() {
    const $ = id => document.getElementById(id); // atalho local
    const { ids } = CONFIG;

    new ThemeManager($(ids.themeToggle));

    const canvas   = $(ids.canvas);
    const renderer = new QRCodeRenderer(canvas);
    const toaster  = new ToastNotifier($(ids.toast));

    const formReader = new FormReader({
      input:       $(ids.input),
      sizeSelect:  $(ids.sizeSelect),
      darkInput:   $(ids.darkColor),
      lightInput:  $(ids.lightColor),
      charCounter: $(ids.charCount),
      errorEl:     $(ids.inputError),
    });

    const resultView = new ResultView({
      stage:       $(ids.stage),
      canvas,
      placeholder: $(ids.placeholder),
      label:       $(ids.label),
      actions:     $(ids.actions),
    });

    new QRGeneratorApp({
      form:        $(ids.form),
      renderer,
      formReader,
      resultView,
      exporter:    new QRExporter(renderer, toaster),
      btnDownload: $(ids.btnDownload),
      btnCopy:     $(ids.btnCopy),
    });
  }

  document.addEventListener('DOMContentLoaded', bootstrap);
