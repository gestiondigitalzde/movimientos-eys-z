/* ==========================================================================
   MOTOR INTERACTIVO DE PRESENTACIÓN · ZÚÑIGA DECO CANCÚN
   Navegación por teclado/clic y simulaciones visuales en vivo
   ========================================================================== */

(function () {
  "use strict";

  const ILL = window.ZUNIGA_ILLUSTRATIONS;
  const slides = Array.from(document.querySelectorAll(".slide"));
  const TOTAL = slides.length;
  let currentIdx = 0;

  // =========================================================================
  // 1. MONTAJE INICIAL DE ILUSTRACIONES SVG
  // =========================================================================
  function mountIllustrations() {
    const heroBox = document.getElementById("stage-hero-svg");
    if (heroBox) heroBox.innerHTML = ILL.renderHeroEcosystem();

    const chairsBox = document.getElementById("stage-chairs-svg");
    if (chairsBox) chairsBox.innerHTML = ILL.renderTenChairsSVG();

    const idBad = document.getElementById("stage-id-bad");
    if (idBad) idBad.innerHTML = ILL.renderIdentityBadSVG();

    const idGood = document.getElementById("stage-id-good");
    if (idGood) idGood.innerHTML = ILL.renderIdentityGoodSVG();

    const journeyBox = document.getElementById("stage-journey-svg");
    if (journeyBox) journeyBox.innerHTML = ILL.renderJourneyMapSVG();

    const foundBox = document.getElementById("stage-foundations-svg");
    if (foundBox) foundBox.innerHTML = ILL.renderFoundationsSVG();

    const adaptBox = document.getElementById("stage-adaptation-svg");
    if (adaptBox) adaptBox.innerHTML = ILL.renderTeamAdaptationSVG();

    const victoryBox = document.getElementById("stage-victory-svg");
    if (victoryBox) victoryBox.innerHTML = ILL.renderVictoryTeamSVG();
  }

  // =========================================================================
  // 2. NAVEGACIÓN DEL DECK (FLECHAS, PUNTOS, ÍNDICE Y PANTALLA COMPLETA)
  // =========================================================================
  function buildNavUI() {
    const dotsWrap = document.getElementById("progress-dots");
    const ovGrid = document.getElementById("overview-grid");
    if (dotsWrap) {
      dotsWrap.innerHTML = slides.map((s, i) => `
        <button type="button" class="nav-dot ${i === 0 ? "is-active" : ""}" data-go="${i}" title="Escena ${i + 1}: ${s.dataset.title || ""}"></button>
      `).join("");
      dotsWrap.querySelectorAll(".nav-dot").forEach(btn => {
        btn.addEventListener("click", () => goToSlide(Number(btn.dataset.go)));
      });
    }

    if (ovGrid) {
      ovGrid.innerHTML = slides.map((s, i) => `
        <button type="button" class="overview-item ${i === 0 ? "is-current" : ""}" data-go="${i}">
          <div style="display:flex; align-items:center; gap:12px;">
            <span style="font-family:var(--font-mono); font-size:12px; font-weight:700; color:var(--brand-cyan);">${String(i + 1).padStart(2, "0")}</span>
            <span style="font-size:14px; font-weight:600;">${s.dataset.title || ("Escena " + (i + 1))}</span>
          </div>
        </button>
      `).join("");
      ovGrid.querySelectorAll(".overview-item").forEach(btn => {
        btn.addEventListener("click", () => {
          goToSlide(Number(btn.dataset.go));
          toggleOverview(false);
        });
      });
    }
  }

  function goToSlide(idx) {
    const target = Math.max(0, Math.min(TOTAL - 1, idx));
    currentIdx = target;

    slides.forEach((el, i) => {
      el.classList.toggle("is-active", i === currentIdx);
      el.classList.toggle("is-prev", i < currentIdx);
    });

    const counter = document.getElementById("slide-counter");
    if (counter) {
      counter.textContent = `${String(currentIdx + 1).padStart(2, "0")} / ${String(TOTAL).padStart(2, "0")}`;
    }

    document.querySelectorAll(".nav-dot").forEach((d, i) => d.classList.toggle("is-active", i === currentIdx));
    document.querySelectorAll(".overview-item").forEach((o, i) => o.classList.toggle("is-current", i === currentIdx));

    const prevBtn = document.getElementById("btn-prev");
    const nextBtn = document.getElementById("btn-next");
    if (prevBtn) prevBtn.disabled = currentIdx === 0;
    if (nextBtn) nextBtn.disabled = currentIdx === TOTAL - 1;

    if (currentIdx === 7) {
      renderStory(activeStory);
    }
    if (currentIdx === 9) {
      litPillarsCount = 0;
      updatePillarsUI();
    }
  }

  function toggleOverview(forceState) {
    const backdrop = document.getElementById("overview-backdrop");
    if (!backdrop) return;
    const willOpen = typeof forceState === "boolean" ? forceState : !backdrop.classList.contains("is-open");
    backdrop.classList.toggle("is-open", willOpen);
    backdrop.setAttribute("aria-hidden", willOpen ? "false" : "true");
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  // =========================================================================
  // 3. ESCENA 2 · EL JUEGO DE LAS 10 SILLAS (CAOS vs CONTROL)
  // =========================================================================
  const CHAOS_POSITIONS = [
    { x: 90, y: 120, r: -24 },
    { x: 158, y: 185, r: 19 },
    { x: 245, y: 108, r: -14 },
    { x: 318, y: 195, r: 32 },
    { x: 392, y: 132, r: -28 },
    { x: 486, y: 162, r: 22 },
    { x: 556, y: 112, r: -18 },
    { x: 116, y: 274, r: 27 },
    { x: 268, y: 288, r: -21 },
    { x: 468, y: 272, r: 44 }
  ];

  const ORDER_POSITIONS = [
    { x: 64, y: 108, r: 0, fill: "rgba(0,169,224,0.22)", stroke: "#38BDF8" },
    { x: 134, y: 108, r: 0, fill: "rgba(0,169,224,0.22)", stroke: "#38BDF8" },
    { x: 204, y: 108, r: 0, fill: "rgba(0,169,224,0.22)", stroke: "#38BDF8" },
    { x: 274, y: 108, r: 0, fill: "rgba(0,169,224,0.22)", stroke: "#38BDF8" },
    { x: 344, y: 108, r: 0, fill: "rgba(0,169,224,0.22)", stroke: "#38BDF8" },
    { x: 474, y: 108, r: 0, fill: "rgba(245,158,11,0.22)", stroke: "#FBBF24" },
    { x: 558, y: 108, r: 0, fill: "rgba(245,158,11,0.22)", stroke: "#FBBF24" },
    { x: 144, y: 274, r: 0, fill: "rgba(16,185,129,0.22)", stroke: "#34D399" },
    { x: 256, y: 274, r: 0, fill: "rgba(16,185,129,0.22)", stroke: "#34D399" },
    { x: 516, y: 274, r: 0, fill: "rgba(239,68,68,0.22)", stroke: "#F87171" }
  ];

  function setChairsMode(mode) {
    const isOrder = mode === "order";
    const orderZones = document.getElementById("chairs-order-zones");
    const chaosBg = document.getElementById("chairs-chaos-bg");
    if (orderZones) orderZones.style.opacity = isOrder ? "1" : "0";
    if (chaosBg) chaosBg.style.opacity = isOrder ? "0" : "1";

    for (let i = 0; i < 10; i++) {
      const g = document.getElementById("chair-unit-" + i);
      if (!g) continue;
      const p = isOrder ? ORDER_POSITIONS[i] : CHAOS_POSITIONS[i];
      g.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${p.r}deg)`;
      const fill = isOrder ? p.fill : "rgba(148,163,184,0.18)";
      const stroke = isOrder ? p.stroke : (i === 9 ? "#EF4444" : "#94A3B8");
      g.querySelectorAll("rect").forEach(r => { r.setAttribute("fill", fill); r.setAttribute("stroke", stroke); });
      g.querySelectorAll("line").forEach(l => l.setAttribute("stroke", stroke));
    }

    const btnChaos = document.getElementById("btn-chairs-chaos");
    const btnOrder = document.getElementById("btn-chairs-order");
    if (btnChaos) btnChaos.className = "seg-btn" + (!isOrder ? " is-active-danger" : "");
    if (btnOrder) btnOrder.className = "seg-btn" + (isOrder ? " is-active-ok" : "");

    const qBox = document.getElementById("chairs-question-box");
    const qTxt = document.getElementById("chairs-answer-text");
    if (qBox) {
      qBox.classList.toggle("is-order", isOrder);
      qBox.classList.toggle("is-chaos", !isOrder);
    }

    document.getElementById("stat-chair-free").textContent = isOrder ? "5" : "?";
    document.getElementById("stat-chair-free").className = "stat-num " + (isOrder ? "accent-cyan" : "accent-danger");
    document.getElementById("stat-chair-prep").textContent = isOrder ? "2" : "?";
    document.getElementById("stat-chair-event").textContent = isOrder ? "2" : "?";
    document.getElementById("stat-chair-dmg").textContent = isOrder ? "1" : "?";

    if (qTxt) {
      if (isOrder) {
        qTxt.style.color = "#6ee7b7";
        qTxt.textContent = "Respuesta en 2 segundos: Hoy tenemos 5 libres. Faltan 2 (o podemos liberar las 2 que regresan del evento). Cero sorpresas.";
      } else {
        qTxt.style.color = "#fca5a5";
        qTxt.textContent = "No sabemos. Hay que mandar a alguien a contar a pie, llamar a choferes y cruzar los dedos.";
      }
    }
  }

  // =========================================================================
  // 4. ESCENA 3 · SIMULADOR DE ESCANEO QR (REPETIBLE TODAS LAS VECES)
  // =========================================================================
  let qrRevealTimer = null;

  function triggerQrScan() {
    const svg = document.getElementById("qr-demo-svg");
    const card = document.getElementById("qr-kardex-reveal");
    if (!svg || !card) return;

    if (qrRevealTimer) {
      clearTimeout(qrRevealTimer);
      qrRevealTimer = null;
    }

    svg.classList.remove("is-scanning");
    card.classList.remove("is-open");

    // Re-clonar la barra láser SVG garantiza reinicio 100% confiable de la animación CSS
    const oldLaser = document.getElementById("qr-laser-bar");
    if (oldLaser && oldLaser.parentNode) {
      const freshLaser = oldLaser.cloneNode(true);
      oldLaser.parentNode.replaceChild(freshLaser, oldLaser);
    }

    svg.getBoundingClientRect();
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        svg.classList.add("is-scanning");
        qrRevealTimer = setTimeout(() => {
          card.classList.add("is-open");
        }, 720);
      });
    });
  }

  // =========================================================================
  // 5. ESCENA 4 · LA HISTORIA DEL VIAJE (5 PARADAS + ANTERIOR Y SIGUIENTE)
  // =========================================================================
  const JOURNEY_STOPS = [
    {
      x: 66,
      okTag: "CON CONTROL · PARADA 01 (BODEGA BASE)",
      okText: "El mueble está registrado en Bonfil, CEDIS o Puerto Aventuras con su ubicación exacta en plano y listo para rentar.",
      badTag: "SI SE SALTA ESTE PASO · FUGA EN BODEGA",
      badText: "Si entra o se mueve sin registrarse, el sistema dice que hay 10 cuando en realidad hay 6 y se prometen muebles que no existen."
    },
    {
      x: 256,
      okTag: "CON CONTROL · PARADA 02 (ZONA DE ALISTAMIENTO)",
      okText: "Se aparta para su ODS y se imprime su etiqueta con QR. Ya nadie más puede tomar esa pieza por error para otro evento.",
      badTag: "SI SE SALTA ESTE PASO · DOBLE COMPROMISO",
      badText: "Dos coordinadores cuentan con la misma mesa el mismo sábado y el cliente se queda sin su mobiliario el día del montaje."
    },
    {
      x: 446,
      okTag: "CON CONTROL · PARADA 03 (EN RUTA / VEHÍCULO)",
      okText: "Sube al camión con Hoja de Salida, chofer asignado y destino claro. En el Kardex aparece al instante como 'En Ruta'.",
      badTag: "SI SE SALTA ESTE PASO · FUGA EN TRASLADOS",
      badText: "Se suben piezas 'de palabra' al camión; si no llegan a destino, nadie sabe si se quedaron en Bonfil, en el camión o en un hotel."
    },
    {
      x: 636,
      okTag: "CON CONTROL · PARADA 04 (HOTEL / EVENTO)",
      okText: "Sabemos exactamente en qué hotel, bajo qué ODS y desde qué fecha está cada pieza fuera de bodega.",
      badTag: "SI SE SALTA ESTE PASO · MOBILIARIO OLVIDADO",
      badText: "Termina el evento y quedan sillas o telas rezagadas en un salón de hotel durante semanas sin que nadie las reclame."
    },
    {
      x: 826,
      okTag: "CON CONTROL · PARADA 05 (REGRESO Y REVISIÓN)",
      okText: "Al volver se cuenta contra lo que salió: lo bueno vuelve a bodega, lo dañado entra a revisión y lo faltante prende alerta roja.",
      badTag: "SI SE SALTA ESTE PASO · PÉRDIDA SILENCIOSA",
      badText: "Las piezas rotas se arrumban y las faltantes nadie las reporta. La merma se descubre meses tarde cuando ya no hay responsable."
    }
  ];

  let activeStop = 0;
  let journeySkipAlert = false;

  function renderJourneyStop(idx) {
    const n = JOURNEY_STOPS.length;
    activeStop = ((idx % n) + n) % n;
    const data = JOURNEY_STOPS[activeStop];

    const truck = document.getElementById("journey-truck-group");
    if (truck) truck.style.transform = `translate(${data.x}px, 114px)`;

    const gapAlert = document.getElementById("journey-gap-alert");
    if (gapAlert) gapAlert.style.opacity = journeySkipAlert ? "1" : "0";

    document.querySelectorAll(".stop-btn").forEach((btn, i) => {
      btn.classList.remove("is-active", "is-danger-active");
      if (i === activeStop) {
        btn.classList.add(journeySkipAlert ? "is-danger-active" : "is-active");
      }
    });

    const box = document.getElementById("journey-detail-box");
    const tag = document.getElementById("journey-detail-tag");
    const txt = document.getElementById("journey-detail-text");
    const skipLbl = document.getElementById("btn-journey-skip-lbl");
    const skipBtn = document.getElementById("btn-journey-skip");

    if (box) {
      box.classList.toggle("warn", journeySkipAlert);
      box.style.borderColor = journeySkipAlert ? "rgba(239,68,68,0.45)" : "rgba(0,169,224,0.28)";
      box.style.background = journeySkipAlert ? "rgba(239,68,68,0.1)" : "rgba(0,169,224,0.07)";
    }
    if (tag) {
      tag.textContent = journeySkipAlert ? data.badTag : data.okTag;
      tag.style.color = journeySkipAlert ? "#f87171" : "var(--brand-cyan)";
    }
    if (txt) txt.textContent = journeySkipAlert ? data.badText : data.okText;
    if (skipLbl) skipLbl.textContent = journeySkipAlert ? "Volver a ver flujo correcto" : "Ver qué pasa si se salta este paso";
    if (skipBtn) {
      skipBtn.className = journeySkipAlert ? "cta-pill cta-ok" : "cta-pill cta-ghost";
    }
  }

  // =========================================================================
  // 6. ESCENA 5 · LAS 3 FUGAS DE DINERO
  // =========================================================================
  function renderLeak(idx) {
    const stage = document.getElementById("stage-leak-svg");
    if (stage) stage.innerHTML = ILL.renderLeakSceneSVG(idx);
    document.querySelectorAll(".leak-tab").forEach((t, i) => t.classList.toggle("is-active", i === idx));
  }

  // =========================================================================
  // 7. ESCENA 6 · SEMÁFORO DE DAÑOS Y FALTANTES
  // =========================================================================
  function renderGuardMode(mode) {
    const isDano = mode === "dano";
    const stage = document.getElementById("stage-guard-svg");
    if (stage) stage.innerHTML = ILL.renderGuardFlowSVG(mode);

    const bD = document.getElementById("btn-guard-dano");
    const bF = document.getElementById("btn-guard-faltante");
    if (bD) bD.className = "seg-btn" + (isDano ? " is-active-warn" : "");
    if (bF) bF.className = "seg-btn" + (!isDano ? " is-active-danger" : "");

    const kicker = document.getElementById("guard-panel-kicker");
    const title = document.getElementById("guard-panel-title");
    const list = document.getElementById("guard-steps-list");

    const steps = isDano ? [
      { n: "1", c: "#f59e0b", bg: "rgba(245,158,11,0.16)", t: "Al detectarse un daño, se sube foto y se crea un Reporte Pendiente." },
      { n: "2", c: "#00a9e0", bg: "rgba(0,169,224,0.16)", t: "El stock no se descuenta a ciegas: el encargado revisa físicamente la pieza." },
      { n: "3", c: "#10b981", bg: "rgba(16,185,129,0.16)", t: "El encargado decide: se manda a reparación o se autoriza la baja oficial." }
    ] : [
      { n: "1", c: "#ef4444", bg: "rgba(239,68,68,0.16)", t: "Si el camión llega con 8 de 10 piezas, se reporta un Faltante (INC)." },
      { n: "2", c: "#00a9e0", bg: "rgba(0,169,224,0.16)", t: "El camión queda libre para seguir operando, pero la alerta roja sigue viva." },
      { n: "3", c: "#10b981", bg: "rgba(16,185,129,0.16)", t: "Se cierra solo cuando aparece en bodega/destino o se confirma extravío." }
    ];

    if (kicker) kicker.textContent = isDano ? "REGLA DE ORO · DAÑOS" : "REGLA DE ORO · FALTANTES";
    if (title) title.textContent = isDano ? "El encargado tiene la última palabra" : "El viaje sigue, pero la alerta no se apaga";
    if (list) {
      list.innerHTML = steps.map(s => `
        <div class="flow-step-item">
          <div class="flow-step-idx" style="color:${s.c}; background:${s.bg};">${s.n}</div>
          <div style="font-size:13.5px; color:var(--text-primary); line-height:1.4;">${s.t}</div>
        </div>
      `).join("");
    }
  }

  // =========================================================================
  // 8. ESCENA 7 · SIMULADOR DE CIMIENTOS (TEMPORADA ALTA +150 EVENTOS)
  // =========================================================================
  let stressActive = false;

  function toggleStressTest() {
    stressActive = !stressActive;
    const svg = document.getElementById("foundations-svg");
    const btn = document.getElementById("btn-stress-test");
    const lbl = document.getElementById("btn-stress-lbl");
    if (svg) svg.classList.toggle("stress-active", stressActive);
    if (btn) btn.className = stressActive ? "cta-pill cta-ghost" : "cta-pill cta-danger";
    if (lbl) lbl.textContent = stressActive ? "Reiniciar edificios" : "Simular Temporada Alta";
  }

  // =========================================================================
  // 9. ESCENA 8 · HISTORIAS REALES (MCDONALD'S MÁS PAUSADO & PANASONIC ORDENADO)
  // =========================================================================
  let activeStory = "mcd";
  let storyTimerIds = [];
  let stopwatchRafId = null;

  function clearStoryTimers() {
    storyTimerIds.forEach(id => clearTimeout(id));
    storyTimerIds = [];
    if (stopwatchRafId) {
      cancelAnimationFrame(stopwatchRafId);
      stopwatchRafId = null;
    }
  }

  function animateStopwatch(fromSec, toSec, durationMs) {
    const el = document.getElementById("story-stopwatch");
    if (!el) return;
    const start = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - p, 2.4);
      const val = Math.round(fromSec + (toSec - fromSec) * eased);
      if (val >= 60) {
        const m = Math.floor(val / 60);
        const s = val % 60;
        el.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")} min`;
        el.className = "stopwatch-display accent-warn";
      } else {
        el.textContent = `00:${String(val).padStart(2, "0")} seg`;
        el.className = "stopwatch-display accent-ok";
      }
      if (p < 1) {
        stopwatchRafId = requestAnimationFrame(tick);
      } else {
        stopwatchRafId = null;
      }
    }
    stopwatchRafId = requestAnimationFrame(tick);
  }

  function renderStory(key) {
    clearStoryTimers();
    activeStory = key;
    const isMcd = key === "mcd";

    const btnMcd = document.getElementById("btn-story-mcd");
    const btnPana = document.getElementById("btn-story-pana");
    if (btnMcd) btnMcd.className = "seg-btn" + (isMcd ? " is-active-ok" : "");
    if (btnPana) btnPana.className = "seg-btn" + (!isMcd ? " is-active-cyan" : "");

    const stage = document.getElementById("stage-story-svg");
    const kicker = document.getElementById("story-kicker");
    const heading = document.getElementById("story-heading");
    const body = document.getElementById("story-body");
    const lesson = document.getElementById("story-lesson");
    const mLabel = document.getElementById("story-metric-label");
    const mSub = document.getElementById("story-metric-sub");
    const sw = document.getElementById("story-stopwatch");

    if (isMcd) {
      if (stage) stage.innerHTML = ILL.renderMcDonaldsCourtSVG();
      if (kicker) kicker.textContent = 'SISTEMA "SPEEDEE" · 1948';
      if (heading) heading.textContent = "Los hermanos McDonald y la cancha de tenis";
      if (body) body.textContent = "Antes de crecer o franquiciar, cerraron su exitoso restaurante durante meses para rediseñar todo desde cero. Dibujaron con tiza el plano de la cocina en una cancha de tenis y cronometraron a sus empleados ensayando movimientos, borrando y corrigiendo hasta eliminar cada paso innecesario.";
      if (lesson) lesson.textContent = "Rediseñar y probar el proceso antes de arrancar redujo el tiempo de 30 minutos a 30 segundos y creó el estándar de toda una industria.";
      if (mLabel) mLabel.textContent = 'RESULTADO DEL SISTEMA "SPEEDEE"';
      if (mSub) mSub.textContent = "De 30 minutos a 30 segundos por orden";
      if (sw) {
        sw.textContent = "30:00 min";
        sw.className = "stopwatch-display accent-warn";
      }

      storyTimerIds.push(setTimeout(() => {
        const svg = document.getElementById("mcd-court-svg");
        if (svg) svg.classList.add("story-playing");
        animateStopwatch(1800, 30, 3400);
      }, 180));
    } else {
      if (stage) stage.innerHTML = ILL.renderPanasonicLabSVG();
      if (kicker) kicker.textContent = "FUNDADOR DE PANASONIC · KONOSUKE MATSUSHITA";
      if (heading) heading.textContent = "Años de prototipos en el sótano antes de salir";
      if (body) body.textContent = "Antes de lanzar su empresa, trabajó años observando fallas reales de diseño y fabricando prototipos en el sótano de su casa después de cada jornada. Rechazó salir al mercado hasta tener un producto técnicamente superior y procesos de producción completamente claros.";
      if (lesson) lesson.textContent = "No salir con algo a medias: corregir fallas antes de arrancar asegura un sistema sólido que resiste el crecimiento real.";
      if (mLabel) mLabel.textContent = "RESULTADO DE LA DISCIPLINA INICIAL";
      if (mSub) mSub.textContent = "De un taller en casa a líder industrial mundial";
      if (sw) {
        sw.textContent = "100% SÓLIDO";
        sw.className = "stopwatch-display accent-cyan";
      }

      [1, 2, 3, 4].forEach((n, i) => {
        storyTimerIds.push(setTimeout(() => {
          const node = document.getElementById("proto-" + n);
          if (node) node.classList.add("is-lit");
        }, 260 + i * 520));
      });
    }
  }

  // =========================================================================
  // 10. ESCENA 9 · EL CLÁSICO JUEGO "SOLO PUEDES ELEGIR 2"
  // =========================================================================
  // Mantenemos una cola FIFO de los 2 switches encendidos:
  // por defecto arranca en ["certero", "organizado"] (la combinación ganadora).
  let triActiveQueue = ["certero", "organizado"];

  function toggleTriangleOption(optKey) {
    const idx = triActiveQueue.indexOf(optKey);
    if (idx >= 0) {
      // Si intenta apagar uno, solo permitir si quedarían al menos 2 — o encender el 3ero para mantener siempre 2 claros
      const allKeys = ["rapido", "certero", "organizado"];
      const offKey = allKeys.find(k => !triActiveQueue.includes(k));
      triActiveQueue.splice(idx, 1);
      if (offKey) triActiveQueue.push(offKey);
    } else {
      // Encender el nuevo apaga automáticamente el más antiguo (clásico juego de 3 switches)
      if (triActiveQueue.length >= 2) {
        triActiveQueue.shift();
      }
      triActiveQueue.push(optKey);
    }
    renderTriangleUI();
  }

  function renderTriangleUI() {
    const hasRapido = triActiveQueue.includes("rapido");
    const hasCertero = triActiveQueue.includes("certero");
    const hasOrg = triActiveQueue.includes("organizado");

    const rowRap = document.getElementById("tri-opt-rapido");
    const rowCer = document.getElementById("tri-opt-certero");
    const rowOrg = document.getElementById("tri-opt-organizado");

    const isBest = hasCertero && hasOrg && !hasRapido;
    const activeCls = isBest ? "is-on-ok" : (hasRapido && hasCertero ? "is-on-warn" : "is-on");

    [
      [rowRap, hasRapido],
      [rowCer, hasCertero],
      [rowOrg, hasOrg]
    ].forEach(([el, on]) => {
      if (!el) return;
      el.classList.remove("is-on", "is-on-ok", "is-on-warn");
      if (on) el.classList.add(activeCls);
      el.setAttribute("aria-checked", on ? "true" : "false");
    });

    const card = document.getElementById("tri-result-card");
    const tag = document.getElementById("tri-result-tag");
    const txt = document.getElementById("tri-result-text");
    if (!card || !tag || !txt) return;

    card.classList.remove("is-best", "is-risk", "is-warn");

    if (hasCertero && hasOrg) {
      card.classList.add("is-best");
      tag.style.color = "#6ee7b7";
      tag.textContent = "ELECCIÓN INTELIGENTE · CERTERO + ORGANIZADO (SIN PRISAS)";
      txt.textContent = "Toma preparación y calma al inicio, pero crea un sistema exacto y limpio que todo el equipo domina todos los días.";
    } else if (hasRapido && hasCertero) {
      card.classList.add("is-warn");
      tag.style.color = "#fcd34d";
      tag.textContent = "RÁPIDO + CERTERO (PERO DESORGANIZADO / SIN EQUIPO)";
      txt.textContent = "Solo funciona mientras una sola persona lo vigila todo a mano. En cuanto falta o hay temporada alta, se desordena de nuevo.";
    } else {
      card.classList.add("is-risk");
      tag.style.color = "#fca5a5";
      tag.textContent = "RÁPIDO + ORGANIZADO (PERO SIN CERTEZA EN LOS DATOS)";
      txt.textContent = "Todos usan un sistema bonito y rápido, pero cargado con cantidades falsas, sin fotos o con códigos equivocados: acelera los errores.";
    }
  }

  // =========================================================================
  // 11. ESCENA 10 · LOS 4 PILARES CON REFLECTOR + REVELADO DE VICTORIA AL 4/4
  // =========================================================================
  let litPillarsCount = 0;

  function updatePillarsUI() {
    document.querySelectorAll(".pillar-card").forEach((card, i) => {
      card.classList.toggle("is-lit", i < litPillarsCount);
    });
    const btn = document.getElementById("btn-light-pillars");
    if (btn) {
      btn.querySelector("span").textContent = litPillarsCount >= 4
        ? "Apagar reflectores (reiniciar)"
        : `Encender pilar ${litPillarsCount + 1} de 4`;
    }
    const banner = document.getElementById("closing-victory-banner");
    if (banner) {
      banner.classList.toggle("is-revealed", litPillarsCount >= 4);
    }
    const victorySvg = document.getElementById("victory-team-svg");
    if (victorySvg) {
      victorySvg.classList.toggle("victory-boost", litPillarsCount >= 4);
    }
  }

  // =========================================================================
  // 12. EVENTOS Y ATAJOS DE TECLADO PARA PRESENTACIÓN EN PC
  // =========================================================================
  function bindEvents() {
    document.getElementById("btn-hero-start")?.addEventListener("click", () => goToSlide(1));
    document.getElementById("btn-prev")?.addEventListener("click", () => goToSlide(currentIdx - 1));
    document.getElementById("btn-next")?.addEventListener("click", () => goToSlide(currentIdx + 1));
    document.getElementById("btn-restart-deck")?.addEventListener("click", () => goToSlide(0));

    document.getElementById("btn-overview")?.addEventListener("click", () => toggleOverview());
    document.getElementById("btn-close-overview")?.addEventListener("click", () => toggleOverview(false));
    document.getElementById("overview-backdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "overview-backdrop") toggleOverview(false);
    });
    document.getElementById("btn-fullscreen")?.addEventListener("click", toggleFullscreen);

    // Escena 2
    document.getElementById("btn-chairs-chaos")?.addEventListener("click", () => setChairsMode("chaos"));
    document.getElementById("btn-chairs-order")?.addEventListener("click", () => setChairsMode("order"));

    // Escena 3
    document.getElementById("btn-scan-qr")?.addEventListener("click", triggerQrScan);

    // Escena 4
    document.querySelectorAll(".stop-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        journeySkipAlert = false;
        renderJourneyStop(Number(btn.dataset.stop));
      });
    });
    document.getElementById("btn-journey-prev")?.addEventListener("click", () => {
      journeySkipAlert = false;
      renderJourneyStop(activeStop - 1);
    });
    document.getElementById("btn-journey-next")?.addEventListener("click", () => {
      journeySkipAlert = false;
      renderJourneyStop(activeStop + 1);
    });
    document.getElementById("btn-journey-skip")?.addEventListener("click", () => {
      journeySkipAlert = !journeySkipAlert;
      renderJourneyStop(activeStop);
    });

    // Escena 5
    document.querySelectorAll(".leak-tab").forEach(tab => {
      tab.addEventListener("click", () => renderLeak(Number(tab.dataset.leak)));
    });

    // Escena 6
    document.getElementById("btn-guard-dano")?.addEventListener("click", () => renderGuardMode("dano"));
    document.getElementById("btn-guard-faltante")?.addEventListener("click", () => renderGuardMode("faltante"));

    // Escena 7
    document.getElementById("btn-stress-test")?.addEventListener("click", toggleStressTest);

    // Escena 8
    document.getElementById("btn-story-mcd")?.addEventListener("click", () => renderStory("mcd"));
    document.getElementById("btn-story-pana")?.addEventListener("click", () => renderStory("pana"));
    document.getElementById("btn-story-replay")?.addEventListener("click", () => renderStory(activeStory));

    // Escena 9 (Triángulo interactivo)
    document.querySelectorAll(".tri-switch-row").forEach(row => {
      const handler = () => toggleTriangleOption(row.dataset.tri);
      row.addEventListener("click", handler);
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handler();
        }
      });
    });

    // Escena 10
    document.getElementById("btn-light-pillars")?.addEventListener("click", () => {
      litPillarsCount = litPillarsCount >= 4 ? 0 : litPillarsCount + 1;
      updatePillarsUI();
    });
    document.querySelectorAll(".pillar-card").forEach((card, i) => {
      card.addEventListener("click", () => {
        litPillarsCount = i + 1;
        updatePillarsUI();
      });
    });

    // Teclado para presentador en PC
    document.addEventListener("keydown", (e) => {
      if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;

      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        goToSlide(currentIdx + 1);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        goToSlide(currentIdx - 1);
      } else if (e.key === "g" || e.key === "G") {
        e.preventDefault();
        toggleOverview();
      } else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === "Escape") {
        toggleOverview(false);
      }
    });
  }

  mountIllustrations();
  buildNavUI();
  bindEvents();
  setChairsMode("chaos");
  renderJourneyStop(0);
  renderLeak(0);
  renderGuardMode("dano");
  renderStory("mcd");
  renderTriangleUI();
  updatePillarsUI();
  goToSlide(0);
})();
