/**
 * Torino Glass — Interacciones ligeras en JavaScript puro
 * - Navegación responsive y estado de scroll
 * - Explorador de las 5 líneas de producto (con URL compartible ?linea=...)
 * - Simulador visual interactivo de acabados y espesores de cristal
 * - Modal de cotización honesta (arma el mensaje exacto para WhatsApp)
 * - Indicador en vivo de horario de atención (America/Mexico_City)
 * - Revelado suave al hacer scroll respetando prefers-reduced-motion
 */
(function () {
  "use strict";

  const CFG = window.TORINO_CONFIG || {};
  const DATA = window.TORINO_DATA || { lines: [], glassFinishes: [], brands: [] };

  const ICON_WA =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>';
  const ICON_LINK =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';
  const ICON_DL =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>';
  const ICON_GRID =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="1"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>';
  const ICON_HW =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="7" height="16"/><rect x="14" y="4" width="7" height="16"/><line x1="10" y1="9" x2="14" y2="9"/><line x1="10" y1="15" x2="14" y2="15"/></svg>';

  function waUrl(message) {
    const num = (CFG.whatsapp && CFG.whatsapp.number) || "5215616707917";
    const text = message || (CFG.whatsapp && CFG.whatsapp.defaultMessage) || "";
    return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ----------------------------------------------------------------------
   * Header scroll + Mobile Drawer
   * ---------------------------------------------------------------------- */
  function initNavigation() {
    const header = document.querySelector(".site-header");
    const toggle = document.querySelector(".nav-toggle");
    const drawer = document.querySelector(".mobile-drawer");

    if (header && !header.classList.contains("site-header--solid")) {
      const onScroll = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 40);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    if (toggle && drawer) {
      const setOpen = (open) => {
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
        drawer.classList.toggle("is-open", open);
        drawer.setAttribute("aria-hidden", String(!open));
        document.body.style.overflow = open ? "hidden" : "";
      };

      toggle.addEventListener("click", () => {
        const isOpen = toggle.getAttribute("aria-expanded") === "true";
        setOpen(!isOpen);
      });

      drawer.querySelectorAll("a, button[data-open-quote]").forEach((el) => {
        el.addEventListener("click", () => setOpen(false));
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && drawer.classList.contains("is-open")) {
          setOpen(false);
          toggle.focus();
        }
      });
    }
  }

  /* ----------------------------------------------------------------------
   * Render de marca y datos de contacto desde config.js
   * ---------------------------------------------------------------------- */
  function hydrateConfigBindings() {
    document.querySelectorAll("[data-wa-default]").forEach((a) => {
      a.setAttribute("href", waUrl());
    });

    document.querySelectorAll("[data-wa-display]").forEach((el) => {
      if (CFG.whatsapp) el.textContent = CFG.whatsapp.display;
    });

    const phonesContainer = document.querySelector("[data-phones-list]");
    if (phonesContainer && CFG.phones) {
      phonesContainer.innerHTML = CFG.phones
        .map(
          (p) =>
            `<a href="${escapeHtml(p.href)}" aria-label="Llamar al ${escapeHtml(p.display)}">${escapeHtml(p.display)}</a>`
        )
        .join("");
    }

    document.querySelectorAll("[data-address-full]").forEach((el) => {
      if (CFG.address) el.textContent = CFG.address.full;
    });

    document.querySelectorAll("[data-maps-link]").forEach((a) => {
      if (CFG.address) a.setAttribute("href", CFG.address.mapsSearchUrl);
    });

    document.querySelectorAll("[data-maps-embed]").forEach((iframe) => {
      if (CFG.address && !iframe.getAttribute("src")) {
        iframe.setAttribute("src", CFG.address.mapsEmbed);
      }
    });

    document.querySelectorAll("[data-copyright-year]").forEach((el) => {
      el.textContent = String(CFG.copyrightYear || new Date().getFullYear());
    });

    renderOpenStatus();
  }

  function renderOpenStatus() {
    const pill = document.querySelector("[data-open-status]");
    if (!pill || !CFG.hours) return;
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: CFG.hours.timezone,
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).formatToParts(now);

      const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
      const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      const dow = dayMap[map.weekday];
      const mins = parseInt(map.hour, 10) * 60 + parseInt(map.minute, 10);

      let isOpen = false;
      for (const s of CFG.hours.schedule) {
        if (s.days.includes(dow) && s.openMin !== null && s.closeMin !== null) {
          isOpen = mins >= s.openMin && mins < s.closeMin;
        }
      }

      pill.innerHTML = `<span class="status-dot ${isOpen ? "is-open" : ""}" aria-hidden="true"></span>${
        isOpen ? "Abierto ahora · Atizapán" : "Cerrado ahora · Cotiza por WhatsApp"
      }`;
    } catch {
      pill.textContent = "Lun–Vie 9:00–17:30 · Sáb 9:00–14:00";
    }
  }

  /* ----------------------------------------------------------------------
   * Catálogos PDF desde config.js
   * ---------------------------------------------------------------------- */
  function renderCatalogCards() {
    const grids = document.querySelectorAll("[data-catalog-grid]");
    if (!grids.length || !CFG.catalogs) return;

    const html = CFG.catalogs
      .map((cat) => {
        const icon = cat.icon === "hardware" ? ICON_HW : ICON_GRID;
        return `
          <article class="catalog-card" data-reveal>
            <div class="catalog-card__top">
              <div class="catalog-icon">${icon}</div>
              <span class="catalog-tag">${escapeHtml(cat.tag)}</span>
            </div>
            <h3>${escapeHtml(cat.title)}</h3>
            <p>${escapeHtml(cat.subtitle)}</p>
            <div class="catalog-card__meta">
              <span>${escapeHtml(cat.filename)}</span>
              <a class="btn btn--green btn--sm" href="${escapeHtml(cat.file)}" target="_blank" rel="noopener" download="${escapeHtml(cat.filename)}">
                ${ICON_DL} Descargar PDF
              </a>
            </div>
          </article>
        `;
      })
      .join("");

    grids.forEach((g) => {
      g.innerHTML = html;
    });
  }

  /* ----------------------------------------------------------------------
   * Explorador de las 5 líneas de producto (#productos)
   * ---------------------------------------------------------------------- */
  function buildProductPanelHtml(line, includeShare) {
    const brandsHtml = line.brands
      .map((b) => `<span class="brand-chip">${escapeHtml(b)}</span>`)
      .join("");

    const groupsHtml = line.groups
      .map(
        (g) => `
        <div class="spec-group">
          <h4 class="spec-group__title">${escapeHtml(g.title)}</h4>
          <ul class="spec-list">
            ${g.items
              .map(
                (item) => `
              <li>
                <span class="spec-list__key">${escapeHtml(item.label)}</span>
                <span class="spec-list__val">${escapeHtml(item.detail)}</span>
              </li>`
              )
              .join("")}
          </ul>
        </div>`
      )
      .join("");

    const shareBtn = includeShare
      ? `<button type="button" class="btn btn--outline btn--sm" data-copy-line="${escapeHtml(line.id)}">
           ${ICON_LINK} Copiar enlace
         </button>
         <span class="copy-toast" data-copy-toast aria-live="polite"></span>`
      : "";

    return `
      <article class="product-panel" id="linea-${escapeHtml(line.id)}" aria-label="${escapeHtml(line.name)}">
        <div class="product-panel__media">
          <img src="${escapeHtml(line.image)}" alt="${escapeHtml(line.imageAlt)}" loading="lazy" decoding="async" width="1000" height="750" />
          <span class="product-panel__meta-tag">${escapeHtml(line.meta)}</span>
        </div>
        <div class="product-panel__body">
          <div class="product-panel__top">
            <h3 class="product-panel__title">${escapeHtml(line.name)}</h3>
            <span class="product-panel__num">LÍNEA ${escapeHtml(line.index)} / 05</span>
          </div>
          <p class="product-panel__headline">${escapeHtml(line.headline)}</p>
          <p class="product-panel__summary">${escapeHtml(line.summary)}</p>
          <div class="brand-chips">${brandsHtml}</div>
          <div class="spec-groups">${groupsHtml}</div>
          <div class="product-panel__actions">
            <button type="button" class="btn btn--green" data-open-quote data-quote-line="${escapeHtml(line.name)}" data-quote-note="${escapeHtml(line.quotePrompt)}">
              ${ICON_WA} Cotizar ${escapeHtml(line.shortName)}
            </button>
            ${shareBtn}
          </div>
        </div>
      </article>
    `;
  }

  function initProductExplorer() {
    const tabsHost = document.querySelector("[data-line-tabs]");
    const stageHost = document.querySelector("[data-product-stage]");
    const modeBtn = document.querySelector("[data-view-all-toggle]");
    if (!tabsHost || !stageHost || !DATA.lines.length) return;

    const params = new URLSearchParams(window.location.search);
    const paramLine = params.get("linea");
    let activeId = DATA.lines.some((l) => l.id === paramLine)
      ? paramLine
      : DATA.lines[0].id;
    let showAll = false;

    function renderTabs() {
      tabsHost.innerHTML = DATA.lines
        .map(
          (l) => `
          <button
            type="button"
            role="tab"
            class="line-tab ${!showAll && l.id === activeId ? "is-active" : ""}"
            aria-selected="${!showAll && l.id === activeId ? "true" : "false"}"
            data-line-id="${escapeHtml(l.id)}"
          >
            <span class="line-tab__num">${escapeHtml(l.index)}</span>
            ${escapeHtml(l.shortName)}
          </button>`
        )
        .join("");

      tabsHost.querySelectorAll(".line-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeId = btn.dataset.lineId;
          showAll = false;
          updateUrl(activeId);
          render();
        });
      });
    }

    function updateUrl(id) {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set("linea", id);
        window.history.replaceState({}, "", url.toString());
      } catch {
        // Sin soporte history en entornos restringidos
      }
    }

    function bindShareButtons() {
      stageHost.querySelectorAll("[data-copy-line]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const lineId = btn.dataset.copyLine;
          const url = new URL(window.location.href);
          url.searchParams.set("linea", lineId);
          url.hash = "productos";
          const toast = btn.parentElement.querySelector("[data-copy-toast]");
          try {
            await navigator.clipboard.writeText(url.toString());
            if (toast) toast.textContent = "Enlace copiado";
          } catch {
            if (toast) toast.textContent = "Copia la URL de tu navegador";
          }
          setTimeout(() => {
            if (toast) toast.textContent = "";
          }, 2600);
        });
      });
    }

    function render() {
      renderTabs();
      if (showAll) {
        stageHost.innerHTML = `<div class="all-lines-stack">${DATA.lines
          .map((l) => buildProductPanelHtml(l, true))
          .join("")}</div>`;
        if (modeBtn) modeBtn.textContent = "Ver por pestañas";
      } else {
        const line = DATA.lines.find((l) => l.id === activeId) || DATA.lines[0];
        stageHost.innerHTML = buildProductPanelHtml(line, true);
        if (modeBtn) modeBtn.textContent = "Ver las 5 líneas juntas";
      }
      bindShareButtons();
      bindQuoteTriggers(stageHost);
    }

    if (modeBtn) {
      modeBtn.addEventListener("click", () => {
        showAll = !showAll;
        render();
      });
    }

    render();
  }

  /* ----------------------------------------------------------------------
   * Simulador interactivo de acabados de cristal (#acabados)
   * ---------------------------------------------------------------------- */
  function initGlassStudio() {
    const root = document.querySelector("[data-glass-studio]");
    if (!root || !DATA.glassFinishes.length) return;

    const swatchesEl = root.querySelector("[data-finish-swatches]");
    const thickEl = root.querySelector("[data-thickness-pills]");
    const processEl = root.querySelector("[data-process-pills]");
    const paneEl = root.querySelector("[data-glass-pane]");
    const edgeEl = root.querySelector("[data-glass-edge]");
    const sheenEl = root.querySelector("[data-glass-sheen]");
    const stampEl = root.querySelector("[data-glass-stamp]");
    const badgeEl = root.querySelector("[data-stage-badge]");
    const titleEl = root.querySelector("[data-finish-title]");
    const availEl = root.querySelector("[data-finish-avail]");
    const usesEl = root.querySelector("[data-finish-uses]");
    const privLabelEl = root.querySelector("[data-privacy-label]");
    const privBarEl = root.querySelector("[data-privacy-bar]");
    const solarLabelEl = root.querySelector("[data-solar-label]");
    const solarBarEl = root.querySelector("[data-solar-bar]");
    const quoteBtn = root.querySelector("[data-glass-quote-btn]");

    const allThicknesses = ["3 mm", "4 mm", "6 mm", "10 mm", "12 mm"];
    const processes = [
      "Crudo (corte u hoja)",
      "Templado",
      "Templado + perforaciones"
    ];

    let state = {
      finishId: DATA.glassFinishes[0].id,
      thickness: "6 mm",
      process: processes[1]
    };

    const edgeWidths = {
      "3 mm": "6px",
      "4 mm": "8px",
      "6 mm": "12px",
      "10 mm": "18px",
      "12 mm": "22px"
    };

    function update() {
      const f =
        DATA.glassFinishes.find((item) => item.id === state.finishId) ||
        DATA.glassFinishes[0];

      if (!f.thicknesses.includes(state.thickness)) {
        state.thickness = f.thicknesses[0];
      }

      // Swatches
      swatchesEl.innerHTML = DATA.glassFinishes
        .map(
          (item) => `
          <button type="button" class="swatch-btn ${item.id === f.id ? "is-active" : ""}" data-finish-id="${escapeHtml(item.id)}" aria-pressed="${item.id === f.id}">
            <span class="swatch-chip" style="background:${escapeHtml(item.swatch)};"></span>
            <span>${escapeHtml(item.name.split(" (")[0])}</span>
          </button>`
        )
        .join("");

      swatchesEl.querySelectorAll("[data-finish-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.finishId = btn.dataset.finishId;
          update();
        });
      });

      // Espesores
      thickEl.innerHTML = allThicknesses
        .map((t) => {
          const allowed = f.thicknesses.includes(t);
          const active = state.thickness === t;
          return `<button type="button" class="option-pill ${active ? "is-active" : ""}" data-thick="${escapeHtml(t)}" ${allowed ? "" : "disabled"} aria-pressed="${active}">${escapeHtml(t)}</button>`;
        })
        .join("");

      thickEl.querySelectorAll("[data-thick]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.thickness = btn.dataset.thick;
          update();
        });
      });

      // Tipo / proceso
      processEl.innerHTML = processes
        .map(
          (p) => `
          <button type="button" class="option-pill ${state.process === p ? "is-active" : ""}" data-proc="${escapeHtml(p)}" aria-pressed="${state.process === p}">
            ${escapeHtml(p)}
          </button>`
        )
        .join("");

      processEl.querySelectorAll("[data-proc]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.process = btn.dataset.proc;
          update();
        });
      });

      // Visual del cristal
      paneEl.style.background = f.paneBg;
      paneEl.style.backdropFilter = f.backdropFilter;
      paneEl.style.webkitBackdropFilter = f.backdropFilter;
      edgeEl.style.background = f.edgeColor;
      edgeEl.style.setProperty("--edge-w", edgeWidths[state.thickness] || "12px");
      sheenEl.style.opacity = String(f.sheenOpacity);
      stampEl.textContent = `${f.name.split(" (")[0]} · ${state.thickness}`;
      badgeEl.textContent = state.process;

      // Lectura técnica
      titleEl.textContent = `${f.name} — ${state.thickness}`;
      availEl.textContent = f.availability;
      usesEl.textContent = `Aplicaciones frecuentes: ${f.uses}`;
      privLabelEl.textContent = f.privacyLabel;
      privBarEl.style.width = `${f.privacyScore}%`;
      solarLabelEl.textContent = f.solarLabel;
      solarBarEl.style.width = `${f.solarScore}%`;

      if (quoteBtn) {
        const msg = `Hola Torino Glass, quiero cotizar ${f.name} en ${state.thickness} (${state.process}). Medidas aproximadas y piezas: `;
        quoteBtn.dataset.quoteLine = "Vidrio";
        quoteBtn.dataset.quoteNote = msg;
      }
    }

    update();
  }

  /* ----------------------------------------------------------------------
   * Modal de cotización rápida (genera mensaje real hacia WhatsApp)
   * ---------------------------------------------------------------------- */
  const quoteModal = document.getElementById("quote-modal");
  let lastTrigger = null;

  function openQuoteModal(presetLine, presetNote, trigger) {
    if (!quoteModal) return;
    lastTrigger = trigger || document.activeElement;
    const lineSelect = quoteModal.querySelector("#quote-line");
    const detailsEl = quoteModal.querySelector("#quote-details");

    if (lineSelect && presetLine) {
      const exists = Array.from(lineSelect.options).some(
        (o) => o.value === presetLine
      );
      if (exists) lineSelect.value = presetLine;
    }
    if (detailsEl && presetNote) {
      const cleaned = presetNote
        .replace(/^Hola Torino Glass,\s*/i, "")
        .trim();
      detailsEl.value = cleaned
        ? cleaned.charAt(0).toUpperCase() + cleaned.slice(1)
        : "";
    }

    updateQuotePreview();
    quoteModal.classList.add("is-open");
    quoteModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(() => {
      const nameInput = quoteModal.querySelector("#quote-name");
      if (nameInput) nameInput.focus();
    }, 60);
  }

  function closeQuoteModal() {
    if (!quoteModal) return;
    quoteModal.classList.remove("is-open");
    quoteModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  function composeQuoteMessage() {
    if (!quoteModal) return "";
    const name = (quoteModal.querySelector("#quote-name")?.value || "").trim();
    const line = quoteModal.querySelector("#quote-line")?.value || "Vidrio";
    const delivery =
      quoteModal.querySelector("#quote-delivery")?.value ||
      "Recoger en sucursal (Atizapán)";
    const details = (
      quoteModal.querySelector("#quote-details")?.value || ""
    ).trim();

    const parts = [
      `Hola Torino Glass${name ? `, soy ${name}` : ""}.`,
      `Me gustaría cotizar material de la línea: ${line}.`,
      details ? `Detalles: ${details}` : "Solicito asesoría sobre disponibilidad y precio.",
      `Entrega: ${delivery}.`
    ];
    return parts.join("\n");
  }

  function updateQuotePreview() {
    if (!quoteModal) return;
    const preview = quoteModal.querySelector("[data-quote-preview]");
    const sendLink = quoteModal.querySelector("[data-quote-send]");
    const msg = composeQuoteMessage();
    if (preview) preview.textContent = msg;
    if (sendLink) sendLink.setAttribute("href", waUrl(msg));
  }

  function bindQuoteTriggers(scope) {
    (scope || document).querySelectorAll("[data-open-quote]").forEach((btn) => {
      if (btn.dataset.quoteBound) return;
      btn.dataset.quoteBound = "1";
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        openQuoteModal(btn.dataset.quoteLine, btn.dataset.quoteNote, btn);
      });
    });
  }

  function initQuoteModal() {
    if (!quoteModal) return;
    bindQuoteTriggers(document);

    quoteModal.querySelectorAll("[data-close-quote]").forEach((el) => {
      el.addEventListener("click", closeQuoteModal);
    });

    quoteModal.addEventListener("click", (e) => {
      if (e.target === quoteModal) closeQuoteModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && quoteModal.classList.contains("is-open")) {
        closeQuoteModal();
      }
    });

    ["#quote-name", "#quote-line", "#quote-delivery", "#quote-details"].forEach(
      (sel) => {
        const el = quoteModal.querySelector(sel);
        if (el) el.addEventListener("input", updateQuotePreview);
        if (el && el.tagName === "SELECT") {
          el.addEventListener("change", updateQuotePreview);
        }
      }
    );

    const copyBtn = quoteModal.querySelector("[data-quote-copy]");
    const copyMsg = quoteModal.querySelector("[data-quote-copy-status]");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(composeQuoteMessage());
          if (copyMsg) copyMsg.textContent = "Mensaje copiado al portapapeles";
        } catch {
          if (copyMsg) copyMsg.textContent = "Selecciona el texto para copiarlo";
        }
        setTimeout(() => {
          if (copyMsg) copyMsg.textContent = "";
        }, 2500);
      });
    }

    updateQuotePreview();
  }

  /* ----------------------------------------------------------------------
   * Ocultar botón flotante sobre el Hero inicial y sobre el footer
   * para nunca tapar specs en móvil ni enlaces del footer en escritorio
   * ---------------------------------------------------------------------- */
  function initFloatingCtaVisibility() {
    const waFloat = document.querySelector(".wa-float");
    if (!waFloat) return;
    const footer = document.querySelector(".site-footer");
    const hasHero = Boolean(document.querySelector(".hero"));
    let footerInView = false;

    const sync = () => {
      const overHero = hasHero && window.scrollY < 220;
      waFloat.classList.toggle("is-hidden", overHero || footerInView);
    };

    window.addEventListener("scroll", sync, { passive: true });
    if (footer && "IntersectionObserver" in window) {
      const fio = new IntersectionObserver(
        (entries) => {
          footerInView = entries.some((e) => e.isIntersecting);
          sync();
        },
        { threshold: 0.08 }
      );
      fio.observe(footer);
    }
    sync();
  }

  /* ----------------------------------------------------------------------
   * Revelado suave al hacer scroll (con disparo generoso anti-vacíos)
   * ---------------------------------------------------------------------- */
  function initScrollReveal() {
    const els = document.querySelectorAll("[data-reveal]");
    if (!els.length) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealNowIfNear = () => {
      const limit = window.innerHeight + 120;
      els.forEach((el) => {
        if (!el.classList.contains("is-visible")) {
          const rect = el.getBoundingClientRect();
          if (rect.top < limit) el.classList.add("is-visible");
        }
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "120px 0px 120px 0px" }
    );

    els.forEach((el) => io.observe(el));
    revealNowIfNear();
    window.addEventListener("scroll", revealNowIfNear, { passive: true });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    hydrateConfigBindings();
    renderCatalogCards();
    initProductExplorer();
    initGlassStudio();
    initQuoteModal();
    initFloatingCtaVisibility();
    initScrollReveal();
  });
})();
