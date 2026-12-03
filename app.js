(function () {
  "use strict";

  const STORAGE_KEY = "css-token-studio:state:v2";

  const I18N = {
    es: {
      skip: "Saltar al editor",
      brandSub: "Elige colores que se lean bien y copia el codigo listo para tu web",
      labelPreset: "Tema base",
      labelVision: "Probar vista",
      reset: "Reiniciar",
      controlsHeading: "1. Elige tus colores",
      controlsDesc: "Toca cualquier cuadro de color para cambiarlo o pega un codigo #HEX.",
      autoLight: "Auto claro desde principal",
      autoDark: "Auto oscuro desde principal",
      semanticGroup: "Bordes y estados semanticos",
      scaleTitle: "Tonos del color principal (clic para copiar)",
      previewHeading: "2. Asi se veria en tu pagina",
      previewDesc: "Ejemplo real con tarjeta, campo de texto, avisos y botones.",
      previewPill: "Plan activo",
      previewMeta: "Vista previa",
      previewTitle: "Bienvenido a tu proyecto",
      previewText: "Si puedes leer este parrafo con comodidad sobre la tarjeta, tus colores principales funcionan bien juntos.",
      previewFieldLabel: "Tu correo de contacto",
      previewEmail: "hola@tuproyecto.dev",
      alertSuccess: "Guardado",
      alertWarning: "Revisar dato",
      alertDanger: "Error de envio",
      btnPrimary: "Guardar cambios",
      btnGhost: "Cancelar",
      matrixHeading: "Comprobacion de lectura",
      matrixDesc: "Revisa si cada texto y borde tiene suficiente contraste para leerse sin esfuerzo.",
      exportHeading: "3. Copia el codigo para tu web",
      exportDesc: "Pega estas variables en tu archivo CSS o descargalo directo.",
      copyCode: "Copiar codigo",
      download: "Descargar",
      tabCss: "CSS normal",
      tabTailwind: "Tailwind v4",
      tabJson: "JSON",
      footer: "CSS Token Studio — 12 paletas calibradas, comprobacion de lectura y exportacion abierta (MIT).",
      customPreset: "Personalizada",
      legibleCount: (ok, total) => `${ok} / ${total} legibles`,
      badgeUiOk: "Borde visible (>= 3:1)",
      badgeUiFail: "Borde poco visible",
      badgeAAA: "Lectura excelente (AAA)",
      badgeAA: "Se lee bien (AA)",
      badgeFail: "Dificil de leer",
      fixAuto: "Corregir automatico",
      copiedTone: (step, hex) => `Copiado tono ${step}: ${hex}`,
      toneFallback: (step, hex) => `Tono ${step}: ${hex}`,
      invalidHex: "Usa 6 caracteres hexadecimales (ej. #0E5A6B).",
      resetDone: "Paleta restablecida.",
      autoLightDone: "Tema claro generado desde tu color principal.",
      autoDarkDone: "Tema oscuro generado desde tu color principal.",
      copiedCode: (fmt) => `Codigo ${fmt.toUpperCase()} copiado al portapapeles.`,
      copyFallback: "No se pudo acceder al portapapeles; selecciona el bloque manualmente.",
      downloaded: (ext) => `Descargado tokens.${ext}.`,
      vision: {
        normal: "Vision normal",
        deuteranopia: "Sin verde (Deuteranopia)",
        protanopia: "Sin rojo (Protanopia)",
        tritanopia: "Sin azul (Tritanopia)",
        achromatopsia: "Blanco y negro"
      },
      fields: {
        bg: { label: "Fondo de la pagina", hint: "Base" },
        surface: { label: "Fondo de tarjetas", hint: "Cajas" },
        ink: { label: "Letra principal", hint: "Titulos y texto" },
        inkSoft: { label: "Letra secundaria", hint: "Subtitulos" },
        accent: { label: "Color principal", hint: "Botones" },
        border: { label: "Borde de campos", hint: "Cajas e inputs" },
        success: { label: "Color de exito", hint: "Correcto" },
        warning: { label: "Color de aviso", hint: "Atencion" },
        danger: { label: "Color de error", hint: "Fallo" }
      },
      pairs: {
        inkBg: "Letra principal sobre fondo",
        inkSurface: "Letra principal sobre tarjeta",
        softSurface: "Letra secundaria sobre tarjeta",
        accentSurface: "Color principal sobre tarjeta",
        btnText: "Letra dentro del boton principal",
        borderSurface: "Borde de campo sobre tarjeta",
        dangerSurface: "Color de error sobre tarjeta",
        successSurface: "Color de exito sobre tarjeta"
      }
    },
    en: {
      skip: "Skip to editor",
      brandSub: "Pick readable colors for your site and copy production-ready CSS",
      labelPreset: "Base theme",
      labelVision: "Vision check",
      reset: "Reset",
      controlsHeading: "1. Pick your colors",
      controlsDesc: "Click any color swatch to edit it or paste a #HEX code.",
      autoLight: "Auto light from primary",
      autoDark: "Auto dark from primary",
      semanticGroup: "Borders & semantic states",
      scaleTitle: "Primary color shades (click to copy)",
      previewHeading: "2. Live page preview",
      previewDesc: "Realistic card with input field, status badges, and buttons.",
      previewPill: "Active plan",
      previewMeta: "Live preview",
      previewTitle: "Welcome to your project",
      previewText: "If you can read this paragraph comfortably on the card, your main colors work well together.",
      previewFieldLabel: "Contact email",
      previewEmail: "hello@yourproject.dev",
      alertSuccess: "Saved",
      alertWarning: "Check field",
      alertDanger: "Send failed",
      btnPrimary: "Save changes",
      btnGhost: "Cancel",
      matrixHeading: "Readability check",
      matrixDesc: "Verify that every text and border has enough contrast to read effortlessly.",
      exportHeading: "3. Copy code for your site",
      exportDesc: "Paste these variables into your CSS file or download directly.",
      copyCode: "Copy code",
      download: "Download",
      tabCss: "Plain CSS",
      tabTailwind: "Tailwind v4",
      tabJson: "JSON",
      footer: "CSS Token Studio — 12 calibrated palettes, readability checks, and open export (MIT).",
      customPreset: "Custom",
      legibleCount: (ok, total) => `${ok} / ${total} readable`,
      badgeUiOk: "Visible border (>= 3:1)",
      badgeUiFail: "Low border contrast",
      badgeAAA: "Excellent (AAA)",
      badgeAA: "Readable (AA)",
      badgeFail: "Hard to read",
      fixAuto: "Auto-fix",
      copiedTone: (step, hex) => `Copied shade ${step}: ${hex}`,
      toneFallback: (step, hex) => `Shade ${step}: ${hex}`,
      invalidHex: "Use 6 hex characters (e.g. #0E5A6B).",
      resetDone: "Palette reset.",
      autoLightDone: "Light theme generated from your primary color.",
      autoDarkDone: "Dark theme generated from your primary color.",
      copiedCode: (fmt) => `${fmt.toUpperCase()} code copied to clipboard.`,
      copyFallback: "Clipboard blocked; select and copy the code block manually.",
      downloaded: (ext) => `Downloaded tokens.${ext}.`,
      vision: {
        normal: "Normal vision",
        deuteranopia: "No green (Deuteranopia)",
        protanopia: "No red (Protanopia)",
        tritanopia: "No blue (Tritanopia)",
        achromatopsia: "Grayscale"
      },
      fields: {
        bg: { label: "Page background", hint: "Canvas" },
        surface: { label: "Card surface", hint: "Panels" },
        ink: { label: "Main text", hint: "Headings & body" },
        inkSoft: { label: "Secondary text", hint: "Subtitles" },
        accent: { label: "Primary color", hint: "Buttons & links" },
        border: { label: "Control border", hint: "Inputs & boxes" },
        success: { label: "Success color", hint: "Confirmed" },
        warning: { label: "Warning color", hint: "Attention" },
        danger: { label: "Error color", hint: "Failure" }
      },
      pairs: {
        inkBg: "Main text on page background",
        inkSurface: "Main text on card surface",
        softSurface: "Secondary text on card",
        accentSurface: "Primary color on card",
        btnText: "Text inside primary button",
        borderSurface: "Input border on card",
        dangerSurface: "Error color on card",
        successSurface: "Success color on card"
      }
    }
  };

  const PRESETS = [
    {
      id: "warm-desk",
      names: { es: "Mesa calida (Claro)", en: "Warm Desk (Light)" },
      tokens: { bg: "#F1EEE9", surface: "#FFFFFF", ink: "#1B1A17", inkSoft: "#5C5750", accent: "#0E5A6B", border: "#7A746B", success: "#1E6B3C", warning: "#8C5A00", danger: "#B3261E" }
    },
    {
      id: "editorial-notebook",
      names: { es: "Cuaderno editorial (Claro)", en: "Editorial Notebook (Light)" },
      tokens: { bg: "#FAF6EE", surface: "#F6D9C8", ink: "#2A2118", inkSoft: "#5B4D3F", accent: "#8A2F12", border: "#2A2118", success: "#2F6B2F", warning: "#7D4E00", danger: "#B3261E" }
    },
    {
      id: "night-studio",
      names: { es: "Estudio nocturno (Oscuro)", en: "Night Studio (Dark)" },
      tokens: { bg: "#14110F", surface: "#1E1A17", ink: "#F3EDE4", inkSoft: "#B5AA9B", accent: "#F2A33A", border: "#8A7F72", success: "#8FCB7A", warning: "#E0B352", danger: "#FF8A80" }
    },
    {
      id: "ledger",
      names: { es: "Libro mayor (Claro)", en: "Ledger Paper (Light)" },
      tokens: { bg: "#ECEFE6", surface: "#F7F8F3", ink: "#1C2B23", inkSoft: "#4A5A50", accent: "#A3231A", border: "#6B7B70", success: "#1E6B3C", warning: "#8A5A00", danger: "#A3231A" }
    },
    {
      id: "signage",
      names: { es: "Senaletica (Alto contraste)", en: "Signage (High Contrast)" },
      tokens: { bg: "#FFFFFF", surface: "#FFFFFF", ink: "#101010", inkSoft: "#5B5B5B", accent: "#101010", border: "#101010", success: "#146C2E", warning: "#7A5200", danger: "#C4001A" }
    },
    {
      id: "cartography",
      names: { es: "Cartografia (Claro)", en: "Cartography (Light)" },
      tokens: { bg: "#E6EEF1", surface: "#FFFFFF", ink: "#0E2A38", inkSoft: "#3F5B69", accent: "#0B6B4E", border: "#6A8794", success: "#0B6B4E", warning: "#9F4310", danger: "#B3261E" }
    },
    {
      id: "shift-console",
      names: { es: "Consola nocturna (Oscuro)", en: "Shift Console (Dark)" },
      tokens: { bg: "#15181C", surface: "#1D2126", ink: "#E7EAEE", inkSoft: "#A3ABB5", accent: "#8AB4F8", border: "#6B747F", success: "#6FBF8B", warning: "#E0B352", danger: "#E5746A" }
    },
    {
      id: "boutique-rack",
      names: { es: "Boutique vino (Claro)", en: "Boutique Wine (Light)" },
      tokens: { bg: "#F6F6F7", surface: "#FFFFFF", ink: "#17171A", inkSoft: "#5E5E66", accent: "#7A1E3A", border: "#8A8A93", success: "#1F7A4D", warning: "#8A5A00", danger: "#B3261E" }
    },
    {
      id: "raw-utility",
      names: { es: "Azul tecnico (Claro)", en: "Cobalt Utility (Light)" },
      tokens: { bg: "#F2F2F2", surface: "#FFFFFF", ink: "#000000", inkSoft: "#4A4A4A", accent: "#1A3FD0", border: "#000000", success: "#15652E", warning: "#825100", danger: "#B3261E" }
    },
    {
      id: "nordic-frost",
      names: { es: "Nordic Frost (Oscuro)", en: "Nordic Frost (Dark)" },
      tokens: { bg: "#242933", surface: "#2E3440", ink: "#ECEFF4", inkSoft: "#D8DEE9", accent: "#88C0D0", border: "#6B778D", success: "#A3BE8C", warning: "#EBCB8B", danger: "#DF8891" }
    },
    {
      id: "deep-forest",
      names: { es: "Bosque profundo (Oscuro)", en: "Deep Forest (Dark)" },
      tokens: { bg: "#0F1914", surface: "#17241D", ink: "#E8F0EB", inkSoft: "#A5B8AE", accent: "#65C18C", border: "#5E786A", success: "#76D19B", warning: "#E2B659", danger: "#F08078" }
    },
    {
      id: "solar-cream",
      names: { es: "Solar Crema (Claro)", en: "Solar Cream (Light)" },
      tokens: { bg: "#FDF6E3", surface: "#FFFFFF", ink: "#073642", inkSoft: "#586E75", accent: "#268BD2", border: "#657B83", success: "#4E7800", warning: "#8A6200", danger: "#C92A2A" }
    }
  ];

  const BASE_KEYS = ["bg", "surface", "ink", "inkSoft", "accent"];
  const SEMANTIC_KEYS = ["border", "success", "warning", "danger"];

  function loadInitialState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.tokens && typeof parsed.tokens.bg === "string") {
          return {
            tokens: { ...PRESETS[0].tokens, ...parsed.tokens },
            presetId: typeof parsed.presetId === "string" ? parsed.presetId : "",
            lang: parsed.lang === "en" ? "en" : "es"
          };
        }
      }
    } catch {
      // ignore
    }
    return { tokens: { ...PRESETS[0].tokens }, presetId: PRESETS[0].id, lang: "es" };
  }

  const initial = loadInitialState();
  let state = initial.tokens;
  let activePreset = initial.presetId;
  let lang = initial.lang;
  let activeFormat = "css";
  let activeVision = "normal";

  const presetSelect = document.getElementById("preset-select");
  const visionSelect = document.getElementById("vision-select");
  const controlsContainer = document.getElementById("token-controls");
  const scaleContainer = document.getElementById("accent-scale");
  const matrixContainer = document.getElementById("contrast-matrix");
  const codeOutput = document.getElementById("code-output");
  const exportStatus = document.getElementById("export-status");
  const overallScore = document.getElementById("overall-score");

  function t() {
    return I18N[lang] || I18N.es;
  }

  function saveState() {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ tokens: state, presetId: activePreset, lang })
      );
    } catch {
      // ignore
    }
  }

  function normalizeHex(val) {
    if (typeof val !== "string") return null;
    const clean = val.trim().replace(/^#/, "");
    if (/^[0-9a-fA-F]{6}$/.test(clean)) return "#" + clean.toUpperCase();
    if (/^[0-9a-fA-F]{3}$/.test(clean)) return "#" + clean.split("").map((c) => c + c).join("").toUpperCase();
    return null;
  }

  function hexToRgb(hex) {
    const n = normalizeHex(hex);
    if (!n) return { r: 0, g: 0, b: 0 };
    return {
      r: parseInt(n.slice(1, 3), 16),
      g: parseInt(n.slice(3, 5), 16),
      b: parseInt(n.slice(5, 7), 16)
    };
  }

  function rgbToHex(r, g, b) {
    const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
    return "#" + [clamp(r), clamp(g), clamp(b)].map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase();
  }

  function relativeLuminance(hex) {
    const { r, g, b } = hexToRgb(hex);
    const linear = [r, g, b].map((c) => {
      const s = c / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
  }

  function contrastRatio(hexA, hexB) {
    const l1 = relativeLuminance(hexA);
    const l2 = relativeLuminance(hexB);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function mixHex(hexA, hexB, weightB) {
    const a = hexToRgb(hexA);
    const b = hexToRgb(hexB);
    const w = Math.max(0, Math.min(1, weightB));
    return rgbToHex(a.r * (1 - w) + b.r * w, a.g * (1 - w) + b.g * w, a.b * (1 - w) + b.b * w);
  }

  function suggestAccessibleColor(fgHex, bgHex, targetRatio) {
    const bgLum = relativeLuminance(bgHex);
    const pole = bgLum > 0.18 ? "#000000" : "#FFFFFF";
    let best = fgHex;
    for (let step = 1; step <= 40; step += 1) {
      const candidate = mixHex(fgHex, pole, step / 40);
      if (contrastRatio(candidate, bgHex) >= targetRatio) {
        best = candidate;
        break;
      }
    }
    return best;
  }

  function bestTextOn(bgHex) {
    return contrastRatio("#FFFFFF", bgHex) >= contrastRatio("#111111", bgHex) ? "#FFFFFF" : "#111111";
  }

  function buildAccentScale(baseHex) {
    return [
      { step: 50, hex: mixHex(baseHex, "#FFFFFF", 0.9) },
      { step: 100, hex: mixHex(baseHex, "#FFFFFF", 0.78) },
      { step: 200, hex: mixHex(baseHex, "#FFFFFF", 0.6) },
      { step: 300, hex: mixHex(baseHex, "#FFFFFF", 0.4) },
      { step: 400, hex: mixHex(baseHex, "#FFFFFF", 0.2) },
      { step: 500, hex: baseHex },
      { step: 600, hex: mixHex(baseHex, "#000000", 0.18) },
      { step: 700, hex: mixHex(baseHex, "#000000", 0.36) },
      { step: 900, hex: mixHex(baseHex, "#000000", 0.62) }
    ];
  }

  function generateFromAccent(isDark) {
    const accent = state.accent;
    if (!isDark) {
      const bg = mixHex(accent, "#F7F7F5", 0.94);
      const surface = "#FFFFFF";
      const ink = mixHex(accent, "#141414", 0.88);
      const inkSoft = suggestAccessibleColor(mixHex(accent, "#525252", 0.82), surface, 5.2);
      const adjAccent = suggestAccessibleColor(accent, surface, 4.7);
      const border = suggestAccessibleColor(mixHex(accent, "#757575", 0.75), surface, 3.2);
      state = {
        bg,
        surface,
        ink,
        inkSoft,
        accent: adjAccent,
        border,
        success: "#1E6B3C",
        warning: "#8C5A00",
        danger: "#B3261E"
      };
    } else {
      const bg = mixHex(accent, "#111214", 0.92);
      const surface = mixHex(accent, "#1A1C1F", 0.88);
      const ink = "#F3F2EE";
      const inkSoft = suggestAccessibleColor("#B3B8BF", surface, 5.5);
      const adjAccent = suggestAccessibleColor(mixHex(accent, "#FFFFFF", 0.22), surface, 4.8);
      const border = suggestAccessibleColor("#767D87", surface, 3.2);
      state = {
        bg,
        surface,
        ink,
        inkSoft,
        accent: adjAccent,
        border,
        success: "#76D19B",
        warning: "#E2B659",
        danger: "#FF8A80"
      };
    }
    activePreset = "";
    presetSelect.value = "";
    saveState();
    renderControls();
    renderOutputs();
  }

  function applyStaticTranslations() {
    const tr = t();
    document.documentElement.lang = lang;
    document.getElementById("skip-link").textContent = tr.skip;
    document.getElementById("brand-sub").textContent = tr.brandSub;
    document.getElementById("label-preset").textContent = tr.labelPreset;
    document.getElementById("label-vision").textContent = tr.labelVision;
    document.getElementById("reset-label").textContent = tr.reset;
    document.getElementById("controls-heading").textContent = tr.controlsHeading;
    document.getElementById("controls-desc").textContent = tr.controlsDesc;
    document.getElementById("auto-light-btn").textContent = tr.autoLight;
    document.getElementById("auto-dark-btn").textContent = tr.autoDark;
    document.getElementById("scale-title").textContent = tr.scaleTitle;
    document.getElementById("preview-heading").textContent = tr.previewHeading;
    document.getElementById("preview-desc").textContent = tr.previewDesc;
    document.getElementById("preview-pill").textContent = tr.previewPill;
    document.getElementById("preview-meta").textContent = tr.previewMeta;
    document.getElementById("preview-title").textContent = tr.previewTitle;
    document.getElementById("preview-text").textContent = tr.previewText;
    document.getElementById("preview-field-label").textContent = tr.previewFieldLabel;
    document.getElementById("preview-demo-input").value = tr.previewEmail;
    document.getElementById("preview-alert-success").textContent = tr.alertSuccess;
    document.getElementById("preview-alert-warning").textContent = tr.alertWarning;
    document.getElementById("preview-alert-danger").textContent = tr.alertDanger;
    document.getElementById("preview-btn-primary").textContent = tr.btnPrimary;
    document.getElementById("preview-btn-ghost").textContent = tr.btnGhost;
    document.getElementById("matrix-heading").textContent = tr.matrixHeading;
    document.getElementById("matrix-desc").textContent = tr.matrixDesc;
    document.getElementById("export-heading").textContent = tr.exportHeading;
    document.getElementById("export-desc").textContent = tr.exportDesc;
    document.getElementById("copy-label").textContent = tr.copyCode;
    document.getElementById("download-label").textContent = tr.download;
    document.getElementById("tab-css").textContent = tr.tabCss;
    document.getElementById("tab-tailwind").textContent = tr.tabTailwind;
    document.getElementById("tab-json").textContent = tr.tabJson;
    document.getElementById("footer-copy").textContent = tr.footer;

    document.getElementById("lang-es").setAttribute("aria-pressed", String(lang === "es"));
    document.getElementById("lang-en").setAttribute("aria-pressed", String(lang === "en"));
  }

  function renderPresetOptions() {
    const tr = t();
    presetSelect.replaceChildren();
    const customOpt = document.createElement("option");
    customOpt.value = "";
    customOpt.textContent = tr.customPreset;
    presetSelect.appendChild(customOpt);

    PRESETS.forEach((preset) => {
      const opt = document.createElement("option");
      opt.value = preset.id;
      opt.textContent = preset.names[lang] || preset.names.es;
      presetSelect.appendChild(opt);
    });
    presetSelect.value = activePreset;
  }

  function renderVisionOptions() {
    const tr = t();
    visionSelect.replaceChildren();
    Object.entries(tr.vision).forEach(([val, label]) => {
      const opt = document.createElement("option");
      opt.value = val;
      opt.textContent = label;
      visionSelect.appendChild(opt);
    });
    visionSelect.value = activeVision;
  }

  function createControlRow(key) {
    const field = t().fields[key];
    const row = document.createElement("div");
    row.className = "control-row";

    const label = document.createElement("label");
    label.className = "control-label";
    label.htmlFor = `hex-${key}`;

    const nameSpan = document.createElement("span");
    nameSpan.textContent = field.label;

    const hintSpan = document.createElement("span");
    hintSpan.className = "control-hint";
    hintSpan.textContent = field.hint;

    label.append(nameSpan, hintSpan);

    const inputs = document.createElement("div");
    inputs.className = "control-inputs";

    const picker = document.createElement("input");
    picker.type = "color";
    picker.className = "color-picker";
    picker.value = state[key];
    picker.setAttribute("aria-label", field.label);

    const hexInput = document.createElement("input");
    hexInput.type = "text";
    hexInput.id = `hex-${key}`;
    hexInput.className = "hex-input";
    hexInput.value = state[key];
    hexInput.maxLength = 7;

    const errMsg = document.createElement("p");
    errMsg.className = "field-error";
    errMsg.hidden = true;
    errMsg.textContent = t().invalidHex;

    picker.addEventListener("input", () => {
      const val = picker.value.toUpperCase();
      state[key] = val;
      hexInput.value = val;
      hexInput.classList.remove("is-invalid");
      errMsg.hidden = true;
      activePreset = "";
      presetSelect.value = "";
      saveState();
      renderOutputs();
    });

    hexInput.addEventListener("input", () => {
      const parsed = normalizeHex(hexInput.value);
      if (parsed) {
        state[key] = parsed;
        picker.value = parsed;
        hexInput.classList.remove("is-invalid");
        errMsg.hidden = true;
        activePreset = "";
        presetSelect.value = "";
        saveState();
        renderOutputs();
      } else {
        hexInput.classList.add("is-invalid");
        errMsg.hidden = false;
      }
    });

    inputs.append(picker, hexInput);
    row.append(label, inputs, errMsg);
    return row;
  }

  function renderControls() {
    controlsContainer.replaceChildren();
    BASE_KEYS.forEach((k) => controlsContainer.appendChild(createControlRow(k)));

    const semHeader = document.createElement("p");
    semHeader.className = "control-group-title";
    semHeader.textContent = t().semanticGroup;
    controlsContainer.appendChild(semHeader);

    SEMANTIC_KEYS.forEach((k) => controlsContainer.appendChild(createControlRow(k)));
  }

  function renderOutputs() {
    const tr = t();
    const scale = buildAccentScale(state.accent);
    scaleContainer.replaceChildren();

    scale.forEach((item) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "swatch-chip";
      chip.style.backgroundColor = item.hex;
      chip.style.color = bestTextOn(item.hex);
      chip.setAttribute("aria-label", `${item.step} ${item.hex}`);

      const step = document.createElement("span");
      step.className = "swatch-step";
      step.textContent = String(item.step);

      const hex = document.createElement("span");
      hex.className = "swatch-hex";
      hex.textContent = item.hex;

      chip.addEventListener("click", async () => {
        const scaleStatus = document.getElementById("scale-status");
        try {
          await navigator.clipboard.writeText(item.hex);
          scaleStatus.textContent = tr.copiedTone(item.step, item.hex);
        } catch {
          scaleStatus.textContent = tr.toneFallback(item.step, item.hex);
        }
        window.setTimeout(() => { scaleStatus.textContent = ""; }, 2200);
      });

      chip.append(step, hex);
      scaleContainer.appendChild(chip);
    });

    // Live preview
    const canvas = document.getElementById("preview-canvas");
    const card = document.getElementById("preview-card");
    const pill = document.getElementById("preview-pill");
    const meta = document.getElementById("preview-meta");
    const title = document.getElementById("preview-title");
    const text = document.getElementById("preview-text");
    const fieldLabel = document.getElementById("preview-field-label");
    const demoInput = document.getElementById("preview-demo-input");
    const btnPrimary = document.getElementById("preview-btn-primary");
    const btnGhost = document.getElementById("preview-btn-ghost");

    const alertSuccess = document.getElementById("preview-alert-success");
    const alertWarning = document.getElementById("preview-alert-warning");
    const alertDanger = document.getElementById("preview-alert-danger");

    canvas.style.backgroundColor = state.bg;
    card.style.backgroundColor = state.surface;
    card.style.borderColor = state.border;
    card.style.color = state.ink;
    title.style.color = state.ink;
    text.style.color = state.inkSoft;
    meta.style.color = state.inkSoft;
    fieldLabel.style.color = state.ink;
    demoInput.style.color = state.ink;
    demoInput.style.borderColor = state.border;

    pill.style.backgroundColor = scale[1].hex;
    pill.style.color = bestTextOn(scale[1].hex);

    alertSuccess.style.color = state.success;
    alertSuccess.style.borderColor = state.success;
    alertWarning.style.color = state.warning;
    alertWarning.style.borderColor = state.warning;
    alertDanger.style.color = state.danger;
    alertDanger.style.borderColor = state.danger;

    btnPrimary.style.backgroundColor = state.accent;
    btnPrimary.style.color = bestTextOn(state.accent);
    btnGhost.style.color = state.ink;

    const accentTextOnAccent = bestTextOn(state.accent);
    const pairs = [
      { name: tr.pairs.inkBg, fgKey: "ink", fg: state.ink, bg: state.bg, min: 4.5 },
      { name: tr.pairs.inkSurface, fgKey: "ink", fg: state.ink, bg: state.surface, min: 4.5 },
      { name: tr.pairs.softSurface, fgKey: "inkSoft", fg: state.inkSoft, bg: state.surface, min: 4.5 },
      { name: tr.pairs.accentSurface, fgKey: "accent", fg: state.accent, bg: state.surface, min: 4.5 },
      { name: tr.pairs.btnText, fgKey: null, fg: accentTextOnAccent, bg: state.accent, min: 4.5 },
      { name: tr.pairs.borderSurface, fgKey: "border", fg: state.border, bg: state.surface, min: 3.0 },
      { name: tr.pairs.dangerSurface, fgKey: "danger", fg: state.danger, bg: state.surface, min: 4.5 },
      { name: tr.pairs.successSurface, fgKey: "success", fg: state.success, bg: state.surface, min: 4.5 }
    ];

    matrixContainer.replaceChildren();
    let passedCount = 0;

    pairs.forEach((pair) => {
      const ratio = contrastRatio(pair.fg, pair.bg);
      const passesMin = ratio >= pair.min;
      const passesAAA = ratio >= 7.0;
      if (passesMin) passedCount += 1;

      const cardEl = document.createElement("article");
      cardEl.className = "contrast-item";

      const top = document.createElement("div");
      top.className = "contrast-top";

      const left = document.createElement("div");
      const nameEl = document.createElement("p");
      nameEl.className = "contrast-name";
      nameEl.textContent = pair.name;

      const pairEl = document.createElement("p");
      pairEl.className = "contrast-pair";
      pairEl.textContent = `${pair.fg} / ${pair.bg}`;

      left.append(nameEl, pairEl);

      const ratioEl = document.createElement("span");
      ratioEl.className = "contrast-ratio";
      ratioEl.textContent = `${ratio.toFixed(2)}:1`;

      top.append(left, ratioEl);

      const bottom = document.createElement("div");
      bottom.className = "contrast-bottom";

      const badge = document.createElement("span");
      badge.className = `wcag-badge ${passesAAA ? "badge-pass" : passesMin ? "badge-warn" : "badge-fail"}`;
      if (pair.min === 3.0) {
        badge.textContent = passesMin ? tr.badgeUiOk : tr.badgeUiFail;
      } else {
        badge.textContent = passesAAA ? tr.badgeAAA : passesMin ? tr.badgeAA : tr.badgeFail;
      }

      bottom.appendChild(badge);

      if (!passesMin && pair.fgKey) {
        const fixBtn = document.createElement("button");
        fixBtn.type = "button";
        fixBtn.className = "fix-btn";
        fixBtn.textContent = tr.fixAuto;
        fixBtn.addEventListener("click", () => {
          state[pair.fgKey] = suggestAccessibleColor(pair.fg, pair.bg, pair.min + 0.15);
          activePreset = "";
          presetSelect.value = "";
          saveState();
          renderControls();
          renderOutputs();
        });
        bottom.appendChild(fixBtn);
      }

      cardEl.append(top, bottom);
      matrixContainer.appendChild(cardEl);
    });

    overallScore.textContent = tr.legibleCount(passedCount, pairs.length);
    renderCode(scale);
  }

  function renderCode(scale) {
    let text = "";
    if (activeFormat === "css") {
      const scaleLines = scale.map((s) => `  --color-accent-${s.step}: ${s.hex};`).join("\n");
      text = `:root {\n  --color-bg: ${state.bg};\n  --color-surface: ${state.surface};\n  --color-ink: ${state.ink};\n  --color-ink-soft: ${state.inkSoft};\n  --color-accent: ${state.accent};\n  --color-border: ${state.border};\n  --color-success: ${state.success};\n  --color-warning: ${state.warning};\n  --color-danger: ${state.danger};\n${scaleLines}\n}`;
    } else if (activeFormat === "tailwind") {
      const scaleLines = scale.map((s) => `  --color-accent-${s.step}: ${s.hex};`).join("\n");
      text = `@theme {\n  --color-paper: ${state.bg};\n  --color-surface: ${state.surface};\n  --color-ink: ${state.ink};\n  --color-muted: ${state.inkSoft};\n  --color-brand: ${state.accent};\n  --color-border: ${state.border};\n  --color-success: ${state.success};\n  --color-warning: ${state.warning};\n  --color-danger: ${state.danger};\n${scaleLines}\n}`;
    } else {
      const scaleObj = {};
      scale.forEach((s) => { scaleObj[String(s.step)] = s.hex; });
      text = JSON.stringify(
        {
          colors: {
            bg: state.bg,
            surface: state.surface,
            ink: state.ink,
            inkSoft: state.inkSoft,
            accent: state.accent,
            border: state.border,
            success: state.success,
            warning: state.warning,
            danger: state.danger,
            accentScale: scaleObj
          }
        },
        null,
        2
      );
    }
    codeOutput.textContent = text;
  }

  function refreshAll() {
    applyStaticTranslations();
    renderPresetOptions();
    renderVisionOptions();
    renderControls();
    renderOutputs();
  }

  presetSelect.addEventListener("change", () => {
    const selected = PRESETS.find((p) => p.id === presetSelect.value);
    if (!selected) return;
    state = { ...selected.tokens };
    activePreset = selected.id;
    saveState();
    renderControls();
    renderOutputs();
  });

  visionSelect.addEventListener("change", () => {
    const canvas = document.getElementById("preview-canvas");
    activeVision = visionSelect.value;
    canvas.style.filter = activeVision === "normal" ? "none" : `url(#cvd-${activeVision})`;
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      lang = btn.dataset.lang === "en" ? "en" : "es";
      saveState();
      refreshAll();
    });
  });

  document.getElementById("auto-light-btn").addEventListener("click", () => {
    generateFromAccent(false);
    exportStatus.textContent = t().autoLightDone;
    window.setTimeout(() => { exportStatus.textContent = ""; }, 2500);
  });

  document.getElementById("auto-dark-btn").addEventListener("click", () => {
    generateFromAccent(true);
    exportStatus.textContent = t().autoDarkDone;
    window.setTimeout(() => { exportStatus.textContent = ""; }, 2500);
  });

  document.querySelectorAll(".tab-btn").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeFormat = tab.dataset.format || "css";
      document.querySelectorAll(".tab-btn").forEach((el) => {
        el.setAttribute("aria-selected", String(el === tab));
      });
      renderCode(buildAccentScale(state.accent));
    });
  });

  document.getElementById("reset-btn").addEventListener("click", () => {
    state = { ...PRESETS[0].tokens };
    activePreset = PRESETS[0].id;
    presetSelect.value = activePreset;
    activeVision = "normal";
    visionSelect.value = "normal";
    document.getElementById("preview-canvas").style.filter = "none";
    saveState();
    renderControls();
    renderOutputs();
    exportStatus.textContent = t().resetDone;
    window.setTimeout(() => { exportStatus.textContent = ""; }, 2500);
  });

  document.getElementById("copy-code-btn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(codeOutput.textContent || "");
      exportStatus.textContent = t().copiedCode(activeFormat);
    } catch {
      exportStatus.textContent = t().copyFallback;
    }
    window.setTimeout(() => { exportStatus.textContent = ""; }, 3000);
  });

  document.getElementById("download-code-btn").addEventListener("click", () => {
    const ext = activeFormat === "json" ? "json" : "css";
    const blob = new Blob([codeOutput.textContent || ""], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tokens.${ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    exportStatus.textContent = t().downloaded(ext);
    window.setTimeout(() => { exportStatus.textContent = ""; }, 3000);
  });

  refreshAll();
})();
