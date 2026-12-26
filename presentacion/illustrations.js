/* ==========================================================================
   ILUSTRACIONES SVG ANIMADAS PERSONALIZADAS ("DIBUJITOS" CLAROS Y LIMPIOS)
   Zúñiga Deco Cancún · Presentación Interactiva
   NOTA TÉCNICA: Toda posición translate(x,y) va en <g> externo y toda
   animación CSS (anim-float, proto-node) va en <g> interno para que nunca
   se sobrescriban entre sí.
   ========================================================================== */

window.ZUNIGA_ILLUSTRATIONS = (function () {
  "use strict";

  // Escena 1: Ecosistema visual Zúñiga (4 tarjetas bien separadas en las esquinas)
  function renderHeroEcosystem() {
    return `
      <svg viewBox="0 0 560 440" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ciclo visual de control de inventario Zúñiga">
        <defs>
          <radialGradient id="heroGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#00A9E0" stop-opacity="0.24"/>
            <stop offset="100%" stop-color="#00A9E0" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="trackGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#00A9E0" stop-opacity="0.75"/>
            <stop offset="100%" stop-color="#10B981" stop-opacity="0.75"/>
          </linearGradient>
        </defs>

        <circle cx="280" cy="220" r="185" fill="url(#heroGlow)"/>
        <circle cx="280" cy="220" r="144" stroke="url(#trackGrad)" stroke-width="2" stroke-dasharray="6 8" opacity="0.65"/>
        <circle cx="280" cy="220" r="88" stroke="rgba(255,255,255,0.08)" stroke-width="1.5"/>

        <!-- Líneas conectoras sutiles desde el centro hacia las 4 tarjetas -->
        <line x1="230" y1="184" x2="170" y2="128" stroke="rgba(0,169,224,0.35)" stroke-width="1.5" stroke-dasharray="4 4"/>
        <line x1="330" y1="184" x2="390" y2="128" stroke="rgba(245,158,11,0.35)" stroke-width="1.5" stroke-dasharray="4 4"/>
        <line x1="230" y1="256" x2="170" y2="312" stroke="rgba(16,185,129,0.35)" stroke-width="1.5" stroke-dasharray="4 4"/>
        <line x1="330" y1="256" x2="390" y2="312" stroke="rgba(0,169,224,0.35)" stroke-width="1.5" stroke-dasharray="4 4"/>

        <!-- Núcleo central: Control Total -->
        <g transform="translate(280, 214)">
          <g class="anim-pulse-ring">
            <circle cx="0" cy="0" r="64" fill="rgba(0,169,224,0.12)" stroke="rgba(0,169,224,0.45)" stroke-width="1.5"/>
          </g>
          <circle cx="0" cy="0" r="50" fill="#0E1729" stroke="#00A9E0" stroke-width="2"/>
          <g transform="translate(-22, -22)" stroke="#00A9E0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="2" width="15" height="15" rx="3" fill="rgba(0,169,224,0.18)"/>
            <rect x="27" y="2" width="15" height="15" rx="3" fill="rgba(0,169,224,0.18)"/>
            <rect x="2" y="27" width="15" height="15" rx="3" fill="rgba(0,169,224,0.18)"/>
            <rect x="7.5" y="7.5" width="4" height="4" fill="#00A9E0" stroke="none"/>
            <rect x="32.5" y="7.5" width="4" height="4" fill="#00A9E0" stroke="none"/>
            <rect x="7.5" y="32.5" width="4" height="4" fill="#00A9E0" stroke="none"/>
            <path d="M27 27h6v6h-6zM36 27h6M27 39h15"/>
          </g>
          <!-- Etiqueta nítida debajo del círculo para lectura perfecta -->
          <rect x="-64" y="42" width="128" height="24" rx="12" fill="#0A1324" stroke="#00A9E0" stroke-width="1.4"/>
          <text x="0" y="58" text-anchor="middle" fill="#E0F2FE" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace" letter-spacing="1.2">CONTROL TOTAL</text>
        </g>

        <!-- Nodo 1: Bodegas (Arriba Izquierda) -->
        <g transform="translate(28, 36)">
          <g class="anim-float">
            <rect width="156" height="76" rx="18" fill="#111B2E" stroke="rgba(0,169,224,0.5)" stroke-width="1.6"/>
            <g transform="translate(16, 17)" stroke="#00A9E0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2 16L20 4l18 12v22H2V16z" fill="rgba(0,169,224,0.14)"/>
              <rect x="11" y="22" width="18" height="16" rx="2"/>
              <path d="M11 29h18"/>
            </g>
            <text x="68" y="35" fill="#F4F7FB" font-size="14" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Bodegas</text>
            <text x="68" y="53" fill="#9FB0C7" font-size="11" font-family="Plus Jakarta Sans, sans-serif">Stock real</text>
          </g>
        </g>

        <!-- Nodo 2: Mobiliario (Arriba Derecha) -->
        <g transform="translate(376, 36)">
          <g class="anim-float-delay">
            <rect width="156" height="76" rx="18" fill="#111B2E" stroke="rgba(245,158,11,0.5)" stroke-width="1.6"/>
            <g transform="translate(18, 17)" stroke="#F59E0B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M8 4h16v16H8z" fill="rgba(245,158,11,0.15)"/>
              <path d="M6 20h20v5H6z"/>
              <path d="M9 25v13M23 25v13M9 31h14"/>
            </g>
            <text x="62" y="35" fill="#F4F7FB" font-size="14" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Mobiliario</text>
            <text x="62" y="53" fill="#9FB0C7" font-size="11" font-family="Plus Jakarta Sans, sans-serif">Foto + QR</text>
          </g>
        </g>

        <!-- Nodo 3: Traslados (Abajo Izquierda) -->
        <g transform="translate(28, 326)">
          <g class="anim-float-delay">
            <rect width="156" height="76" rx="18" fill="#111B2E" stroke="rgba(16,185,129,0.5)" stroke-width="1.6"/>
            <g transform="translate(14, 21)" stroke="#10B981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="6" width="24" height="18" rx="3" fill="rgba(16,185,129,0.14)"/>
              <path d="M26 11h9l5 6v7H26V11z"/>
              <circle cx="10" cy="27" r="4" fill="#0E1729"/>
              <circle cx="33" cy="27" r="4" fill="#0E1729"/>
            </g>
            <text x="68" y="35" fill="#F4F7FB" font-size="14" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Traslados</text>
            <text x="68" y="53" fill="#9FB0C7" font-size="11" font-family="Plus Jakarta Sans, sans-serif">En ruta</text>
          </g>
        </g>

        <!-- Nodo 4: Eventos (Abajo Derecha) -->
        <g transform="translate(376, 326)">
          <g class="anim-float">
            <rect width="156" height="76" rx="18" fill="#111B2E" stroke="rgba(0,169,224,0.5)" stroke-width="1.6"/>
            <g transform="translate(18, 17)" stroke="#00A9E0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="5" y="4" width="24" height="34" rx="3" fill="rgba(0,169,224,0.14)"/>
              <path d="M11 11h3M20 11h3M11 18h3M20 18h3M11 25h3M20 25h3"/>
              <path d="M14 38v-6h6v6"/>
            </g>
            <text x="64" y="35" fill="#F4F7FB" font-size="14" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Eventos</text>
            <text x="64" y="53" fill="#9FB0C7" font-size="11" font-family="Plus Jakarta Sans, sans-serif">Por ODS</text>
          </g>
        </g>
      </svg>
    `;
  }

  // Escena 2: El Juego de las 10 Sillas (Interactivo Caos vs Control)
  function renderTenChairsSVG() {
    const chairShape = (fill, stroke) => `
      <rect x="-15" y="-22" width="30" height="20" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
      <rect x="-18" y="-3" width="36" height="8" rx="3" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
      <line x1="-12" y1="5" x2="-12" y2="22" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="12" y1="5" x2="12" y2="22" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="-11" y1="14" x2="11" y2="14" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round"/>
    `;

    const chairs = [];
    for (let i = 0; i < 10; i++) {
      chairs.push(`<g id="chair-unit-${i}" class="chair-unit">${chairShape("rgba(148,163,184,0.2)", "#94A3B8")}</g>`);
    }

    return `
      <svg id="ten-chairs-svg" viewBox="0 0 640 360" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g id="chairs-order-zones" style="opacity:0; transition: opacity 0.55s cubic-bezier(0.22,1,0.36,1);">
          <rect x="16" y="18" width="376" height="150" rx="20" fill="rgba(0,169,224,0.08)" stroke="rgba(0,169,224,0.4)" stroke-width="1.5"/>
          <text x="32" y="42" fill="#38BDF8" font-size="12" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">BODEGA BASE · 5 LIBRES PARA RENTAR</text>

          <rect x="408" y="18" width="216" height="150" rx="20" fill="rgba(245,158,11,0.08)" stroke="rgba(245,158,11,0.42)" stroke-width="1.5"/>
          <text x="424" y="42" fill="#FBBF24" font-size="12" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">ALISTAMIENTO · 2</text>

          <rect x="16" y="186" width="376" height="154" rx="20" fill="rgba(16,185,129,0.08)" stroke="rgba(16,185,129,0.42)" stroke-width="1.5"/>
          <text x="32" y="210" fill="#34D399" font-size="12" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">EN EVENTO / HOTEL · 2 (CON ODS)</text>

          <rect x="408" y="186" width="216" height="154" rx="20" fill="rgba(239,68,68,0.08)" stroke="rgba(239,68,68,0.42)" stroke-width="1.5"/>
          <text x="424" y="210" fill="#F87171" font-size="12" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">EN REVISIÓN · 1</text>
        </g>

        <g id="chairs-chaos-bg" style="opacity:1; transition: opacity 0.55s cubic-bezier(0.22,1,0.36,1);">
          <rect x="16" y="18" width="608" height="322" rx="22" fill="rgba(239,68,68,0.04)" stroke="rgba(239,68,68,0.28)" stroke-width="1.5" stroke-dasharray="8 8"/>
          <text x="320" y="46" text-anchor="middle" fill="#FCA5A5" font-size="12.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">SIN REGISTRO · TODAS MEZCLADAS Y SIN SABER DÓNDE ESTÁN</text>
          <text x="195" y="122" fill="rgba(239,68,68,0.45)" font-size="34" font-weight="800" font-family="Space Grotesk, sans-serif">?</text>
          <text x="462" y="106" fill="rgba(239,68,68,0.45)" font-size="40" font-weight="800" font-family="Space Grotesk, sans-serif">?</text>
          <text x="330" y="266" fill="rgba(239,68,68,0.45)" font-size="36" font-weight="800" font-family="Space Grotesk, sans-serif">?</text>
          <text x="546" y="294" fill="rgba(239,68,68,0.45)" font-size="30" font-weight="800" font-family="Space Grotesk, sans-serif">?</text>
        </g>

        ${chairs.join("")}
      </svg>
    `;
  }

  // Escena 3: Acta de Nacimiento
  function renderIdentityBadSVG() {
    return `
      <svg viewBox="0 0 380 215" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(22, 34)">
          <rect x="0" y="22" width="84" height="10" rx="3" fill="#475569" stroke="#94A3B8" stroke-width="1.5"/>
          <line x1="12" y1="32" x2="12" y2="80" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
          <line x1="72" y1="32" x2="72" y2="80" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
          <text x="42" y="104" text-anchor="middle" fill="#94A3B8" font-size="11" font-family="Plus Jakarta Sans, sans-serif">"mesa blanca"</text>
        </g>
        <g transform="translate(148, 22)">
          <ellipse cx="42" cy="30" rx="40" ry="12" fill="#475569" stroke="#94A3B8" stroke-width="1.5"/>
          <line x1="42" y1="42" x2="42" y2="88" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>
          <line x1="22" y1="90" x2="62" y2="90" stroke="#94A3B8" stroke-width="3.5" stroke-linecap="round"/>
          <text x="42" y="116" text-anchor="middle" fill="#94A3B8" font-size="11" font-family="Plus Jakarta Sans, sans-serif">"mesa blanca"</text>
        </g>
        <g transform="translate(274, 34)">
          <rect x="6" y="16" width="72" height="10" rx="3" fill="#475569" stroke="#94A3B8" stroke-width="1.5"/>
          <line x1="18" y1="26" x2="10" y2="80" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
          <line x1="66" y1="26" x2="74" y2="80" stroke="#94A3B8" stroke-width="3" stroke-linecap="round"/>
          <text x="42" y="104" text-anchor="middle" fill="#94A3B8" font-size="11" font-family="Plus Jakarta Sans, sans-serif">"mesa blanca"</text>
        </g>

        <rect x="28" y="156" width="324" height="44" rx="14" fill="rgba(239,68,68,0.12)" stroke="rgba(239,68,68,0.4)" stroke-width="1.2"/>
        <text x="190" y="175" text-anchor="middle" fill="#FCA5A5" font-size="12" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">3 muebles distintos · mismo nombre</text>
        <text x="190" y="191" text-anchor="middle" fill="#CBD5E1" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif">Al cargar el camión, cualquiera se lleva la equivocada</text>
      </svg>
    `;
  }

  function renderIdentityGoodSVG() {
    return `
      <svg id="qr-demo-svg" viewBox="0 0 420 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="18" width="164" height="164" rx="18" fill="#0B1220" stroke="rgba(0,169,224,0.4)" stroke-width="1.5"/>
        <rect x="28" y="28" width="66" height="22" rx="99" fill="rgba(0,169,224,0.18)" stroke="rgba(0,169,224,0.5)"/>
        <text x="61" y="43" text-anchor="middle" fill="#38BDF8" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">B3000002</text>
        <g transform="translate(52, 66)">
          <rect x="4" y="8" width="84" height="12" rx="4" fill="#E2E8F0" stroke="#00A9E0" stroke-width="2"/>
          <path d="M18 20L12 88M74 20L80 88" stroke="#CBD5E1" stroke-width="4" stroke-linecap="round"/>
          <path d="M16 58h60" stroke="#00A9E0" stroke-width="2.5" stroke-linecap="round"/>
          <rect x="24" y="86" width="44" height="4" rx="2" fill="rgba(0,169,224,0.35)"/>
        </g>

        <g transform="translate(202, 18)">
          <rect width="202" height="164" rx="18" fill="#F8FAFC" stroke="#00A9E0" stroke-width="2"/>
          <text x="16" y="27" fill="#0F172A" font-size="11" font-weight="800" font-family="JetBrains Mono, monospace">C.OP: B3000002</text>
          <text x="16" y="43" fill="#475569" font-size="10" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">MESA COCTELERA VINTAGE</text>

          <g transform="translate(16, 56)">
            <rect width="88" height="88" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
            <g fill="#0F172A">
              <rect x="8" y="8" width="22" height="22" rx="3"/>
              <rect x="13" y="13" width="12" height="12" fill="#FFFFFF"/>
              <rect x="16" y="16" width="6" height="6"/>

              <rect x="58" y="8" width="22" height="22" rx="3"/>
              <rect x="63" y="13" width="12" height="12" fill="#FFFFFF"/>
              <rect x="66" y="16" width="6" height="6"/>

              <rect x="8" y="58" width="22" height="22" rx="3"/>
              <rect x="13" y="63" width="12" height="12" fill="#FFFFFF"/>
              <rect x="16" y="66" width="6" height="6"/>

              <rect x="36" y="10" width="6" height="6"/>
              <rect x="46" y="16" width="6" height="12"/>
              <rect x="36" y="28" width="12" height="6"/>
              <rect x="12" y="38" width="14" height="6"/>
              <rect x="32" y="40" width="10" height="10"/>
              <rect x="48" y="38" width="16" height="6"/>
              <rect x="70" y="38" width="8" height="14"/>
              <rect x="38" y="58" width="10" height="10"/>
              <rect x="54" y="54" width="12" height="8"/>
              <rect x="52" y="68" width="26" height="8"/>
              <rect x="36" y="72" width="10" height="8"/>
            </g>
            <!-- Rayo láser de escaneo con ID para reinicio confiable -->
            <rect id="qr-laser-bar" class="qr-laser-line" x="4" y="2" width="80" height="4" rx="2" fill="#00A9E0"/>
          </g>

          <g transform="translate(114, 62)">
            <rect width="74" height="22" rx="6" fill="#0F172A"/>
            <text x="37" y="15" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">ODS 4820</text>
            <text x="0" y="42" fill="#0F172A" font-size="10" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">BONFIL</text>
            <text x="0" y="56" fill="#475569" font-size="9.5" font-family="Plus Jakarta Sans, sans-serif">Enfrente · P1</text>
            <rect x="0" y="66" width="74" height="18" rx="9" fill="#DCFCE7"/>
            <text x="37" y="78" text-anchor="middle" fill="#15803D" font-size="9.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">VERIFICADO</text>
          </g>
        </g>
      </svg>
    `;
  }

  // Escena 4: La Historia del Viaje
  function renderJourneyMapSVG() {
    return `
      <svg id="journey-map-svg" viewBox="0 0 960 215" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="52" y="142" width="856" height="22" rx="11" fill="#131E33" stroke="rgba(255,255,255,0.1)" stroke-width="1.5"/>
        <line x1="76" y1="153" x2="884" y2="153" stroke="rgba(0,169,224,0.45)" stroke-width="2" stroke-dasharray="14 12"/>

        <g id="journey-gap-alert" style="opacity:0; transition: opacity 0.35s ease;">
          <rect x="52" y="142" width="856" height="22" rx="11" fill="rgba(239,68,68,0.18)" stroke="#EF4444" stroke-width="2"/>
        </g>

        <g transform="translate(64, 34)">
          <rect x="0" y="0" width="72" height="72" rx="18" fill="#101B2E" stroke="rgba(0,169,224,0.5)" stroke-width="1.5"/>
          <path d="M16 32L36 18l20 14v22H16V32z" fill="rgba(0,169,224,0.16)" stroke="#00A9E0" stroke-width="2" stroke-linejoin="round"/>
          <rect x="27" y="38" width="18" height="16" rx="2" stroke="#00A9E0" stroke-width="2"/>
          <circle cx="36" cy="119" r="9" fill="#00A9E0"/>
        </g>

        <g transform="translate(254, 34)">
          <rect x="0" y="0" width="72" height="72" rx="18" fill="#101B2E" stroke="rgba(245,158,11,0.5)" stroke-width="1.5"/>
          <rect x="18" y="16" width="36" height="40" rx="6" fill="rgba(245,158,11,0.16)" stroke="#F59E0B" stroke-width="2"/>
          <path d="M26 28h20M26 37h20M26 46h12" stroke="#F59E0B" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="36" cy="119" r="9" fill="#F59E0B"/>
        </g>

        <g transform="translate(444, 34)">
          <rect x="0" y="0" width="72" height="72" rx="18" fill="#101B2E" stroke="rgba(0,169,224,0.5)" stroke-width="1.5"/>
          <path d="M16 44h40M22 26l14-8 14 8M36 18v26" stroke="#38BDF8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="36" cy="119" r="9" fill="#38BDF8"/>
        </g>

        <g transform="translate(634, 34)">
          <rect x="0" y="0" width="72" height="72" rx="18" fill="#101B2E" stroke="rgba(16,185,129,0.5)" stroke-width="1.5"/>
          <rect x="20" y="14" width="32" height="44" rx="4" fill="rgba(16,185,129,0.16)" stroke="#10B981" stroke-width="2"/>
          <path d="M27 24h4M41 24h4M27 33h4M41 33h4M27 42h4M41 42h4" stroke="#10B981" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="36" cy="119" r="9" fill="#10B981"/>
        </g>

        <g transform="translate(824, 34)">
          <rect x="0" y="0" width="72" height="72" rx="18" fill="#101B2E" stroke="rgba(16,185,129,0.55)" stroke-width="1.5"/>
          <circle cx="36" cy="36" r="20" fill="rgba(16,185,129,0.16)" stroke="#10B981" stroke-width="2"/>
          <path d="M27 36l6 6 12-13" stroke="#10B981" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="36" cy="119" r="9" fill="#10B981"/>
        </g>

        <g id="journey-truck-group" transform="translate(66, 114)">
          <rect x="0" y="4" width="46" height="28" rx="6" fill="#00A9E0"/>
          <text x="23" y="22" text-anchor="middle" fill="#04101C" font-size="10" font-weight="800" font-family="Space Grotesk, sans-serif">ZDE</text>
          <path d="M46 11h14l8 9v12H46V11z" fill="#E2E8F0"/>
          <path d="M51 15h7l5 5h-12v-5z" fill="#0F172A"/>
          <circle cx="13" cy="34" r="6.5" fill="#0B1120" stroke="#94A3B8" stroke-width="2.5"/>
          <circle cx="57" cy="34" r="6.5" fill="#0B1120" stroke="#94A3B8" stroke-width="2.5"/>
        </g>
      </svg>
    `;
  }

  // Escena 5: Las 3 Fugas de Dinero (Íconos flotantes perfectamente encuadrados)
  function renderLeakSceneSVG(idx) {
    if (idx === 0) {
      return `
        <svg viewBox="0 0 460 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="18" y="20" width="194" height="236" rx="20" fill="#0B1220" stroke="rgba(239,68,68,0.4)" stroke-width="1.5"/>
          <text x="115" y="48" text-anchor="middle" fill="#FCA5A5" font-size="11.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">COMPRA INNECESARIA</text>
          <!-- Billete perfectamente centrado dentro del cuadro izquierdo -->
          <g transform="translate(56, 78)">
            <g class="anim-float">
              <rect width="118" height="64" rx="12" fill="rgba(239,68,68,0.16)" stroke="#EF4444" stroke-width="2"/>
              <circle cx="59" cy="32" r="17" stroke="#FCA5A5" stroke-width="2"/>
              <text x="59" y="38" text-anchor="middle" fill="#FCA5A5" font-size="18" font-weight="800" font-family="JetBrains Mono, monospace">$</text>
            </g>
          </g>
          <text x="115" y="188" text-anchor="middle" fill="#F4F7FB" font-size="13.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">"No hay, compra más"</text>
          <text x="115" y="210" text-anchor="middle" fill="#9FB0C7" font-size="11.5" font-family="Plus Jakarta Sans, sans-serif">Se gasta presupuesto nuevo</text>

          <path d="M222 138h18" stroke="#64748B" stroke-width="2" stroke-dasharray="4 4"/>

          <rect x="248" y="20" width="194" height="236" rx="20" fill="#0B1220" stroke="rgba(245,158,11,0.4)" stroke-width="1.5"/>
          <text x="345" y="48" text-anchor="middle" fill="#FCD34D" font-size="11.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">MIENTRAS EN OTRA BODEGA</text>
          <g transform="translate(274, 86)">
            <g class="anim-float-delay">
              <rect x="0" y="0" width="60" height="48" rx="10" fill="rgba(245,158,11,0.14)" stroke="#F59E0B" stroke-width="1.6"/>
              <text x="30" y="29" text-anchor="middle" fill="#FCD34D" font-size="13" font-weight="700" font-family="JetBrains Mono, monospace">x4</text>
              <rect x="82" y="0" width="60" height="48" rx="10" fill="rgba(245,158,11,0.14)" stroke="#F59E0B" stroke-width="1.6"/>
              <text x="112" y="29" text-anchor="middle" fill="#FCD34D" font-size="13" font-weight="700" font-family="JetBrains Mono, monospace">x6</text>
            </g>
          </g>
          <text x="345" y="188" text-anchor="middle" fill="#F4F7FB" font-size="13.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Ya existían en CEDIS</text>
          <text x="345" y="210" text-anchor="middle" fill="#9FB0C7" font-size="11.5" font-family="Plus Jakarta Sans, sans-serif">Nadie sabía que estaban ahí</text>
        </svg>
      `;
    }
    if (idx === 1) {
      return `
        <svg viewBox="0 0 460 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="20" width="420" height="236" rx="22" fill="#0B1220" stroke="rgba(245,158,11,0.4)" stroke-width="1.5"/>
          <g transform="translate(46, 52)" stroke="rgba(148,163,184,0.4)" stroke-width="3" stroke-linecap="round">
            <rect x="0" y="0" width="184" height="148" rx="12" fill="rgba(255,255,255,0.02)"/>
            <path d="M46 0v98M92 50v98M138 0v82M46 98h46"/>
            <path d="M18 128 C 20 20, 74 140, 114 36 C 145 110, 165 40, 162 126" stroke="#EF4444" stroke-width="2.5" stroke-dasharray="6 5"/>
          </g>
          <!-- Reloj bien encuadrado a la derecha -->
          <g transform="translate(274, 56)">
            <g class="anim-float">
              <circle cx="64" cy="64" r="52" fill="rgba(239,68,68,0.12)" stroke="#EF4444" stroke-width="2.5"/>
              <line x1="64" y1="64" x2="64" y2="30" stroke="#FCA5A5" stroke-width="3.5" stroke-linecap="round"/>
              <line x1="64" y1="64" x2="90" y2="76" stroke="#EF4444" stroke-width="3.5" stroke-linecap="round"/>
              <circle cx="64" cy="64" r="5" fill="#F4F7FB"/>
            </g>
          </g>
          <text x="338" y="204" text-anchor="middle" fill="#FCA5A5" font-size="14" font-weight="700" font-family="JetBrains Mono, monospace">45+ min buscando</text>
          <text x="138" y="226" text-anchor="middle" fill="#9FB0C7" font-size="11.5" font-family="Plus Jakarta Sans, sans-serif">3 personas recorriendo bodega sin mapa</text>
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 460 280" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="20" width="420" height="236" rx="22" fill="#0B1220" stroke="rgba(239,68,68,0.4)" stroke-width="1.5"/>
        <g transform="translate(46, 72)">
          <rect width="128" height="106" rx="16" fill="rgba(0,169,224,0.12)" stroke="#00A9E0" stroke-width="1.5"/>
          <text x="64" y="46" text-anchor="middle" fill="#38BDF8" font-size="34" font-weight="800" font-family="JetBrains Mono, monospace">10</text>
          <text x="64" y="72" text-anchor="middle" fill="#F4F7FB" font-size="12" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Salieron al evento</text>
          <text x="64" y="90" text-anchor="middle" fill="#9FB0C7" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif">Sin hoja de retorno</text>
        </g>
        <path d="M188 125h82" stroke="#EF4444" stroke-width="2.5" stroke-dasharray="6 6"/>
        <!-- Etiqueta -2? bien centrada arriba de la línea roja -->
        <g transform="translate(203, 62)">
          <g class="anim-float">
            <rect width="54" height="42" rx="11" fill="rgba(239,68,68,0.22)" stroke="#EF4444" stroke-width="1.8"/>
            <text x="27" y="27" text-anchor="middle" fill="#FCA5A5" font-size="16" font-weight="800" font-family="JetBrains Mono, monospace">-2?</text>
          </g>
        </g>
        <g transform="translate(284, 72)">
          <rect width="128" height="106" rx="16" fill="rgba(239,68,68,0.12)" stroke="#EF4444" stroke-width="1.5"/>
          <text x="64" y="46" text-anchor="middle" fill="#F87171" font-size="34" font-weight="800" font-family="JetBrains Mono, monospace">8</text>
          <text x="64" y="72" text-anchor="middle" fill="#F4F7FB" font-size="12" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Regresaron</text>
          <text x="64" y="90" text-anchor="middle" fill="#FCA5A5" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif">Nadie levantó aviso</text>
        </g>
        <text x="230" y="224" text-anchor="middle" fill="#9FB0C7" font-size="12" font-family="Plus Jakarta Sans, sans-serif">Dos meses después se descubre el faltante y ya es imposible cobrarlo</text>
      </svg>
    `;
  }

  // Escena 6: Semáforo de Daños y Faltantes
  function renderGuardFlowSVG(mode) {
    if (mode === "dano") {
      return `
        <svg viewBox="0 0 540 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="78" width="136" height="114" rx="18" fill="#101B2E" stroke="#F59E0B" stroke-width="2"/>
          <circle cx="88" cy="116" r="20" fill="rgba(245,158,11,0.18)" stroke="#F59E0B" stroke-width="2"/>
          <path d="M88 107v10M88 123v2" stroke="#FBBF24" stroke-width="3" stroke-linecap="round"/>
          <text x="88" y="156" text-anchor="middle" fill="#F4F7FB" font-size="12.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Llega dañada</text>
          <text x="88" y="174" text-anchor="middle" fill="#FCD34D" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif">Se toma foto</text>

          <path d="M158 135h38" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round"/>

          <rect x="198" y="64" width="152" height="142" rx="20" fill="rgba(0,169,224,0.1)" stroke="#00A9E0" stroke-width="2"/>
          <circle cx="274" cy="108" r="22" fill="rgba(0,169,224,0.18)" stroke="#00A9E0" stroke-width="2"/>
          <circle cx="274" cy="103" r="7" stroke="#38BDF8" stroke-width="2"/>
          <path d="M262 121c3-7 21-7 24 0" stroke="#38BDF8" stroke-width="2" stroke-linecap="round"/>
          <text x="274" y="154" text-anchor="middle" fill="#F4F7FB" font-size="13" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Revisa Encargado</text>
          <text x="274" y="174" text-anchor="middle" fill="#9FB0C7" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif">Última palabra</text>
          <text x="274" y="190" text-anchor="middle" fill="#38BDF8" font-size="10" font-family="JetBrains Mono, monospace">CON EVIDENCIA</text>

          <path d="M352 110 C 378 110, 376 74, 400 74" stroke="#10B981" stroke-width="2.5"/>
          <path d="M352 160 C 378 160, 376 196, 400 196" stroke="#EF4444" stroke-width="2.5"/>

          <rect x="402" y="34" width="122" height="82" rx="16" fill="rgba(16,185,129,0.12)" stroke="#10B981" stroke-width="1.8"/>
          <text x="463" y="68" text-anchor="middle" fill="#34D399" font-size="13" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">SE REPARA</text>
          <text x="463" y="88" text-anchor="middle" fill="#CBD5E1" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif">Se salva el activo</text>

          <rect x="402" y="156" width="122" height="82" rx="16" fill="rgba(239,68,68,0.12)" stroke="#EF4444" stroke-width="1.8"/>
          <text x="463" y="190" text-anchor="middle" fill="#F87171" font-size="13" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">BAJA REAL</text>
          <text x="463" y="210" text-anchor="middle" fill="#CBD5E1" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif">Folio + foto + fecha</text>
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 540 280" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="78" width="136" height="114" rx="18" fill="#101B2E" stroke="#EF4444" stroke-width="2"/>
        <text x="88" y="120" text-anchor="middle" fill="#F87171" font-size="22" font-weight="800" font-family="JetBrains Mono, monospace">10 → 8</text>
        <text x="88" y="154" text-anchor="middle" fill="#F4F7FB" font-size="12.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Faltan 2 piezas</text>
        <text x="88" y="172" text-anchor="middle" fill="#FCA5A5" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif">En recepción</text>

        <path d="M158 135h38" stroke="#EF4444" stroke-width="2.5" stroke-linecap="round"/>

        <rect x="198" y="64" width="152" height="142" rx="20" fill="rgba(239,68,68,0.12)" stroke="#EF4444" stroke-width="2"/>
        <g transform="translate(274, 108)">
          <g class="anim-pulse-ring">
            <circle cx="0" cy="0" r="22" fill="rgba(239,68,68,0.22)" stroke="#EF4444" stroke-width="2"/>
          </g>
        </g>
        <text x="274" y="114" text-anchor="middle" fill="#FCA5A5" font-size="16" font-weight="800" font-family="JetBrains Mono, monospace">INC</text>
        <text x="274" y="154" text-anchor="middle" fill="#F4F7FB" font-size="13" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Alerta Activa</text>
        <text x="274" y="174" text-anchor="middle" fill="#FCA5A5" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif">Visible en Kardex</text>
        <text x="274" y="190" text-anchor="middle" fill="#CBD5E1" font-size="10" font-family="Plus Jakarta Sans, sans-serif">El camión no se traba</text>

        <path d="M352 110 C 378 110, 376 74, 400 74" stroke="#10B981" stroke-width="2.5"/>
        <path d="M352 160 C 378 160, 376 196, 400 196" stroke="#F59E0B" stroke-width="2.5"/>

        <rect x="402" y="34" width="122" height="82" rx="16" fill="rgba(16,185,129,0.12)" stroke="#10B981" stroke-width="1.8"/>
        <text x="463" y="68" text-anchor="middle" fill="#34D399" font-size="12.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">APARECIÓ</text>
        <text x="463" y="88" text-anchor="middle" fill="#CBD5E1" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif">Vuelve a inventario</text>

        <rect x="402" y="156" width="122" height="82" rx="16" fill="rgba(245,158,11,0.12)" stroke="#F59E0B" stroke-width="1.8"/>
        <text x="463" y="190" text-anchor="middle" fill="#FBBF24" font-size="12.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">EXTRAVÍO</text>
        <text x="463" y="210" text-anchor="middle" fill="#CBD5E1" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif">Cierre con responsable</text>
      </svg>
    `;
  }

  // Escena 7: LOS CIMIENTOS (+150 EVENTOS EN TEMPORADA ALTA)
  function renderFoundationsSVG() {
    return `
      <svg id="foundations-svg" viewBox="0 0 880 310" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="20" y1="214" x2="860" y2="214" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>
        <rect x="20" y="215" width="840" height="88" rx="14" fill="rgba(255,255,255,0.02)"/>
        <text x="440" y="234" text-anchor="middle" fill="#6C7F99" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace" letter-spacing="1.5">NIVEL DEL SUELO · LO QUE NO SE VE PERO SOSTIENE TODO</text>

        <!-- LADO IZQUIERDO: SIN CIMIENTOS -->
        <g>
          <g class="load-block">
            <rect x="108" y="10" width="224" height="34" rx="10" fill="rgba(239,68,68,0.22)" stroke="#EF4444" stroke-width="1.8"/>
            <text x="220" y="31" text-anchor="middle" fill="#FCA5A5" font-size="11.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">TEMPORADA ALTA · +150 EVENTOS</text>
          </g>

          <g class="building-group weak-building">
            <rect x="138" y="62" width="164" height="150" rx="10" fill="#172033" stroke="#64748B" stroke-width="2"/>
            <line x1="138" y1="112" x2="302" y2="112" stroke="#475569" stroke-width="1.5"/>
            <line x1="138" y1="162" x2="302" y2="162" stroke="#475569" stroke-width="1.5"/>
            <text x="220" y="92" text-anchor="middle" fill="#CBD5E1" font-size="11.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Traslados rápidos</text>
            <text x="220" y="142" text-anchor="middle" fill="#CBD5E1" font-size="11.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Entregas a hoteles</text>
            <text x="220" y="192" text-anchor="middle" fill="#CBD5E1" font-size="11.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Sistema "al aventón"</text>
            <path class="crack-line" d="M178 64 L194 100 L176 132 L202 170 L186 210" stroke="#EF4444" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
            <path class="crack-line" d="M264 88 L248 126 L266 162 L250 200" stroke="#EF4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          </g>

          <rect x="158" y="244" width="124" height="18" rx="6" fill="rgba(239,68,68,0.18)" stroke="#EF4444" stroke-width="1.5" stroke-dasharray="5 5"/>
          <text x="220" y="282" text-anchor="middle" fill="#FCA5A5" font-size="11.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Sin conteo · Sin fotos · Sin reglas</text>

          <g class="stress-badge">
            <rect x="10" y="108" width="116" height="54" rx="12" fill="#2A0F14" stroke="#EF4444" stroke-width="1.6"/>
            <text x="68" y="130" text-anchor="middle" fill="#FCA5A5" font-size="11" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">COLAPSO</text>
            <text x="68" y="148" text-anchor="middle" fill="#FECACA" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Rehacer todo = 2x</text>
          </g>
        </g>

        <!-- LADO DERECHO: CON CIMIENTOS SÓLIDOS -->
        <g>
          <g class="load-block">
            <rect x="548" y="10" width="224" height="34" rx="10" fill="rgba(16,185,129,0.2)" stroke="#10B981" stroke-width="1.8"/>
            <text x="660" y="31" text-anchor="middle" fill="#6EE7B7" font-size="11.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">TEMPORADA ALTA · +150 EVENTOS</text>
          </g>

          <g class="building-group">
            <rect x="578" y="62" width="164" height="150" rx="10" fill="#0F1F33" stroke="#00A9E0" stroke-width="2.2"/>
            <line x1="578" y1="112" x2="742" y2="112" stroke="rgba(0,169,224,0.4)" stroke-width="1.5"/>
            <line x1="578" y1="162" x2="742" y2="162" stroke="rgba(0,169,224,0.4)" stroke-width="1.5"/>
            <text x="660" y="92" text-anchor="middle" fill="#F4F7FB" font-size="11.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Traslados exactos</text>
            <text x="660" y="142" text-anchor="middle" fill="#F4F7FB" font-size="11.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Eventos sin faltantes</text>
            <text x="660" y="192" text-anchor="middle" fill="#38BDF8" font-size="11.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Kardex 100% confiable</text>
          </g>

          <rect x="546" y="240" width="228" height="24" rx="7" fill="rgba(0,169,224,0.22)" stroke="#00A9E0" stroke-width="2"/>
          <rect x="566" y="264" width="22" height="32" rx="4" fill="#00A9E0" opacity="0.85"/>
          <rect x="649" y="264" width="22" height="32" rx="4" fill="#00A9E0" opacity="0.85"/>
          <rect x="732" y="264" width="22" height="32" rx="4" fill="#00A9E0" opacity="0.85"/>
          <text x="660" y="256" text-anchor="middle" fill="#E0F2FE" font-size="10.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">CONTEO · MEDIDAS · FOTOS · QR · REGLAS</text>

          <g class="stress-badge">
            <rect x="752" y="108" width="118" height="54" rx="12" fill="#06281E" stroke="#10B981" stroke-width="1.6"/>
            <text x="811" y="130" text-anchor="middle" fill="#6EE7B7" font-size="11" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">FIRME Y ÁGIL</text>
            <text x="811" y="148" text-anchor="middle" fill="#A7F3D0" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Crece sin romperse</text>
          </g>
        </g>
      </svg>
    `;
  }

  // Escena 8A: McDonald's 1948 (Tiza más pausada y puntos bien ubicados)
  function renderMcDonaldsCourtSVG() {
    return `
      <svg id="mcd-court-svg" viewBox="0 0 460 236" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="12" width="432" height="212" rx="20" fill="#0A221E" stroke="rgba(16,185,129,0.4)" stroke-width="2"/>
        <rect x="34" y="28" width="392" height="178" rx="6" stroke="rgba(255,255,255,0.16)" stroke-width="1.5"/>
        <line x1="230" y1="28" x2="230" y2="206" stroke="rgba(255,255,255,0.18)" stroke-width="1.5" stroke-dasharray="6 5"/>

        <!-- Plano dibujado con TIZA BLANCA (trazo progresivo lento y claro) -->
        <g stroke="#F8FAFC" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
          <path class="chalk-path chalk-d1" d="M58 54 H184 V110 H58 Z"/>
          <path class="chalk-path chalk-d2" d="M200 54 H326 V110 H200 Z"/>
          <path class="chalk-path chalk-d3" d="M342 54 H400 V110 H342 Z"/>
          <path class="chalk-path chalk-d4" d="M58 134 H400 V184 H58 Z"/>
        </g>

        <text x="121" y="86" text-anchor="middle" fill="#E2E8F0" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace">PARRILLA</text>
        <text x="263" y="86" text-anchor="middle" fill="#E2E8F0" font-size="11.5" font-weight="700" font-family="JetBrains Mono, monospace">ARMADO</text>
        <text x="371" y="86" text-anchor="middle" fill="#E2E8F0" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">PAPAS</text>
        <text x="229" y="164" text-anchor="middle" fill="#34D399" font-size="12" font-weight="800" font-family="JetBrains Mono, monospace">MOSTRADOR · CERO PASOS DE MÁS</text>

        <!-- Personal ensayando en sus carriles -->
        <g transform="translate(121, 122)"><g class="anim-float"><circle cx="0" cy="0" r="6.5" fill="#00A9E0"/></g></g>
        <g transform="translate(263, 122)"><g class="anim-float-delay"><circle cx="0" cy="0" r="6.5" fill="#F59E0B"/></g></g>
        <g transform="translate(371, 122)"><g class="anim-float"><circle cx="0" cy="0" r="6.5" fill="#10B981"/></g></g>
      </svg>
    `;
  }

  // Escena 8B: Panasonic (4 tarjetas bien alineadas horizontalmente sin encimarse)
  function renderPanasonicLabSVG() {
    return `
      <svg id="pana-lab-svg" viewBox="0 0 460 236" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="12" width="432" height="212" rx="20" fill="#0D1526" stroke="rgba(0,169,224,0.35)" stroke-width="2"/>
        <text x="230" y="39" text-anchor="middle" fill="#9FB0C7" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace" letter-spacing="1.2">TALLER DE PROTOTIPOS · PROBAR ANTES DE SALIR</text>

        <line x1="72" y1="120" x2="386" y2="120" stroke="rgba(255,255,255,0.16)" stroke-width="2" stroke-dasharray="6 6"/>

        <!-- Prototipo 1 (x=36) -->
        <g transform="translate(36, 70)">
          <g id="proto-1" class="proto-node">
            <rect width="82" height="100" rx="14" fill="#141F35" stroke="rgba(239,68,68,0.55)" stroke-width="1.6"/>
            <circle cx="41" cy="36" r="16" fill="rgba(239,68,68,0.16)" stroke="#EF4444" stroke-width="2"/>
            <path d="M35 30l12 12M47 30l-12 12" stroke="#F87171" stroke-width="2.4" stroke-linecap="round"/>
            <text x="41" y="72" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Prueba 1</text>
            <text x="41" y="88" text-anchor="middle" fill="#FCA5A5" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Falla</text>
          </g>
        </g>

        <!-- Prototipo 2 (x=134) -->
        <g transform="translate(134, 70)">
          <g id="proto-2" class="proto-node">
            <rect width="82" height="100" rx="14" fill="#141F35" stroke="rgba(245,158,11,0.55)" stroke-width="1.6"/>
            <circle cx="41" cy="36" r="16" fill="rgba(245,158,11,0.16)" stroke="#F59E0B" stroke-width="2"/>
            <path d="M33 36h16M41 28v16" stroke="#FBBF24" stroke-width="2.4" stroke-linecap="round"/>
            <text x="41" y="72" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Prueba 2</text>
            <text x="41" y="88" text-anchor="middle" fill="#FCD34D" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Ajuste</text>
          </g>
        </g>

        <!-- Prototipo 3 (x=232) -->
        <g transform="translate(232, 70)">
          <g id="proto-3" class="proto-node">
            <rect width="82" height="100" rx="14" fill="#141F35" stroke="rgba(0,169,224,0.55)" stroke-width="1.6"/>
            <circle cx="41" cy="36" r="16" fill="rgba(0,169,224,0.16)" stroke="#00A9E0" stroke-width="2"/>
            <path d="M33 36h16" stroke="#38BDF8" stroke-width="2.6" stroke-linecap="round"/>
            <text x="41" y="72" text-anchor="middle" fill="#E2E8F0" font-size="11" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Prueba 3</text>
            <text x="41" y="88" text-anchor="middle" fill="#7DD3FC" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Afinado</text>
          </g>
        </g>

        <!-- Prototipo 4: Estándar Panasonic (x=330) -->
        <g transform="translate(330, 62)">
          <g id="proto-4" class="proto-node">
            <rect width="94" height="116" rx="16" fill="rgba(16,185,129,0.16)" stroke="#10B981" stroke-width="2.2"/>
            <circle cx="47" cy="40" r="20" fill="rgba(16,185,129,0.22)" stroke="#10B981" stroke-width="2.2"/>
            <path d="M38 40l6 6 12-13" stroke="#6EE7B7" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="47" y="80" text-anchor="middle" fill="#F4F7FB" font-size="11.5" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">ESTÁNDAR</text>
            <text x="47" y="97" text-anchor="middle" fill="#6EE7B7" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">PANASONIC</text>
          </g>
        </g>

        <text x="230" y="204" text-anchor="middle" fill="#9FB0C7" font-size="11.2" font-family="Plus Jakarta Sans, sans-serif">Rechazó salir con algo a medias hasta dominar cada detalle del proceso</text>
      </svg>
    `;
  }

  // Escena 9: Capacitación y Período de Adaptación del Equipo (De 1 persona -> Todo el equipo)
  function renderTeamAdaptationSVG() {
    return `
      <svg viewBox="0 0 460 156" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="452" height="148" rx="18" fill="#0A1220" stroke="rgba(0,169,224,0.28)" stroke-width="1.4"/>

        <!-- Izquierda: 1 persona (quien diseña el proceso) -->
        <g transform="translate(24, 26)">
          <rect width="112" height="104" rx="14" fill="rgba(0,169,224,0.1)" stroke="rgba(0,169,224,0.45)" stroke-width="1.5"/>
          <circle cx="56" cy="34" r="14" fill="rgba(0,169,224,0.22)" stroke="#38BDF8" stroke-width="2"/>
          <path d="M34 68c4-14 40-14 44 0" stroke="#38BDF8" stroke-width="2.2" stroke-linecap="round"/>
          <text x="56" y="86" text-anchor="middle" fill="#F4F7FB" font-size="10.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Quien diseña</text>
          <text x="56" y="98" text-anchor="middle" fill="#9FB0C7" font-size="9" font-family="Plus Jakarta Sans, sans-serif">No está en todo lugar</text>
        </g>

        <!-- Flecha animada de enseñanza / acompañamiento -->
        <g transform="translate(148, 66)">
          <line x1="0" y1="12" x2="64" y2="12" stroke="#00A9E0" stroke-width="2.5" stroke-dasharray="5 5"/>
          <path d="M56 5l9 7-9 7" stroke="#00A9E0" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="32" y="-2" text-anchor="middle" fill="#7DD3FC" font-size="9.5" font-weight="700" font-family="JetBrains Mono, monospace">ADAPTACIÓN</text>
        </g>

        <!-- Derecha: Equipo operativo en bodegas (3 personas autónomas) -->
        <g transform="translate(226, 22)">
          <rect width="212" height="112" rx="16" fill="rgba(16,185,129,0.09)" stroke="rgba(16,185,129,0.45)" stroke-width="1.5"/>
          <text x="106" y="22" text-anchor="middle" fill="#6EE7B7" font-size="10" font-weight="800" font-family="JetBrains Mono, monospace" letter-spacing="0.8">EQUIPO EN BODEGAS · DÍA A DÍA</text>

          <!-- Persona 1: Bonfil -->
          <g transform="translate(18, 34)">
            <g class="anim-float">
              <circle cx="22" cy="14" r="10" fill="rgba(16,185,129,0.22)" stroke="#34D399" stroke-width="1.8"/>
              <path d="M8 40c3-10 25-10 28 0" stroke="#34D399" stroke-width="2" stroke-linecap="round"/>
              <text x="22" y="58" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Bonfil</text>
            </g>
          </g>
          <!-- Persona 2: CEDIS -->
          <g transform="translate(84, 34)">
            <g class="anim-float-delay">
              <circle cx="22" cy="14" r="10" fill="rgba(0,169,224,0.22)" stroke="#38BDF8" stroke-width="1.8"/>
              <path d="M8 40c3-10 25-10 28 0" stroke="#38BDF8" stroke-width="2" stroke-linecap="round"/>
              <text x="22" y="58" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">CEDIS</text>
            </g>
          </g>
          <!-- Persona 3: Puerto -->
          <g transform="translate(150, 34)">
            <g class="anim-float">
              <circle cx="22" cy="14" r="10" fill="rgba(245,158,11,0.22)" stroke="#FBBF24" stroke-width="1.8"/>
              <path d="M8 40c3-10 25-10 28 0" stroke="#FBBF24" stroke-width="2" stroke-linecap="round"/>
              <text x="22" y="58" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">Puerto</text>
            </g>
          </g>
        </g>
      </svg>
    `;
  }

  // Escena 10: Equipo celebrando y saltando en victoria
  function renderVictoryTeamSVG() {
    return `
      <svg id="victory-team-svg" viewBox="0 0 280 112" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Equipo Zúñiga celebrando en victoria">
        <!-- Confeti geométrico flotando -->
        <g transform="translate(26, 14)"><g class="confetti-a"><rect width="7" height="7" rx="2" fill="#00A9E0"/></g></g>
        <g transform="translate(86, 10)"><g class="confetti-b"><circle cx="4" cy="4" r="4" fill="#10B981"/></g></g>
        <g transform="translate(148, 8)"><g class="confetti-a"><polygon points="5,0 10,9 0,9" fill="#F59E0B"/></g></g>
        <g transform="translate(212, 12)"><g class="confetti-b"><rect width="7" height="7" rx="2" fill="#38BDF8"/></g></g>
        <g transform="translate(254, 22)"><g class="confetti-a"><circle cx="3.5" cy="3.5" r="3.5" fill="#10B981"/></g></g>

        <!-- Suelo luminoso -->
        <ellipse cx="140" cy="100" rx="116" ry="6" fill="rgba(0,169,224,0.18)"/>

        <!-- Persona 1 saltando (Izquierda) -->
        <g transform="translate(46, 36)">
          <g class="jump-person jump-1">
            <circle cx="18" cy="12" r="9" fill="#38BDF8"/>
            <path d="M18 22v22M18 27L4 12M18 27L32 12M18 44L8 60M18 44L28 58" stroke="#38BDF8" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
        </g>

        <!-- Persona 2 saltando (Centro - más alto) -->
        <g transform="translate(122, 26)">
          <g class="jump-person jump-2">
            <circle cx="18" cy="12" r="10" fill="#10B981"/>
            <path d="M18 23v24M18 28L2 10M18 28L34 10M18 47L7 64M18 47L29 64" stroke="#10B981" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
        </g>

        <!-- Persona 3 saltando (Derecha) -->
        <g transform="translate(198, 36)">
          <g class="jump-person jump-3">
            <circle cx="18" cy="12" r="9" fill="#FBBF24"/>
            <path d="M18 22v22M18 27L4 12M18 27L32 12M18 44L8 58M18 44L28 60" stroke="#FBBF24" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
        </g>
      </svg>
    `;
  }

  return {
    renderHeroEcosystem,
    renderTenChairsSVG,
    renderIdentityBadSVG,
    renderIdentityGoodSVG,
    renderJourneyMapSVG,
    renderLeakSceneSVG,
    renderGuardFlowSVG,
    renderFoundationsSVG,
    renderMcDonaldsCourtSVG,
    renderPanasonicLabSVG,
    renderTeamAdaptationSVG,
    renderVictoryTeamSVG
  };
})();
