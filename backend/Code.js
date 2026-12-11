/**
 * ============================================================================
 * SISTEMA DE CONTROL DE ENTRADAS Y SALIDAS (MOVIMIENTOS-EYS-Z)
 * Backend API en Google Apps Script — Alineado con ERP ZUÑIGA
 * ============================================================================
 * Conecta 3 archivos de Google Sheets privados/restringidos:
 * 1. SS_INVENTARIO : 1Av2UJLq7zOi4zlzt7PLYXhOV34qV_SIYUcIPwaF-od4 (Hoja INVENTARIO, encabezados en fila 3, datos en fila 4)
 * 2. SS_CATALOGOS  : 1qFbcn2alEpRsTQWREsElbLSbuPC4LJNdu7KDtdkn2UU (Hojas EMPLEADO, LOCACION, VENDEDOR, VEHICULO, PLANTA, PUESTO)
 * 3. SS_OPERACION  : 1VfgdfLmmIti2XljXAepw7_xcqv1ZQ73g3f071FQaSVk (Base de datos operativa nueva)
 */

const EYS_CONFIG = {
  IDS: {
    SS_INVENTARIO: "1Av2UJLq7zOi4zlzt7PLYXhOV34qV_SIYUcIPwaF-od4",
    SS_CATALOGOS: "1qFbcn2alEpRsTQWREsElbLSbuPC4LJNdu7KDtdkn2UU",
    SS_OPERACION: "1VfgdfLmmIti2XljXAepw7_xcqv1ZQ73g3f071FQaSVk",
    FOLDER_FOTOS_INVENTARIO: "1mIkKbdmpAamt39v9qikuzNVErxR0YNqy",
    FOLDER_EVIDENCIA_ALTAS: "1JOa-JOONx5oY27JMxVVzFs-XGbyMpJXL",
    FOLDER_EVIDENCIA_BAJAS_REPORTES: "1wf7qb5XSb4mg7xxK9BOmIBip-c6VwXix"
  },
  KARDEX_SECURITY: {
    PIN_HASH_DEFAULT: "4b5f67324eb8774e2d2592d08e3760884f943163c216574458dd5c470e024cc7",
    MAX_FAILED_ATTEMPTS: 5,
    LOCKOUT_SECONDS: 900,
    MAX_IMAGE_BYTES: 3 * 1024 * 1024,
    MAX_EVIDENCE_FILES: 6,
    MAX_EVIDENCE_BYTES_PER_FILE: 2 * 1024 * 1024
  },
  ZONAS_VALIDAS: [
    "BONFIL MOBILIARIO",
    "BONFIL MANUALIDADES",
    "BONFIL TELAS",
    "BONFIL ILUMINACIÓN",
    "CEDIS",
    "PUERTO",
    "LOCACIONES"
  ],
  BODEGAS_FISICAS: ["BONFIL", "CEDIS", "PUERTO"],
  HOJAS_OP: {
    ODS: {
      NOMBRE: "ODS",
      COLUMNAS: [
        "id_ods",
        "nombre_evento",
        "id_vendedor",
        "vendedor_nombre",
        "id_locacion",
        "locacion_nombre",
        "fecha_montaje",
        "estado",
        "fecha_creacion",
        "ultima_mod",
        "activo"
      ]
    },
    ZONAS: {
      NOMBRE: "ZONAS_ALISTAMIENTO",
      COLUMNAS: [
        "id_reg",
        "zona",
        "bodega_base",
        "codigo_art",
        "nombre_art",
        "tipo_art",
        "cantidad",
        "id_ods",
        "fecha_montaje",
        "locacion_nombre",
        "nombre_evento",
        "fecha_actualizacion",
        "activo"
      ]
    },
    VIAJES: {
      NOMBRE: "VIAJES",
      COLUMNAS: [
        "id_viaje",
        "tipo_viaje",
        "bodega_origen",
        "destino",
        "id_ods_general",
        "nombre_evento_general",
        "fecha_montaje_general",
        "vehiculo",
        "chofer",
        "estado",
        "fecha_salida",
        "fecha_cierre",
        "observaciones_cierre",
        "activo",
        "encargado_operacion"
      ]
    },
    VIAJES_DETALLE: {
      NOMBRE: "VIAJES_DETALLE",
      COLUMNAS: [
        "id_det",
        "id_viaje",
        "codigo_art",
        "nombre_art",
        "tipo_art",
        "zona_origen",
        "zona_destino",
        "id_ods",
        "nombre_evento",
        "locacion_nombre",
        "fecha_montaje",
        "cant_enviada",
        "cant_recibida",
        "cant_diferencia",
        "novedad",
        "estado_item",
        "activo",
        "id_hoja"
      ]
    },
    HISTORIAL: {
      NOMBRE: "HISTORIAL_MOVIMIENTOS",
      COLUMNAS: [
        "id_mov",
        "fecha_hora",
        "fecha_iso",
        "id_viaje",
        "tipo_movimiento",
        "bodega_origen",
        "zona_origen",
        "bodega_destino",
        "zona_destino",
        "id_ods",
        "nombre_evento",
        "locacion_nombre",
        "vendedor_nombre",
        "fecha_ods",
        "codigo_art",
        "nombre_art",
        "cantidad",
        "vehiculo",
        "chofer",
        "novedad",
        "resumen_texto",
        "activo"
      ]
    },
    ALTAS_BAJAS: {
      NOMBRE: "ALTAS_BAJAS_STOCK",
      COLUMNAS: [
        "id_reporte",
        "fecha_hora",
        "codigo_art",
        "nombre_art",
        "tipo_accion",
        "cantidad",
        "stock_antes",
        "stock_despues",
        "bodega",
        "id_ods",
        "motivo",
        "nota",
        "responsable",
        "email_responsable",
        "url_evidencia",
        "activo"
      ]
    },
    REPORTES_DANO: {
      NOMBRE: "REPORTES_DANO",
      COLUMNAS: [
        "id_dano",
        "fecha_hora",
        "codigo_art",
        "nombre_art",
        "cantidad",
        "bodega",
        "id_ods",
        "descripcion",
        "reportado_por",
        "email_reporta",
        "estado",
        "dictamen_nota",
        "cant_baja",
        "id_reporte_stock",
        "resuelto_por",
        "fecha_resolucion",
        "activo",
        "url_evidencia"
      ]
    },
    HOJAS_SALIDA: {
      NOMBRE: "HOJAS_SALIDA",
      COLUMNAS: [
        "id_hoja",
        "zona_origen",
        "bodega_origen",
        "etiqueta",
        "estado",
        "id_viaje",
        "destino_heredado",
        "zona_destino",
        "vehiculo_heredado",
        "chofer_heredado",
        "fecha_salida",
        "creado_por",
        "email_creador",
        "fecha_creacion",
        "ultima_mod",
        "activo"
      ]
    },
    HOJAS_SALIDA_DETALLE: {
      NOMBRE: "HOJAS_SALIDA_DETALLE",
      COLUMNAS: [
        "id_item_hoja",
        "id_hoja",
        "es_extra",
        "requiere_retorno",
        "codigo_art",
        "nombre_art",
        "tipo_art",
        "id_ods",
        "fecha_montaje",
        "locacion_nombre",
        "nombre_evento",
        "cantidad",
        "observaciones",
        "activo"
      ]
    }
  }
};

/**
 * Función de configuración inicial (ejecutar 1 sola vez en el editor de Apps Script
 * para autorizar permisos de lectura/escritura en las 3 hojas).
 */
function inicializarBaseDeDatosOperativa() {
  const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
  _garantizarHojasOperacion(ssOp);
  const ssInv = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_INVENTARIO);
  const ssCat = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_CATALOGOS);
  const carpetaFotos = DriveApp.getFolderById(EYS_CONFIG.IDS.FOLDER_FOTOS_INVENTARIO);
  return "Conexión exitosa con: " + ssOp.getName() + ", " + ssInv.getName() + ", " + ssCat.getName() + " y carpeta Drive: " + carpetaFotos.getName();
}

/**
 * Ejecutar 1 sola vez en el editor de Apps Script para autorizar permisos de Google Drive
 * requeridos por la subida de fotos del Kardex.
 */
function autorizarPermisosDriveKardex() {
  const carpeta = DriveApp.getFolderById(EYS_CONFIG.IDS.FOLDER_FOTOS_INVENTARIO);
  const ssInv = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_INVENTARIO);
  return "Permisos autorizados correctamente. Carpeta: " + carpeta.getName() + " | Inventario: " + ssInv.getName();
}

/**
 * Endpoint HTTP GET
 */
function doGet(e) {
  try {
    const params = (e && e.parameter) ? e.parameter : {};
    const action = String(params.action || "init").trim();

    if (params.ver_art) {
      return _renderizarFichaEscaneoQR(params.ver_art, params.ods || "");
    }

    if (action === "init") {
      return _jsonResponse(apiObtenerDatosIniciales());
    }

    if (action === "obtenerDatosEtiqueta") {
      return _jsonResponse(apiObtenerDatosEtiqueta(params.ods || "", params.cop || ""));
    }

    if (action === "obtenerKardexArticulo") {
      return _jsonResponse(apiObtenerKardexArticulo(params.codigo || params.kardex || ""));
    }

    if (action === "obtenerCatalogoKardex") {
      return _jsonResponse(apiObtenerCatalogoKardex());
    }

    if (action === "obtenerResumenOperativoKardex") {
      return _jsonResponse(apiObtenerResumenOperativoKardex());
    }

    if (action === "obtenerTableroZonasKardex") {
      return _jsonResponse(apiObtenerTableroZonasKardex());
    }

    if (action === "ping") {
      return _jsonResponse({ exito: true, mensaje: "API Movimientos EyS Z en línea", fecha: _ahoraStr() });
    }

    return _jsonResponse({ exito: false, error: "Acción GET no reconocida: " + action });
  } catch (err) {
    return _jsonResponse({ exito: false, error: err.message, stack: err.stack });
  }
}

/**
 * Endpoint HTTP POST
 */
function doPost(e) {
  try {
    let body = {};
    if (e && e.postData && e.postData.contents) {
      body = JSON.parse(e.postData.contents);
    }
    const action = String(body.action || "").trim();

    switch (action) {
      case "loginUsuario":
        return _jsonResponse(apiLoginUsuario(body.email, body.pin));

      case "solicitarCodigoPin":
        return _jsonResponse(apiSolicitarCodigoPin(body.email));

      case "verificarCodigoPin":
        return _jsonResponse(apiVerificarCodigoPin(body.email, body.codigo));

      case "actualizarPin":
        return _jsonResponse(apiActualizarPin(body.email, body.nuevoPin));

      case "init":
        return _jsonResponse(apiObtenerDatosIniciales());

      case "guardarODS":
        return _jsonResponse(apiGuardarODS(body.payload || body));

      case "cambiarEstadoODS":
        return _jsonResponse(apiCambiarEstadoODS(body.id_ods, body.nuevo_estado));

      case "agregarAZonaManual":
        return _jsonResponse(apiAgregarAZonaManual(body.zona, body.items));

      case "ajustarItemZona":
      case "regresarAlmacenZona":
        return _jsonResponse(apiAjustarItemZona(body.id_reg, body.nueva_cantidad, body.motivo || "REGRESO_A_ALMACEN"));

      case "editarItemZona":
        return _jsonResponse(apiEditarItemZona(body.payload || body));

      case "crearVendedor":
        return _jsonResponse(apiCrearVendedor(body.payload || body));

      case "crearLocacion":
        return _jsonResponse(apiCrearLocacion(body.payload || body));

      case "crearCabeceraViaje":
        return _jsonResponse(apiCrearCabeceraViaje(body.payload || body));

      case "subirItemsAViaje":
        return _jsonResponse(apiSubirItemsAViaje(body.payload || body));

      case "bajarItemDeViaje":
        return _jsonResponse(apiBajarItemDeViaje(body.id_viaje, body.id_det));

      case "darSalidaViaje":
        return _jsonResponse(apiDarSalidaViaje(body.id_viaje, body.usuario_nombre || ""));

      case "crearViaje":
        return _jsonResponse(apiCrearViaje(body.payload || body));

      case "completarViaje":
      case "darEntradaViaje":
      case "tomarItemsDeVehiculo":
        return _jsonResponse(apiCompletarViaje(body.payload || body));

      case "crearReporteViajeLocacion":
        return _jsonResponse(apiCrearReporteViajeLocacion(body.payload || body));

      case "cancelarViaje":
        return _jsonResponse(apiCancelarViaje(body.id_viaje, body.motivo || ""));

      case "obtenerKardexArticulo":
        return _jsonResponse(apiObtenerKardexArticulo(body.codigo || ""));

      case "obtenerCatalogoKardex":
        return _jsonResponse(apiObtenerCatalogoKardex());

      case "obtenerResumenOperativoKardex":
        return _jsonResponse(apiObtenerResumenOperativoKardex());

      case "obtenerTableroZonasKardex":
        return _jsonResponse(apiObtenerTableroZonasKardex());

      case "validarPinKardexFoto":
        return _jsonResponse(apiValidarPinKardexFoto(body.pin || ""));

      case "iniciarModoEditorKardex":
        return _jsonResponse(apiIniciarModoEditorKardex(body.pin || ""));

      case "verificarTokenEditorKardex":
        return _jsonResponse(apiVerificarTokenEditorKardex(body.editorToken || ""));

      case "cerrarModoEditorKardex":
        return _jsonResponse(apiCerrarModoEditorKardex(body.editorToken || ""));

      case "subirFotoKardex":
        return _jsonResponse(apiSubirFotoKardex(body.codigo || "", body.pin || "", body.base64Data || "", body.fileName || "", body.editorToken || ""));

      case "guardarUbicacionKardex":
        return _jsonResponse(apiGuardarUbicacionKardex(body.codigo || "", body.ubicacion || "", body.pin || "", body.editorToken || ""));

      case "registrarAltaBajaStock":
        return _jsonResponse(apiRegistrarAltaBajaStock(body.payload || body));

      case "registrarReporteDano":
        return _jsonResponse(apiRegistrarReporteDano(body.payload || body));

      case "resolverReporteDano":
        return _jsonResponse(apiResolverReporteDano(body.payload || body));

      case "guardarHojaSalida":
        return _jsonResponse(apiGuardarHojaSalida(body.payload || body));

      case "cancelarHojaSalida":
        return _jsonResponse(apiCancelarHojaSalida(body.payload || body));

      case "subirHojaAViaje":
        return _jsonResponse(apiSubirHojaAViaje(body.payload || body));

      case "bajarHojaDeViaje":
        return _jsonResponse(apiBajarHojaDeViaje(body.payload || body));

      case "ajustarItemEnViaje":
        return _jsonResponse(apiAjustarItemEnViaje(body.payload || body));

      default:
        return _jsonResponse({ exito: false, error: "Acción POST no reconocida: " + action });
    }
  } catch (err) {
    return _jsonResponse({ exito: false, error: err.message });
  }
}

function _jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Vista HTML rápida cuando se escanea el QR de una etiqueta con la cámara del celular
 */
function _renderizarFichaEscaneoQR(codigoArt, idOds) {
  const cod = String(codigoArt || "").trim().toUpperCase();
  const ods = String(idOds || "").trim();
  const html = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Etiqueta QR · ${cod}</title>
      <style>
        body { font-family: system-ui, sans-serif; background:#0f172a; color:#f8fafc; display:flex; align-items:center; justify-content:center; min-height:100vh; margin:0; padding:16px; }
        .card { background:#1e293b; border:1px solid #334155; border-radius:18px; padding:24px; max-width:380px; width:100%; text-align:center; box-shadow:0 12px 30px rgba(0,0,0,0.4); }
        .badge { display:inline-block; background:#00a9e0; color:#fff; padding:6px 14px; border-radius:999px; font-weight:700; font-size:14px; margin-bottom:12px; }
        h2 { margin:6px 0; font-size:24px; color:#38bdf8; }
        p { color:#94a3b8; font-size:15px; margin:6px 0; }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="badge">ERP ZUÑIGA · ETIQUETA VERIFICADA</div>
        <h2>C.OP: ${cod}</h2>
        ${ods ? `<p><strong>ODS Vinculada:</strong> #${ods}</p>` : ""}
        <p>Escaneo de control de Entradas y Salidas</p>
      </div>
    </body>
    </html>
  `;
  return HtmlService.createHtmlOutput(html)
    .setTitle("Etiqueta " + cod)
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function _ahoraStr() {
  return Utilities.formatDate(new Date(), "America/Cancun", "yyyy-MM-dd HH:mm");
}

function _hoyIso() {
  return Utilities.formatDate(new Date(), "America/Cancun", "yyyy-MM-dd");
}

function _formatearFechaHora(val) {
  if (!val) return "";
  if (Object.prototype.toString.call(val) === "[object Date]" && !isNaN(val.getTime())) {
    return Utilities.formatDate(val, "America/Cancun", "yyyy-MM-dd HH:mm");
  }
  const s = String(val).trim();
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(s)) {
    return s.replace("T", " ").substring(0, 16);
  }
  return s;
}

function _garantizarHojasOperacion(ssOp) {
  const definiciones = EYS_CONFIG.HOJAS_OP;
  Object.keys(definiciones).forEach(function (key) {
    const def = definiciones[key];
    let sheet = ssOp.getSheetByName(def.NOMBRE);
    if (!sheet) {
      sheet = ssOp.insertSheet(def.NOMBRE);
      sheet.appendRow(def.COLUMNAS);
      sheet.getRange(1, 1, 1, def.COLUMNAS.length)
        .setFontWeight("bold")
        .setBackground("#00a9e0")
        .setFontColor("#ffffff");
      sheet.setFrozenRows(1);
    } else if (sheet.getLastRow() === 0) {
      sheet.appendRow(def.COLUMNAS);
      sheet.getRange(1, 1, 1, def.COLUMNAS.length)
        .setFontWeight("bold")
        .setBackground("#00a9e0")
        .setFontColor("#ffffff");
      sheet.setFrozenRows(1);
    } else if (sheet.getLastColumn() < def.COLUMNAS.length) {
      const colInicio = sheet.getLastColumn() + 1;
      const faltantes = def.COLUMNAS.slice(colInicio - 1);
      if (faltantes.length > 0) {
        sheet.getRange(1, colInicio, 1, faltantes.length)
          .setValues([faltantes])
          .setFontWeight("bold")
          .setBackground("#00a9e0")
          .setFontColor("#ffffff");
      }
    }
  });
}

function _obtenerBodegaBaseDeZona(zona) {
  const z = String(zona || "").trim().toUpperCase();
  if (z.indexOf("BONFIL") === 0) return "BONFIL";
  if (z === "CEDIS") return "CEDIS";
  if (z === "PUERTO") return "PUERTO";
  if (z === "LOCACIONES") return "LOCACIONES";
  return z;
}

function _resolverZonaBonfilPorTipo(tipoArt, zonaPreferida) {
  const zp = String(zonaPreferida || "").trim().toUpperCase();
  if (zp.indexOf("BONFIL ") === 0) return zp;
  const t = String(tipoArt || "").trim().toUpperCase();
  if (t.indexOf("MANU") !== -1 || t.indexOf("DECO") !== -1) return "BONFIL MANUALIDADES";
  if (t.indexOf("TELA") !== -1 || t.indexOf("MANTEL") !== -1 || t.indexOf("LINO") !== -1) return "BONFIL TELAS";
  if (t.indexOf("ILUM") !== -1 || t.indexOf("LUZ") !== -1 || t.indexOf("ELEC") !== -1 || t.indexOf("AUDIO") !== -1) return "BONFIL ILUMINACIÓN";
  return "BONFIL MOBILIARIO";
}

function _normalizarUrlFotoDrive(rawFoto) {
  const s = String(rawFoto || "").trim();
  if (!s) return "";
  if (s.indexOf("http") === 0) {
    const m = s.match(/[-\w]{25,}/);
    if (m && (s.indexOf("drive.google.com") !== -1 || s.indexOf("docs.google.com") !== -1)) {
      return "https:" + "/" + "/drive.google.com/thumbnail?id=" + m[0] + "&sz=w200";
    }
    return s;
  }
  if (/^[-\w]{20,}$/.test(s)) {
    return "https:" + "/" + "/drive.google.com/thumbnail?id=" + s + "&sz=w200";
  }
  return "";
}

/**
 * ============================================================================
 * 0. AUTENTICACIÓN DE USUARIOS CONTRA LA HOJA "EMPLEADO" DEL ERP ZUÑIGA
 * ============================================================================
 */
function _generarHashPIN(pin) {
  if (!pin) return "";
  const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(pin).trim());
  return digest.map(function (byte) {
    const v = (byte < 0) ? byte + 256 : byte;
    return v.toString(16).padStart(2, "0");
  }).join("");
}

function apiLoginUsuario(email, pin) {
  const emailBuscado = String(email || "").trim().toLowerCase();
  const pinIngresado = String(pin || "").trim();

  if (!emailBuscado || !pinIngresado) {
    return { exito: false, message: "Ingresa tu correo y tu PIN de acceso." };
  }

  const hashIngresado = _generarHashPIN(pinIngresado);
  const ssCat = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_CATALOGOS);
  const sheetEmp = ssCat.getSheetByName("EMPLEADO");

  if (sheetEmp && sheetEmp.getLastRow() >= 2) {
    const data = sheetEmp.getDataRange().getValues();
    const headers = data[0].map(function (h) { return String(h || "").trim().toLowerCase(); });

    const idxId = headers.indexOf("id_empleado") !== -1 ? headers.indexOf("id_empleado") : 0;
    const idxNom = headers.indexOf("nombre") !== -1 ? headers.indexOf("nombre") : 1;
    const idxEmail = headers.indexOf("email") !== -1 ? headers.indexOf("email") : 2;
    const idxPin = headers.indexOf("pin") !== -1 ? headers.indexOf("pin") : 3;
    const idxDepto = headers.indexOf("departamento") !== -1 ? headers.indexOf("departamento") : 4;
    const idxRol = headers.indexOf("rol") !== -1 ? headers.indexOf("rol") : 5;
    const idxNivel = headers.indexOf("id_nivel") !== -1 ? headers.indexOf("id_nivel") : 6;
    const idxFoto = headers.indexOf("foto_emple_url") !== -1 ? headers.indexOf("foto_emple_url") : 10;
    const idxBode = headers.indexOf("id_bode") !== -1 ? headers.indexOf("id_bode") : 14;

    for (let i = 1; i < data.length; i++) {
      const fila = data[i];
      const emailHoja = String(fila[idxEmail] || "").trim().toLowerCase();
      if (!emailHoja) continue;

      if (emailHoja === emailBuscado) {
        const pinHoja = String(fila[idxPin] || "").trim();
        if (pinHoja === hashIngresado || pinHoja === pinIngresado) {
          const fotoUrl = _normalizarUrlFotoDrive(fila[idxFoto]) || "https:" + "/" + "/cdn-icons-png.flaticon.com/512/3135/3135715.png";
          return {
            exito: true,
            user: {
              id_empleado: String(fila[idxId] || ""),
              nombre: String(fila[idxNom] || "Usuario ERP").trim(),
              email: emailHoja,
              departamento: String(fila[idxDepto] || "OPERACIÓN").trim(),
              rol: String(fila[idxRol] || "OPERATIVO").trim(),
              id_nivel: Number(fila[idxNivel]) || 1,
              foto: fotoUrl,
              id_bode: String(fila[idxBode] || "").trim()
            }
          };
        }
        return { exito: false, message: "El PIN ingresado es incorrecto." };
      }
    }
  }

  return { exito: false, message: "El correo ingresado no está registrado en la hoja EMPLEADO del ERP." };
}

function apiSolicitarCodigoPin(email) {
  const emailBuscado = String(email || "").trim().toLowerCase();
  if (!emailBuscado) return { exito: false, message: "Ingresa tu correo electrónico." };

  const ssCat = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_CATALOGOS);
  const sheetEmp = ssCat.getSheetByName("EMPLEADO");
  if (!sheetEmp) return { exito: false, message: "No se encontró la hoja EMPLEADO." };

  const data = sheetEmp.getDataRange().getValues();
  const headers = data[0].map(function (h) { return String(h || "").trim().toLowerCase(); });
  const idxEmail = headers.indexOf("email") !== -1 ? headers.indexOf("email") : 2;
  const idxCod = headers.indexOf("codi_temp") !== -1 ? headers.indexOf("codi_temp") : 8;
  const idxExp = headers.indexOf("expira_codi_temp") !== -1 ? headers.indexOf("expira_codi_temp") : 9;

  for (let i = 1; i < data.length; i++) {
    const emailHoja = String(data[i][idxEmail] || "").trim().toLowerCase();
    if (emailHoja === emailBuscado) {
      const codigo = String(Math.floor(100000 + Math.random() * 900000));
      const fechaExpira = new Date();
      fechaExpira.setHours(fechaExpira.getHours() + 1);

      sheetEmp.getRange(i + 1, idxCod + 1).setValue(codigo);
      sheetEmp.getRange(i + 1, idxExp + 1).setValue(fechaExpira);

      MailApp.sendEmail({
        to: emailBuscado,
        subject: "🔐 Código de Verificación - ERP ZUÑIGA",
        htmlBody: `<div style="font-family:sans-serif; padding:20px; border:1px solid #eee; border-radius:10px;">
          <h2>Recuperación de Acceso - ERP ZUÑIGA</h2>
          <p>Tu código de verificación es:</p>
          <h1 style="letter-spacing:5px; color:#00a9e0; background:#f4f4f4; text-align:center; padding:10px;">${codigo}</h1>
          <p>Este código expira en 1 hora.</p>
        </div>`
      });
      return { exito: true };
    }
  }
  return { exito: false, message: "Correo no encontrado en EMPLEADO." };
}

function apiVerificarCodigoPin(email, codigoIngresado) {
  const emailBuscado = String(email || "").trim().toLowerCase();
  const cod = String(codigoIngresado || "").trim();
  const ssCat = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_CATALOGOS);
  const sheetEmp = ssCat.getSheetByName("EMPLEADO");
  if (!sheetEmp) return { exito: false, message: "Hoja EMPLEADO no disponible." };

  const data = sheetEmp.getDataRange().getValues();
  const headers = data[0].map(function (h) { return String(h || "").trim().toLowerCase(); });
  const idxEmail = headers.indexOf("email") !== -1 ? headers.indexOf("email") : 2;
  const idxCod = headers.indexOf("codi_temp") !== -1 ? headers.indexOf("codi_temp") : 8;
  const idxExp = headers.indexOf("expira_codi_temp") !== -1 ? headers.indexOf("expira_codi_temp") : 9;

  for (let i = 1; i < data.length; i++) {
    const emailHoja = String(data[i][idxEmail] || "").trim().toLowerCase();
    if (emailHoja === emailBuscado) {
      const codGuardado = String(data[i][idxCod] || "").trim();
      const expira = data[i][idxExp] ? new Date(data[i][idxExp]).getTime() : 0;
      if (codGuardado && codGuardado === cod) {
        if (expira && new Date().getTime() > expira) {
          return { exito: false, message: "El código ha expirado." };
        }
        return { exito: true };
      }
      return { exito: false, message: "Código incorrecto." };
    }
  }
  return { exito: false, message: "Correo no encontrado." };
}

function apiActualizarPin(email, nuevoPin) {
  const emailBuscado = String(email || "").trim().toLowerCase();
  const pinLimpio = String(nuevoPin || "").trim();
  if (pinLimpio.length !== 4) return { exito: false, message: "El PIN debe tener exactamente 4 dígitos." };

  const ssCat = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_CATALOGOS);
  const sheetEmp = ssCat.getSheetByName("EMPLEADO");
  const data = sheetEmp.getDataRange().getValues();
  const headers = data[0].map(function (h) { return String(h || "").trim().toLowerCase(); });
  const idxEmail = headers.indexOf("email") !== -1 ? headers.indexOf("email") : 2;
  const idxPin = headers.indexOf("pin") !== -1 ? headers.indexOf("pin") : 3;
  const idxCod = headers.indexOf("codi_temp") !== -1 ? headers.indexOf("codi_temp") : 8;
  const idxExp = headers.indexOf("expira_codi_temp") !== -1 ? headers.indexOf("expira_codi_temp") : 9;

  for (let i = 1; i < data.length; i++) {
    const emailHoja = String(data[i][idxEmail] || "").trim().toLowerCase();
    if (emailHoja === emailBuscado) {
      const hash = _generarHashPIN(pinLimpio);
      sheetEmp.getRange(i + 1, idxPin + 1).setValue(hash);
      sheetEmp.getRange(i + 1, idxCod + 1).clearContent();
      sheetEmp.getRange(i + 1, idxExp + 1).clearContent();
      SpreadsheetApp.flush();
      return apiLoginUsuario(emailBuscado, pinLimpio);
    }
  }
  return { exito: false, message: "Usuario no encontrado." };
}

/**
 * ============================================================================
 * 1. CARGA INICIAL UNIFICADA (CATÁLOGOS + ESTADO OPERATIVO)
 * ============================================================================
 */
function apiObtenerDatosIniciales() {
  const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
  _garantizarHojasOperacion(ssOp);

  const catalogos = _leerCatalogosExternos();
  const estadoOp = _leerEstadoOperativoCompleto(ssOp);

  return {
    exito: true,
    catalogos: catalogos,
    ods: estadoOp.ods,
    zonas: estadoOp.zonas,
    viajes: estadoOp.viajes,
    historial: estadoOp.historial,
    altas_bajas: estadoOp.altas_bajas || [],
    reportes_dano: estadoOp.reportes_dano || [],
    hojas_salida: estadoOp.hojas_salida || [],
    permisos: estadoOp.permisos || [],
    zonas_validas: EYS_CONFIG.ZONAS_VALIDAS,
    bodegas_fisicas: EYS_CONFIG.BODEGAS_FISICAS
  };
}

function _leerCatalogosExternos() {
  const resultado = {
    articulos: [],
    locaciones: [],
    regiones: [],
    vendedores: [],
    vehiculos: [],
    choferes: []
  };

  // A. Leer INVENTARIO (encabezados en fila 3, datos desde fila 4)
  // A. Leer INVENTARIO (Artículos)
  function _limpiarLineaCat(v) {
    return String(v || "").replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim();
  }

  try {
    const ssInv = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_INVENTARIO);
    const sheetInv = ssInv.getSheetByName("INVENTARIO");
    if (sheetInv && sheetInv.getLastRow() >= 4) {
      const lastRowInv = sheetInv.getLastRow();
      const lastColInv = Math.max(sheetInv.getLastColumn(), 21);
      const dataInv = sheetInv.getRange(1, 1, lastRowInv, lastColInv).getValues();
      for (let i = 3; i < dataInv.length; i++) {
        const fila = dataInv[i];
        const codigo = _limpiarLineaCat(fila[1]);
        const nombre = _limpiarLineaCat(fila[2]);
        if (!codigo && !nombre) continue;
        const estadoFila = String(fila[15] || "").trim().toUpperCase();
        if (estadoFila === "INACTIVO" || estadoFila === "BAJA") continue;

        const cantRaw = fila[7];
        const cantTotal = Number(String(cantRaw === null || cantRaw === undefined ? "" : cantRaw).replace(/[^0-9.-]/g, "")) || 0;
        const fotoColU = _normalizarUrlFotoDrive(fila[20]);
        const fotoColE = _normalizarUrlFotoDrive(fila[4]);

        resultado.articulos.push({
          codigo: codigo,
          nombre: nombre,
          tipo: _limpiarLineaCat(fila[3] || "MOBILIARIO"),
          cantidad_total: cantTotal,
          foto: fotoColU || fotoColE,
          bodega_origen: _limpiarLineaCat(fila[11])
        });
      }
    }
  } catch (eInv) {
    Logger.log("Aviso leyendo INVENTARIO: " + eInv.message);
  }

  // B. Leer REGION, LOCACION, VENDEDOR, VEHICULO, PLANTA y PUESTO
  try {
    const ssCat = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_CATALOGOS);

    const mapaRegionesNombre = {};
    const sheetReg = ssCat.getSheetByName("REGION");
    if (sheetReg && sheetReg.getLastRow() > 1) {
      const dReg = sheetReg.getDataRange().getValues();
      for (let r = 1; r < dReg.length; r++) {
        const idReg = String(dReg[r][0] || "").trim();
        const nomReg = String(dReg[r][1] || "").trim();
        const idSedeR = String(dReg[r][2] || "1").trim();
        if (nomReg) {
          mapaRegionesNombre[idReg] = nomReg;
          resultado.regiones.push({
            id: idReg || nomReg,
            nombre: nomReg,
            id_sede: idSedeR
          });
        }
      }
    }
    if (resultado.regiones.length === 0) {
      resultado.regiones = [
        { id: "1", nombre: "Zona Hotelera", id_sede: "1" },
        { id: "2", nombre: "Costa Mujeres", id_sede: "1" },
        { id: "3", nombre: "Puerto Aventuras", id_sede: "1" },
        { id: "4", nombre: "Zona Cabos", id_sede: "2" }
      ];
    }

    const sheetLoc = ssCat.getSheetByName("LOCACION");
    if (sheetLoc && sheetLoc.getLastRow() > 1) {
      const dLoc = sheetLoc.getDataRange().getValues();
      for (let i = 1; i < dLoc.length; i++) {
        const idLoc = String(dLoc[i][0] || "").trim();
        const nomLoc = String(dLoc[i][1] || "").trim();
        const idRegLoc = String(dLoc[i][2] || "").trim();
        if (nomLoc) {
          resultado.locaciones.push({
            id: idLoc || nomLoc,
            nombre: nomLoc,
            id_region: idRegLoc,
            region_nombre: mapaRegionesNombre[idRegLoc] || idRegLoc || "",
            foto: _normalizarUrlFotoDrive(dLoc[i][3])
          });
        }
      }
      resultado.locaciones.sort(function (a, b) { return a.nombre.localeCompare(b.nombre); });
    }

    const sheetVen = ssCat.getSheetByName("VENDEDOR");
    if (sheetVen && sheetVen.getLastRow() > 1) {
      const dVen = sheetVen.getDataRange().getValues();
      for (let i = 1; i < dVen.length; i++) {
        const idVen = String(dVen[i][0] || "").trim();
        const nomVen = String(dVen[i][1] || "").trim();
        const sedeVen = String(dVen[i][2] || "1").trim();
        if (nomVen) {
          resultado.vendedores.push({ id: idVen || nomVen, nombre: nomVen, id_sede: sedeVen });
        }
      }
      resultado.vendedores.sort(function (a, b) { return a.nombre.localeCompare(b.nombre); });
    }

    const sheetVeh = ssCat.getSheetByName("VEHICULO");
    if (sheetVeh && sheetVeh.getLastRow() > 1) {
      const dVeh = sheetVeh.getDataRange().getValues();
      for (let i = 1; i < dVeh.length; i++) {
        const idVeh = String(dVeh[i][0] || "").trim();
        const nomVeh = String(dVeh[i][1] || "").trim();
        if (nomVeh) {
          resultado.vehiculos.push({
            id: idVeh || nomVeh,
            nombre: nomVeh,
            foto: _normalizarUrlFotoDrive(dVeh[i][2])
          });
        }
      }
    }

    const mapaPuestos = {};
    const sheetPuesto = ssCat.getSheetByName("PUESTO");
    if (sheetPuesto && sheetPuesto.getLastRow() > 1) {
      const dPue = sheetPuesto.getDataRange().getValues();
      for (let p = 1; p < dPue.length; p++) {
        const idP = String(dPue[p][0] || "").trim();
        const nomP = String(dPue[p][1] || "").trim();
        if (idP) mapaPuestos[idP] = nomP;
      }
    }

    const sheetPlanta = ssCat.getSheetByName("PLANTA");
    if (sheetPlanta && sheetPlanta.getLastRow() > 1) {
      const dPla = sheetPlanta.getDataRange().getValues();
      const headersPla = dPla[0].map(function (h) { return String(h || "").trim().toLowerCase(); });
      const idxIdEmp = headersPla.indexOf("id_empleado") !== -1 ? headersPla.indexOf("id_empleado") : 0;
      const idxNom = headersPla.indexOf("nombre") !== -1 ? headersPla.indexOf("nombre") : 1;
      const idxApe = headersPla.indexOf("apellido") !== -1 ? headersPla.indexOf("apellido") : 2;
      const idxFotoP = headersPla.indexOf("foto_id") !== -1 ? headersPla.indexOf("foto_id") : 4;
      const idxPue = headersPla.indexOf("id_puesto") !== -1 ? headersPla.indexOf("id_puesto") : 14;
      const idxAct = headersPla.indexOf("activo") !== -1 ? headersPla.indexOf("activo") : 18;

      const listaChoferesPuesto = [];
      const listaPlantaGeneral = [];

      for (let c = 1; c < dPla.length; c++) {
        const row = dPla[c];
        const activoVal = row[idxAct];
        if (activoVal === 0 || String(activoVal).trim() === "0" || String(activoVal).toUpperCase() === "FALSE") continue;

        const idEmp = String(row[idxIdEmp] || "").trim();
        const nomCompleto = (String(row[idxNom] || "").trim() + " " + String(row[idxApe] || "").trim()).trim();
        if (!nomCompleto) continue;

        const idPuesto = String(row[idxPue] || "").trim();
        const nomPuesto = mapaPuestos[idPuesto] || idPuesto || "";
        const rawFotoEmp = row[idxFotoP] || row[4] || "";
        const itemEmp = {
          id: idEmp || nomCompleto,
          nombre: nomCompleto,
          puesto: nomPuesto,
          foto: _normalizarUrlFotoDrive(rawFotoEmp),
          es_chofer: nomPuesto.toUpperCase().indexOf("CHOFER") !== -1
        };

        listaPlantaGeneral.push(itemEmp);
        if (itemEmp.es_chofer) {
          listaChoferesPuesto.push(itemEmp);
        }
      }

      resultado.choferes = (listaChoferesPuesto.length > 0 ? listaChoferesPuesto.concat(listaPlantaGeneral.filter(function (x) { return !x.es_chofer; })) : listaPlantaGeneral);
    }
  } catch (eCat) {
    Logger.log("Aviso leyendo Catálogos ERP: " + eCat.message);
  }

  return resultado;
}

function _leerEstadoOperativoCompleto(ssOp) {
  // 1. ODS
  const listaODS = [];
  const sheetOds = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ODS.NOMBRE);
  if (sheetOds && sheetOds.getLastRow() > 1) {
    const dOds = sheetOds.getDataRange().getValues();
    for (let i = 1; i < dOds.length; i++) {
      const r = dOds[i];
      const idOds = String(r[0] || "").trim();
      const act = r[10];
      if (!idOds || act === 0 || String(act) === "0") continue;
      listaODS.push({
        id_ods: idOds,
        nombre_evento: String(r[1] || "").trim(),
        id_vendedor: String(r[2] || "").trim(),
        vendedor_nombre: String(r[3] || "").trim(),
        id_locacion: String(r[4] || "").trim(),
        locacion_nombre: String(r[5] || "").trim(),
        fecha_montaje: _formatearFechaHora(r[6]),
        estado: String(r[7] || "ACTIVA").trim().toUpperCase(),
        fecha_creacion: _formatearFechaHora(r[8]),
        ultima_mod: _formatearFechaHora(r[9])
      });
    }
  }
  listaODS.sort(function (a, b) {
    return String(a.fecha_montaje || "9999").localeCompare(String(b.fecha_montaje || "9999"));
  });

  // 2. ZONAS_ALISTAMIENTO
  const listaZonas = [];
  const sheetZonas = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ZONAS.NOMBRE);
  if (sheetZonas && sheetZonas.getLastRow() > 1) {
    const dZ = sheetZonas.getDataRange().getValues();
    for (let j = 1; j < dZ.length; j++) {
      const rz = dZ[j];
      const idReg = String(rz[0] || "").trim();
      const cant = Number(rz[6]) || 0;
      const actZ = rz[12];
      if (!idReg || cant <= 0 || actZ === 0 || String(actZ) === "0") continue;
      listaZonas.push({
        id_reg: idReg,
        zona: String(rz[1] || "").trim(),
        bodega_base: String(rz[2] || "").trim(),
        codigo_art: String(rz[3] || "").trim(),
        nombre_art: String(rz[4] || "").trim(),
        tipo_art: String(rz[5] || "").trim(),
        cantidad: cant,
        id_ods: String(rz[7] || "").trim(),
        fecha_montaje: _formatearFechaHora(rz[8]),
        locacion_nombre: String(rz[9] || "").trim(),
        nombre_evento: String(rz[10] || "").trim(),
        fecha_actualizacion: _formatearFechaHora(rz[11])
      });
    }
  }

  // 3. VIAJES y VIAJES_DETALLE
  const detallesPorViaje = {};
  const sheetDet = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.VIAJES_DETALLE.NOMBRE);
  if (sheetDet && sheetDet.getLastRow() > 1) {
    const dDet = sheetDet.getDataRange().getValues();
    for (let d = 1; d < dDet.length; d++) {
      const rd = dDet[d];
      const idDet = String(rd[0] || "").trim();
      const idViaje = String(rd[1] || "").trim();
      const actD = rd[16];
      if (!idDet || !idViaje || actD === 0 || String(actD) === "0") continue;
      if (!detallesPorViaje[idViaje]) detallesPorViaje[idViaje] = [];
      detallesPorViaje[idViaje].push({
        id_det: idDet,
        id_viaje: idViaje,
        codigo_art: String(rd[2] || "").trim(),
        nombre_art: String(rd[3] || "").trim(),
        tipo_art: String(rd[4] || "").trim(),
        zona_origen: String(rd[5] || "").trim(),
        zona_destino: String(rd[6] || "").trim(),
        id_ods: String(rd[7] || "").trim(),
        nombre_evento: String(rd[8] || "").trim(),
        locacion_nombre: String(rd[9] || "").trim(),
        fecha_montaje: _formatearFechaHora(rd[10]),
        cant_enviada: Number(rd[11]) || 0,
        cant_recibida: Number(rd[12]) || 0,
        cant_diferencia: Number(rd[13]) || 0,
        novedad: String(rd[14] || "").trim(),
        estado_item: String(rd[15] || "EN_CARGA").trim(),
        id_hoja: String(rd[17] || "").trim()
      });
    }
  }

  const listaViajes = [];
  const sheetViajes = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.VIAJES.NOMBRE);
  if (sheetViajes && sheetViajes.getLastRow() > 1) {
    const dV = sheetViajes.getDataRange().getValues();
    for (let v = 1; v < dV.length; v++) {
      const rv = dV[v];
      const idV = String(rv[0] || "").trim();
      const actV = rv[13];
      if (!idV || actV === 0 || String(actV) === "0") continue;
      let estViaje = String(rv[9] || "EN_CARGA").trim().toUpperCase();
      if (estViaje === "EN_CURSO") estViaje = "EN_RUTA"; // Compatibilidad con viajes anteriores

      listaViajes.push({
        id_viaje: idV,
        tipo_viaje: String(rv[1] || "TRASLADO_BODEGA").trim(),
        bodega_origen: String(rv[2] || "").trim(),
        destino: String(rv[3] || "").trim(),
        id_ods_general: String(rv[4] || "").trim(),
        nombre_evento_general: String(rv[5] || "").trim(),
        fecha_montaje_general: _formatearFechaHora(rv[6]),
        vehiculo: String(rv[7] || "").trim(),
        chofer: String(rv[8] || "").trim(),
        estado: estViaje,
        fecha_salida: _formatearFechaHora(rv[10]),
        fecha_cierre: _formatearFechaHora(rv[11]),
        observaciones_cierre: String(rv[12] || "").trim(),
        encargado_operacion: String(rv[14] || "").trim(),
        items: detallesPorViaje[idV] || []
      });
    }
  }
  listaViajes.sort(function (a, b) {
    return String(b.fecha_salida || "").localeCompare(String(a.fecha_salida || ""));
  });

  // 4. HISTORIAL_MOVIMIENTOS
  const listaHistorial = [];
  const sheetHist = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.HISTORIAL.NOMBRE);
  if (sheetHist && sheetHist.getLastRow() > 1) {
    const dH = sheetHist.getDataRange().getValues();
    for (let h = 1; h < dH.length; h++) {
      const rh = dH[h];
      const idMov = String(rh[0] || "").trim();
      const actH = rh[21];
      if (!idMov || actH === 0 || String(actH) === "0") continue;
      listaHistorial.push({
        id_mov: idMov,
        fecha_hora: _formatearFechaHora(rh[1]),
        fecha_iso: String(rh[2] || "").trim() || (_formatearFechaHora(rh[1]).substring(0, 10)),
        id_viaje: String(rh[3] || "").trim(),
        tipo_movimiento: String(rh[4] || "").trim(),
        bodega_origen: String(rh[5] || "").trim(),
        zona_origen: String(rh[6] || "").trim(),
        bodega_destino: String(rh[7] || "").trim(),
        zona_destino: String(rh[8] || "").trim(),
        id_ods: String(rh[9] || "").trim(),
        nombre_evento: String(rh[10] || "").trim(),
        locacion_nombre: String(rh[11] || "").trim(),
        vendedor_nombre: String(rh[12] || "").trim(),
        fecha_ods: _formatearFechaHora(rh[13]),
        codigo_art: String(rh[14] || "").trim(),
        nombre_art: String(rh[15] || "").trim(),
        cantidad: Number(rh[16]) || 0,
        vehiculo: String(rh[17] || "").trim(),
        chofer: String(rh[18] || "").trim(),
        novedad: String(rh[19] || "").trim(),
        resumen_texto: String(rh[20] || "").trim()
      });
    }
  }
  listaHistorial.sort(function (a, b) {
    return String(b.fecha_hora || "").localeCompare(String(a.fecha_hora || ""));
  });

  // 5. PERMISOS (usuario | bodega | zona)
  const listaPermisos = _leerHojaPermisosSegura(ssOp);

  // 6. ALTAS_BAJAS_STOCK
  const listaAltasBajas = _leerAltasBajasStockSegura(ssOp, "");

  // 7. REPORTES_DANO
  const listaReportesDano = _leerReportesDanoSegura(ssOp, "");

  // 8. HOJAS_SALIDA
  const listaHojasSalida = _leerHojasSalidaSegura(ssOp);

  return {
    ods: listaODS,
    zonas: listaZonas,
    viajes: listaViajes,
    historial: listaHistorial,
    altas_bajas: listaAltasBajas,
    reportes_dano: listaReportesDano,
    hojas_salida: listaHojasSalida,
    permisos: listaPermisos
  };
}

function _leerHojaPermisosSegura(ssOp) {
  const listaPermisos = [];
  try {
    const ssToSearch = [ssOp];
    try {
      ssToSearch.push(SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_CATALOGOS));
    } catch (eCatPerm) {}

    let sheetPerm = null;
    for (let k = 0; k < ssToSearch.length; k++) {
      const ss = ssToSearch[k];
      if (!ss) continue;
      sheetPerm = ss.getSheetByName("PERMISOS");
      if (!sheetPerm) {
        const hojas = ss.getSheets();
        for (let s = 0; s < hojas.length; s++) {
          if (String(hojas[s].getName() || "").trim().toUpperCase() === "PERMISOS") {
            sheetPerm = hojas[s];
            break;
          }
        }
      }
      if (sheetPerm && sheetPerm.getLastRow() >= 1) break;
    }

    if (sheetPerm && sheetPerm.getLastRow() >= 1) {
      const dP = sheetPerm.getDataRange().getValues();
      let idxUsr = 0;
      let idxBod = 1;
      let idxZon = 2;
      let startRow = 1;

      const row0 = dP[0].map(function (c) { return String(c || "").trim().toLowerCase(); });
      const fila0TieneEmail = row0.some(function (c) { return c.indexOf("@") !== -1; });

      if (fila0TieneEmail) {
        startRow = 0;
        for (let c = 0; c < row0.length; c++) {
          if (row0[c].indexOf("@") !== -1) {
            idxUsr = c;
            idxBod = c + 1;
            idxZon = c + 2;
            break;
          }
        }
      } else {
        for (let col = 0; col < row0.length; col++) {
          const h = row0[col];
          if (h.indexOf("usuario") !== -1 || h.indexOf("correo") !== -1 || h.indexOf("email") !== -1 || h.indexOf("mail") !== -1) {
            idxUsr = col;
          } else if (h.indexOf("bodega") !== -1 || h.indexOf("sede") !== -1) {
            idxBod = col;
          } else if (h.indexOf("zona") !== -1 || h.indexOf("area") !== -1 || h.indexOf("área") !== -1) {
            idxZon = col;
          }
        }
      }

      for (let p = startRow; p < dP.length; p++) {
        const rp = dP[p];
        const usr = String(rp[idxUsr] || "").trim().toLowerCase();
        const bod = String(rp[idxBod] || "").trim().toUpperCase();
        const zon = String(rp[idxZon] || "").trim().toUpperCase();
        if (!usr || usr === "usuario" || usr === "correo" || usr === "email") continue;
        listaPermisos.push({
          usuario: usr,
          bodega: bod,
          zona: zon
        });
      }
    }
  } catch (ePerm) {
    Logger.log("Aviso leyendo PERMISOS: " + ePerm.message);
  }
  return listaPermisos;
}

/**
 * 2. CREAR O EDITAR ODS (1. PLANEACIÓN)
 */
function apiGuardarODS(payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
    _garantizarHojasOperacion(ssOp);
    const sheetOds = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ODS.NOMBRE);

    const idOdsOriginal = String(payload.id_ods_original || "").trim();
    const idOds = String(payload.id_ods || "").trim();
    const nombreEv = String(payload.nombre_evento || "").trim();
    const idVend = String(payload.id_vendedor || "").trim();
    const nomVend = String(payload.vendedor_nombre || "").trim();
    const idLoc = String(payload.id_locacion || "").trim();
    const nomLoc = String(payload.locacion_nombre || "").trim();
    const fMont = _formatearFechaHora(payload.fecha_montaje);
    const ahora = _ahoraStr();

    if (!idOds || !nombreEv || !nomLoc || !fMont) {
      return { exito: false, error: "Faltan datos obligatorios de la ODS." };
    }

    const data = sheetOds.getDataRange().getValues();
    let filaEditar = -1;
    const idBuscar = idOdsOriginal || idOds;

    for (let i = 1; i < data.length; i++) {
      const idFila = String(data[i][0] || "").trim();
      const actFila = data[i][10];
      if (actFila === 0 || String(actFila) === "0") continue;
      if (idFila === idBuscar) {
        filaEditar = i + 1;
        break;
      }
    }

    if (payload.modo_edicion && filaEditar > 0) {
      sheetOds.getRange(filaEditar, 1, 1, 10).setValues([[
        idOds,
        nombreEv,
        idVend,
        nomVend,
        idLoc,
        nomLoc,
        fMont,
        String(data[filaEditar - 1][7] || "ACTIVA"),
        data[filaEditar - 1][8] || ahora,
        ahora
      ]]);
    } else {
      if (filaEditar > 0 && !payload.modo_edicion) {
        return { exito: false, error: "La ODS #" + idOds + " ya existe." };
      }
      sheetOds.appendRow([
        idOds,
        nombreEv,
        idVend,
        nomVend,
        idLoc,
        nomLoc,
        fMont,
        "ACTIVA",
        ahora,
        ahora,
        1
      ]);
    }

    const estadoOp = _leerEstadoOperativoCompleto(ssOp);
    return {
      exito: true,
      mensaje: payload.modo_edicion ? "ODS actualizada correctamente." : "ODS creada correctamente.",
      ods: estadoOp.ods,
      zonas: estadoOp.zonas
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * 3. CAMBIAR ESTADO DE UNA ODS (COMPLETADA / CANCELADA / ACTIVA)
 */
function apiCambiarEstadoODS(idOds, nuevoEstado) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
    _garantizarHojasOperacion(ssOp);
    const sheetOds = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ODS.NOMBRE);
    const data = sheetOds.getDataRange().getValues();
    const target = String(idOds || "").trim();
    const est = String(nuevoEstado || "ACTIVA").trim().toUpperCase();
    const ahora = _ahoraStr();

    for (let i = 1; i < data.length; i++) {
      if (String(data[i][0] || "").trim() === target && data[i][10] !== 0 && String(data[i][10]) !== "0") {
        sheetOds.getRange(i + 1, 8).setValue(est);
        sheetOds.getRange(i + 1, 10).setValue(ahora);
        break;
      }
    }

    const estadoOp = _leerEstadoOperativoCompleto(ssOp);
    return { exito: true, ods: estadoOp.ods };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Helper interno: Suma o resta stock en ZONAS_ALISTAMIENTO
 */
function _modificarStockZona(sheetZonas, params) {
  const zona = String(params.zona || "").trim().toUpperCase();
  const bodegaBase = _obtenerBodegaBaseDeZona(zona);
  const codigoArt = String(params.codigo_art || "").trim();
  const nombreArt = String(params.nombre_art || "").trim();
  const tipoArt = String(params.tipo_art || "MOBILIARIO").trim();
  const idOds = String(params.id_ods || "").trim();
  const fMont = _formatearFechaHora(params.fecha_montaje);
  const locNom = String(params.locacion_nombre || "").trim();
  const nomEv = String(params.nombre_evento || "").trim();
  const delta = Number(params.delta) || 0;
  const ahora = _ahoraStr();

  if (!zona || !codigoArt || delta === 0) return;

  const data = sheetZonas.getDataRange().getValues();
  let filaEncontrada = -1;
  let cantActual = 0;

  for (let i = 1; i < data.length; i++) {
    const r = data[i];
    if (r[12] === 0 || String(r[12]) === "0") continue;
    const zRow = String(r[1] || "").trim().toUpperCase();
    const cRow = String(r[3] || "").trim();
    const oRow = String(r[7] || "").trim();
    if (zRow === zona && cRow === codigoArt && oRow === idOds) {
      filaEncontrada = i + 1;
      cantActual = Number(r[6]) || 0;
      break;
    }
  }

  if (filaEncontrada > 0) {
    const nuevaCant = Math.max(0, cantActual + delta);
    sheetZonas.getRange(filaEncontrada, 7).setValue(nuevaCant);
    sheetZonas.getRange(filaEncontrada, 12).setValue(ahora);
    if (nuevaCant === 0) {
      sheetZonas.getRange(filaEncontrada, 13).setValue(0);
    }
  } else if (delta > 0) {
    const idReg = "ZA-" + new Date().getTime() + "-" + Math.floor(Math.random() * 1000);
    sheetZonas.appendRow([
      idReg,
      zona,
      bodegaBase,
      codigoArt,
      nombreArt,
      tipoArt,
      delta,
      idOds,
      fMont,
      locNom,
      nomEv,
      ahora,
      1
    ]);
  }
}

/**
 * Helper interno: Registra una fila en HISTORIAL_MOVIMIENTOS
 */
function _registrarHistorial(sheetHist, h) {
  const ahora = h.fecha_hora || _ahoraStr();
  const fechaIso = ahora.substring(0, 10);
  const idMov = "MOV-" + new Date().getTime() + "-" + Math.floor(Math.random() * 1000);
  sheetHist.appendRow([
    idMov,
    ahora,
    fechaIso,
    h.id_viaje || "",
    h.tipo_movimiento || "",
    h.bodega_origen || "",
    h.zona_origen || "",
    h.bodega_destino || "",
    h.zona_destino || "",
    h.id_ods || "",
    h.nombre_evento || "",
    h.locacion_nombre || "",
    h.vendedor_nombre || "",
    h.fecha_ods || "",
    h.codigo_art || "",
    h.nombre_art || "",
    Number(h.cantidad) || 0,
    h.vehiculo || "",
    h.chofer || "",
    h.novedad || "",
    h.resumen_texto || "",
    1
  ]);
}

/**
 * 4. AGREGAR UNO O VARIOS ARTÍCULOS MANUALMENTE A UNA ZONA DE ALISTAMIENTO
 */
function apiAgregarAZonaManual(zona, items) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
    _garantizarHojasOperacion(ssOp);
    const sheetZonas = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ZONAS.NOMBRE);
    const sheetHist = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.HISTORIAL.NOMBRE);
    const zonaClean = String(zona || "").trim().toUpperCase();
    const bodegaBase = _obtenerBodegaBaseDeZona(zonaClean);
    const ahora = _ahoraStr();

    (items || []).forEach(function (it) {
      const cant = Number(it.cantidad) || 0;
      if (!it.codigo_art || cant <= 0) return;
      _modificarStockZona(sheetZonas, {
        zona: zonaClean,
        codigo_art: it.codigo_art,
        nombre_art: it.nombre_art,
        tipo_art: it.tipo_art || "MOBILIARIO",
        id_ods: it.id_ods,
        fecha_montaje: it.fecha_montaje,
        locacion_nombre: it.locacion_nombre,
        nombre_evento: it.nombre_evento,
        delta: cant
      });

      _registrarHistorial(sheetHist, {
        fecha_hora: ahora,
        id_viaje: "INGRESO-ZONA",
        tipo_movimiento: "INGRESO_ALISTAMIENTO",
        bodega_origen: bodegaBase,
        zona_origen: "ALMACÉN / TALLER",
        bodega_destino: bodegaBase,
        zona_destino: zonaClean,
        id_ods: it.id_ods,
        nombre_evento: it.nombre_evento,
        locacion_nombre: it.locacion_nombre,
        vendedor_nombre: it.vendedor_nombre || "",
        fecha_ods: it.fecha_montaje,
        codigo_art: it.codigo_art,
        nombre_art: it.nombre_art,
        cantidad: cant,
        vehiculo: "",
        chofer: "",
        novedad: "",
        resumen_texto: "ODS " + it.id_ods + " x " + cant + " (" + it.nombre_art + ") ingresó a zona " + zonaClean
      });
    });

    const estadoOp = _leerEstadoOperativoCompleto(ssOp);
    return {
      exito: true,
      zonas: estadoOp.zonas,
      historial: estadoOp.historial
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * 5A-BIS. EDITAR UN REGISTRO EN ZONA DE ALISTAMIENTO (CORREGIR ODS, CANTIDAD O ARTÍCULO)
 */
function apiEditarItemZona(payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
    _garantizarHojasOperacion(ssOp);
    const sheetZonas = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ZONAS.NOMBRE);
    const sheetHist = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.HISTORIAL.NOMBRE);
    const data = sheetZonas.getDataRange().getValues();

    const idReg = String(payload.id_reg || "").trim();
    const nuevoCod = String(payload.codigo_art || "").trim().toUpperCase();
    const nuevoNom = String(payload.nombre_art || "").trim();
    const nuevoTipo = String(payload.tipo_art || "MOBILIARIO").trim();
    const nuevaCant = Math.max(1, Number(payload.cantidad) || 1);
    const nuevaOds = String(payload.id_ods || "").trim();
    const nuevaFechaMont = _formatearFechaHora(payload.fecha_montaje);
    const nuevaLoc = String(payload.locacion_nombre || "").trim();
    const nuevoEv = String(payload.nombre_evento || "").trim();
    const ahora = _ahoraStr();

    if (!idReg || !nuevoCod || !nuevoNom || !nuevaOds) {
      return { exito: false, error: "Completa Código, Artículo, ODS y Cantidad." };
    }

    let filaEditar = -1;
    let zonaActual = "";
    let bodegaBase = "";
    let antResumen = "";

    for (let i = 1; i < data.length; i++) {
      if (String(data[i][0] || "").trim() === idReg && data[i][12] !== 0 && String(data[i][12]) !== "0") {
        filaEditar = i + 1;
        zonaActual = String(data[i][1] || "").trim().toUpperCase();
        bodegaBase = String(data[i][2] || "").trim() || _obtenerBodegaBaseDeZona(zonaActual);
        antResumen = "ODS #" + data[i][7] + " · " + data[i][3] + " x " + data[i][6];
        break;
      }
    }

    if (filaEditar === -1) {
      return { exito: false, error: "No se encontró el registro en la zona de alistamiento." };
    }

    // Verificar si ya existe otro renglón activo en la misma zona con el mismo nuevoCod + nuevaOds
    let filaDuplicada = -1;
    let cantDuplicada = 0;
    for (let j = 1; j < data.length; j++) {
      if (j + 1 === filaEditar) continue;
      if (data[j][12] === 0 || String(data[j][12]) === "0") continue;
      const zRow = String(data[j][1] || "").trim().toUpperCase();
      const cRow = String(data[j][3] || "").trim().toUpperCase();
      const oRow = String(data[j][7] || "").trim();
      if (zRow === zonaActual && cRow === nuevoCod && oRow === nuevaOds) {
        filaDuplicada = j + 1;
        cantDuplicada = Number(data[j][6]) || 0;
        break;
      }
    }

    if (filaDuplicada > 0) {
      sheetZonas.getRange(filaDuplicada, 7).setValue(cantDuplicada + nuevaCant);
      sheetZonas.getRange(filaDuplicada, 8, 1, 5).setValues([[nuevaOds, nuevaFechaMont, nuevaLoc, nuevoEv, ahora]]);
      sheetZonas.getRange(filaEditar, 7).setValue(0);
      sheetZonas.getRange(filaEditar, 12).setValue(ahora);
      sheetZonas.getRange(filaEditar, 13).setValue(0);
    } else {
      sheetZonas.getRange(filaEditar, 4, 1, 9).setValues([[
        nuevoCod,
        nuevoNom,
        nuevoTipo,
        nuevaCant,
        nuevaOds,
        nuevaFechaMont,
        nuevaLoc,
        nuevoEv,
        ahora
      ]]);
    }

    if (sheetHist) {
      _registrarHistorial(sheetHist, {
        fecha_hora: ahora,
        id_viaje: "EDICION-ZONA",
        tipo_movimiento: "EDICION_ZONA_ALISTAMIENTO",
        bodega_origen: bodegaBase,
        zona_origen: zonaActual,
        bodega_destino: bodegaBase,
        zona_destino: zonaActual,
        id_ods: nuevaOds,
        nombre_evento: nuevoEv,
        locacion_nombre: nuevaLoc,
        vendedor_nombre: "",
        fecha_ods: nuevaFechaMont,
        codigo_art: nuevoCod,
        nombre_art: nuevoNom,
        cantidad: nuevaCant,
        vehiculo: "",
        chofer: "",
        novedad: "",
        resumen_texto: "✏️ Editado en " + zonaActual + " (Antes: " + antResumen + " -> Ahora: ODS #" + nuevaOds + " · " + nuevoCod + " x " + nuevaCant + ")"
      });
    }

    const estadoOp = _leerEstadoOperativoCompleto(ssOp);
    return {
      exito: true,
      zonas: estadoOp.zonas,
      historial: estadoOp.historial
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * 5. AJUSTAR O RETIRAR ARTÍCULO DE ZONA DE ALISTAMIENTO (REGRESAR A ALMACÉN)
 */
function apiAjustarItemZona(idReg, nuevaCantidad, motivo) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
    _garantizarHojasOperacion(ssOp);
    const sheetZonas = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ZONAS.NOMBRE);
    const sheetHist = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.HISTORIAL.NOMBRE);
    const data = sheetZonas.getDataRange().getValues();
    const target = String(idReg || "").trim();
    const cantNum = Math.max(0, Number(nuevaCantidad) || 0);
    const ahora = _ahoraStr();

    for (let i = 1; i < data.length; i++) {
      if (String(data[i][0] || "").trim() === target && data[i][12] !== 0 && String(data[i][12]) !== "0") {
        const cantAnterior = Number(data[i][6]) || 0;
        const cantRetirada = Math.max(0, cantAnterior - cantNum);
        const zonaActual = String(data[i][1] || "").trim();
        const bodegaBase = String(data[i][2] || "").trim() || _obtenerBodegaBaseDeZona(zonaActual);
        const codArt = String(data[i][3] || "").trim();
        const nomArt = String(data[i][4] || "").trim();
        const idOds = String(data[i][7] || "").trim();
        const fMont = _formatearFechaHora(data[i][8]);
        const locNom = String(data[i][9] || "").trim();
        const nomEv = String(data[i][10] || "").trim();

        sheetZonas.getRange(i + 1, 7).setValue(cantNum);
        sheetZonas.getRange(i + 1, 12).setValue(ahora);
        if (cantNum === 0) {
          sheetZonas.getRange(i + 1, 13).setValue(0);
        }

        if (cantRetirada > 0 && sheetHist) {
          _registrarHistorial(sheetHist, {
            fecha_hora: ahora,
            id_viaje: "REGRESO-ALM",
            tipo_movimiento: motivo || "REGRESO_A_ALMACEN",
            bodega_origen: bodegaBase,
            zona_origen: zonaActual,
            bodega_destino: bodegaBase,
            zona_destino: "ALMACÉN",
            id_ods: idOds,
            nombre_evento: nomEv,
            locacion_nombre: locNom,
            vendedor_nombre: "",
            fecha_ods: fMont,
            codigo_art: codArt,
            nombre_art: nomArt,
            cantidad: cantRetirada,
            vehiculo: "",
            chofer: "",
            novedad: "",
            resumen_texto: "↩️ ODS " + idOds + " x " + cantRetirada + " (" + nomArt + ") regresó de zona " + zonaActual + " a Almacén"
          });
        }
        break;
      }
    }

    const estadoOp = _leerEstadoOperativoCompleto(ssOp);
    return {
      exito: true,
      zonas: estadoOp.zonas,
      historial: estadoOp.historial
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * 5B. CREAR NUEVO VENDEDOR EN SS_CATALOGOS (HOJA VENDEDOR) ASIGNADO A LA SEDE ACTIVA
 */
function apiCrearVendedor(payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const nombre = String(payload.nombre || "").trim();
    const idSede = Number(payload.id_sede) || 1;
    if (!nombre) {
      return { exito: false, error: "Ingresa el nombre del vendedor." };
    }

    const ssCat = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_CATALOGOS);
    let sheetVen = ssCat.getSheetByName("VENDEDOR");
    if (!sheetVen) {
      sheetVen = ssCat.insertSheet("VENDEDOR");
      sheetVen.appendRow(["id_vent", "nombre", "id_sede"]);
    }

    const data = sheetVen.getDataRange().getValues();
    let maxId = 0;
    for (let i = 1; i < data.length; i++) {
      const idNum = Number(data[i][0]) || 0;
      if (idNum > maxId) maxId = idNum;
      const nomExist = String(data[i][1] || "").trim().toLowerCase();
      if (nomExist === nombre.toLowerCase()) {
        return { exito: false, error: "Ya existe un vendedor con el nombre '" + nombre + "'." };
      }
    }

    const nuevoId = maxId + 1;
    sheetVen.appendRow([nuevoId, nombre, idSede]);
    SpreadsheetApp.flush();

    const catalogos = _leerCatalogosExternos();
    return {
      exito: true,
      vendedor: { id: String(nuevoId), nombre: nombre, id_sede: String(idSede) },
      vendedores: catalogos.vendedores
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * 5C. CREAR NUEVA LOCACIÓN EN SS_CATALOGOS (HOJA LOCACION) CON SU REGIÓN
 */
function apiCrearLocacion(payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const nombre = String(payload.nombre || "").trim();
    const idRegion = String(payload.id_region || "1").trim();
    if (!nombre) {
      return { exito: false, error: "Ingresa el nombre de la locación." };
    }

    const ssCat = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_CATALOGOS);
    let sheetLoc = ssCat.getSheetByName("LOCACION");
    if (!sheetLoc) {
      sheetLoc = ssCat.insertSheet("LOCACION");
      sheetLoc.appendRow(["id_locacion", "nombre", "id_region", "foto"]);
    }

    const data = sheetLoc.getDataRange().getValues();
    let maxId = 0;
    for (let i = 1; i < data.length; i++) {
      const idNum = Number(data[i][0]) || 0;
      if (idNum > maxId) maxId = idNum;
      const nomExist = String(data[i][1] || "").trim().toLowerCase();
      if (nomExist === nombre.toLowerCase()) {
        return { exito: false, error: "Ya existe una locación con el nombre '" + nombre + "'." };
      }
    }

    const nuevoId = maxId + 1;
    sheetLoc.appendRow([nuevoId, nombre, Number(idRegion) || idRegion, ""]);
    SpreadsheetApp.flush();

    const catalogos = _leerCatalogosExternos();
    return {
      exito: true,
      locacion: { id: String(nuevoId), nombre: nombre, id_region: idRegion },
      locaciones: catalogos.locaciones
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * ============================================================================
 * 6. FLUJO COLABORATIVO DE VIAJES (IGUAL AL ERP ZUÑIGA):
 *    PASO A: Crear Cabecera del Viaje en Andén (EN_CARGA)
 *    PASO B: Subir / Bajar cosas al Camión entre varias personas (EN_CARGA)
 *    PASO C: Dar Salida al Camión (pasa a EN_RUTA; si es Evento entra a LOCACIONES)
 *    PASO D: Dar Entrada / Recibir en otra bodega o regreso de evento (COMPLETADO)
 * ============================================================================
 */
function apiCrearCabeceraViaje(payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
    _garantizarHojasOperacion(ssOp);
    const sheetViajes = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.VIAJES.NOMBRE);

    const tipoViaje = String(payload.tipo_viaje || "TRASLADO_BODEGA").trim().toUpperCase();
    const bodegaOrigen = String(payload.bodega_origen || "").trim().toUpperCase();
    const destino = String(payload.destino || "").trim();
    const vehiculo = String(payload.vehiculo || "").trim();
    const chofer = String(payload.chofer || "").trim();
    const encargadoOp = String(payload.encargado_operacion || "").trim();
    const idOdsGeneral = String(payload.id_ods_general || "").trim();
    const nomEvGeneral = String(payload.nombre_evento_general || "").trim();
    const fMontGeneral = _formatearFechaHora(payload.fecha_montaje_general);

    if (!bodegaOrigen || !destino || !vehiculo || !chofer) {
      return { exito: false, error: "Completa Bodega Origen, Destino, Unidad y Chofer." };
    }

    if (tipoViaje === "TRASLADO_BODEGA" && _obtenerBodegaBaseDeZona(bodegaOrigen) === _obtenerBodegaBaseDeZona(destino)) {
      return { exito: false, error: "No se puede realizar un traslado hacia la misma bodega (" + bodegaOrigen + ")." };
    }

    const numViaje = sheetViajes.getLastRow();
    const idViaje = "VJ-" + String(numViaje).padStart(4, "0");
    const ahora = _ahoraStr();

    sheetViajes.appendRow([
      idViaje,
      tipoViaje,
      bodegaOrigen,
      destino,
      idOdsGeneral,
      nomEvGeneral,
      fMontGeneral,
      vehiculo,
      chofer,
      "EN_CARGA",
      ahora,
      "",
      "",
      1,
      encargadoOp
    ]);

    const estadoOp = _leerEstadoOperativoCompleto(ssOp);
    return {
      exito: true,
      id_viaje: idViaje,
      zonas: estadoOp.zonas,
      viajes: estadoOp.viajes,
      historial: estadoOp.historial
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * PASO B.1: Subir artículos al camión mientras está en Andén (EN_CARGA)
 */
function apiSubirItemsAViaje(payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
    _garantizarHojasOperacion(ssOp);
    const sheetViajes = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.VIAJES.NOMBRE);
    const sheetDet = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.VIAJES_DETALLE.NOMBRE);
    const sheetZonas = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ZONAS.NOMBRE);
    const sheetHist = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.HISTORIAL.NOMBRE);

    const idViaje = String(payload.id_viaje || "").trim();
    const items = Array.isArray(payload.items) ? payload.items : [];
    const ahora = _ahoraStr();

    if (!idViaje || items.length === 0) {
      return { exito: false, error: "Selecciona al menos 1 artículo para subir al camión." };
    }

    const dViajes = sheetViajes.getDataRange().getValues();
    let infoViaje = null;
    for (let v = 1; v < dViajes.length; v++) {
      if (String(dViajes[v][0] || "").trim() === idViaje && dViajes[v][13] !== 0 && String(dViajes[v][13]) !== "0") {
        infoViaje = {
          tipo_viaje: String(dViajes[v][1] || "TRASLADO_BODEGA").trim().toUpperCase(),
          bodega_origen: String(dViajes[v][2] || "").trim().toUpperCase(),
          destino: String(dViajes[v][3] || "").trim(),
          id_ods_general: String(dViajes[v][4] || "").trim(),
          nombre_evento_general: String(dViajes[v][5] || "").trim(),
          fecha_montaje_general: _formatearFechaHora(dViajes[v][6]),
          vehiculo: String(dViajes[v][7] || "").trim(),
          chofer: String(dViajes[v][8] || "").trim(),
          estado: String(dViajes[v][9] || "EN_CARGA").trim().toUpperCase()
        };
        break;
      }
    }

    if (!infoViaje) {
      return { exito: false, error: "No se encontró el viaje " + idViaje };
    }
    if (infoViaje.estado !== "EN_CARGA" && infoViaje.estado !== "EN_RUTA") {
      return { exito: false, error: "Solo se pueden subir cosas cuando el viaje está en Andén o en Escala (En Ruta)." };
    }
    const estadoItemNuevo = infoViaje.estado === "EN_RUTA" ? "EN_RUTA" : "EN_CARGA";

    items.forEach(function (it) {
      const cant = Number(it.cantidad) || 0;
      if (!it.codigo_art || cant <= 0) return;

      const idOdsItem = String(it.id_ods || infoViaje.id_ods_general || "").trim();
      const nomEvItem = String(it.nombre_evento || infoViaje.nombre_evento_general || "").trim();
      const locItem = infoViaje.tipo_viaje === "ENVIO_EVENTO" ? infoViaje.destino : String(it.locacion_nombre || "").trim();
      const fMontItem = _formatearFechaHora(it.fecha_montaje || infoViaje.fecha_montaje_general);
      const tipoArt = String(it.tipo_art || "MOBILIARIO").trim();

      const zonaOrigenItem = it.zona_origen
        ? String(it.zona_origen).trim().toUpperCase()
        : (infoViaje.bodega_origen === "BONFIL" ? _resolverZonaBonfilPorTipo(tipoArt, "") : infoViaje.bodega_origen);

      let zonaDestinoItem = infoViaje.destino;
      if (infoViaje.tipo_viaje === "TRASLADO_BODEGA") {
        zonaDestinoItem = infoViaje.destino === "BONFIL"
          ? _resolverZonaBonfilPorTipo(tipoArt, it.zona_destino)
          : infoViaje.destino;
      } else {
        zonaDestinoItem = "LOCACIONES";
      }

      // Descontar de la Zona de Alistamiento Origen al subirlo al camión (salvo si es un EXTRA libre que no proviene de stock de zona)
      if (!it.es_extra) {
        _modificarStockZona(sheetZonas, {
          zona: zonaOrigenItem,
          codigo_art: it.codigo_art,
          nombre_art: it.nombre_art,
          tipo_art: tipoArt,
          id_ods: idOdsItem,
          fecha_montaje: fMontItem,
          locacion_nombre: locItem,
          nombre_evento: nomEvItem,
          delta: -cant
        });
      }

      const obsItem = String(it.observaciones || it.novedad || "").trim();
      const idDet = idViaje + "-D" + new Date().getTime() + "-" + Math.floor(Math.random() * 900 + 100);
      sheetDet.appendRow([
        idDet,
        idViaje,
        it.codigo_art,
        it.nombre_art,
        tipoArt,
        zonaOrigenItem,
        zonaDestinoItem,
        idOdsItem,
        nomEvItem,
        locItem,
        fMontItem,
        cant,
        0,
        0,
        obsItem,
        estadoItemNuevo,
        1,
        String(it.id_hoja || "").trim()
      ]);

      _registrarHistorial(sheetHist, {
        fecha_hora: ahora,
        id_viaje: idViaje,
        tipo_movimiento: "CARGA_ANDEN",
        bodega_origen: infoViaje.bodega_origen,
        zona_origen: zonaOrigenItem,
        bodega_destino: infoViaje.tipo_viaje === "ENVIO_EVENTO" ? "LOCACIONES" : infoViaje.destino,
        zona_destino: zonaDestinoItem,
        id_ods: idOdsItem,
        nombre_evento: nomEvItem,
        locacion_nombre: locItem,
        vendedor_nombre: it.vendedor_nombre || "",
        fecha_ods: fMontItem,
        codigo_art: it.codigo_art,
        nombre_art: it.nombre_art,
        cantidad: cant,
        vehiculo: infoViaje.vehiculo,
        chofer: infoViaje.chofer,
        novedad: "",
        resumen_texto: "ODS " + idOdsItem + " x " + cant + " (" + it.nombre_art + ") se subió al camión " + idViaje + " en Andén (" + zonaOrigenItem + ")"
      });
    });

    const estadoOp = _leerEstadoOperativoCompleto(ssOp);
    return {
      exito: true,
      zonas: estadoOp.zonas,
      viajes: estadoOp.viajes,
      historial: estadoOp.historial
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * PASO B.2: Bajar un artículo del camión mientras sigue en Andén (EN_CARGA)
 */
function apiBajarItemDeViaje(idViaje, idDet) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
    _garantizarHojasOperacion(ssOp);
    const sheetDet = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.VIAJES_DETALLE.NOMBRE);
    const sheetZonas = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ZONAS.NOMBRE);

    const dDet = sheetDet.getDataRange().getValues();
    for (let d = 1; d < dDet.length; d++) {
      const rd = dDet[d];
      if (String(rd[0] || "").trim() === String(idDet).trim() && String(rd[1] || "").trim() === String(idViaje).trim() && rd[16] !== 0) {
        const codArt = String(rd[2] || "").trim();
        const nomArt = String(rd[3] || "").trim();
        const tipoArt = String(rd[4] || "").trim();
        const zonaOrigen = String(rd[5] || "").trim();
        const idOds = String(rd[7] || "").trim();
        const nomEv = String(rd[8] || "").trim();
        const locNom = String(rd[9] || "").trim();
        const fMont = _formatearFechaHora(rd[10]);
        const cantEnv = Number(rd[11]) || 0;

        // Devolver a la Zona de Alistamiento Origen (salvo si fue un EXTRA sin código de catálogo)
        if (codArt !== "EXTRA" && codArt !== "S/C") {
          _modificarStockZona(sheetZonas, {
            zona: zonaOrigen,
            codigo_art: codArt,
            nombre_art: nomArt,
            tipo_art: tipoArt,
            id_ods: idOds,
            fecha_montaje: fMont,
            locacion_nombre: locNom,
            nombre_evento: nomEv,
            delta: cantEnv
          });
        }

        sheetDet.getRange(d + 1, 16).setValue("BAJADO_ANDEN");
        sheetDet.getRange(d + 1, 17).setValue(0);
        break;
      }
    }

    const estadoOp = _leerEstadoOperativoCompleto(ssOp);
    return {
      exito: true,
      zonas: estadoOp.zonas,
      viajes: estadoOp.viajes,
      historial: estadoOp.historial
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * PASO C: DAR SALIDA AL CAMIÓN (Pasa de EN_CARGA -> EN_RUTA)
 */
function apiDarSalidaViaje(idViaje, usuarioNombre) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
    _garantizarHojasOperacion(ssOp);
    const sheetViajes = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.VIAJES.NOMBRE);
    const sheetDet = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.VIAJES_DETALLE.NOMBRE);
    const sheetZonas = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ZONAS.NOMBRE);
    const sheetHist = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.HISTORIAL.NOMBRE);

    const target = String(idViaje || "").trim();
    const ahora = _ahoraStr();

    const dViajes = sheetViajes.getDataRange().getValues();
    let filaViaje = -1;
    let infoViaje = null;

    for (let v = 1; v < dViajes.length; v++) {
      if (String(dViajes[v][0] || "").trim() === target && dViajes[v][13] !== 0 && String(dViajes[v][13]) !== "0") {
        filaViaje = v + 1;
        infoViaje = {
          tipo_viaje: String(dViajes[v][1] || "TRASLADO_BODEGA").trim().toUpperCase(),
          bodega_origen: String(dViajes[v][2] || "").trim(),
          destino: String(dViajes[v][3] || "").trim(),
          vehiculo: String(dViajes[v][7] || "").trim(),
          chofer: String(dViajes[v][8] || "").trim(),
          estado: String(dViajes[v][9] || "EN_CARGA").trim().toUpperCase()
        };
        break;
      }
    }

    if (filaViaje === -1 || !infoViaje) {
      return { exito: false, error: "No se encontró el viaje " + target };
    }
    if (infoViaje.estado !== "EN_CARGA") {
      return { exito: false, error: "Este viaje ya fue despachado a ruta." };
    }

    const dDet = sheetDet.getDataRange().getValues();
    let totalItemsCargados = 0;

    for (let d = 1; d < dDet.length; d++) {
      const rd = dDet[d];
      if (String(rd[1] || "").trim() !== target || rd[16] === 0 || String(rd[16]) === "0") continue;
      totalItemsCargados++;

      const codArt = String(rd[2] || "").trim();
      const nomArt = String(rd[3] || "").trim();
      const tipoArt = String(rd[4] || "").trim();
      const zonaOrigen = String(rd[5] || "").trim();
      const zonaDestino = String(rd[6] || "").trim();
      const idOds = String(rd[7] || "").trim();
      const nomEv = String(rd[8] || "").trim();
      const locNom = String(rd[9] || "").trim();
      const fMont = _formatearFechaHora(rd[10]);
      const cantEnv = Number(rd[11]) || 0;

      const esEnvioEvento = infoViaje.tipo_viaje === "ENVIO_EVENTO";
      sheetDet.getRange(d + 1, 16).setValue(esEnvioEvento ? "ENTREGADO_LOCACION" : "EN_RUTA");

      // Si es ENVIO_EVENTO, al salir se descarga automáticamente en LOCACIONES (salvo EXTRA fuera de inventario)
      if (esEnvioEvento && codArt.toUpperCase() !== "EXTRA" && codArt.toUpperCase() !== "S/C") {
        _modificarStockZona(sheetZonas, {
          zona: "LOCACIONES",
          codigo_art: codArt,
          nombre_art: nomArt,
          tipo_art: tipoArt,
          id_ods: idOds,
          fecha_montaje: fMont,
          locacion_nombre: infoViaje.destino,
          nombre_evento: nomEv,
          delta: cantEnv
        });
      }

      const textoHist = esEnvioEvento
        ? ("🏨 ODS " + idOds + " x " + cantEnv + " (" + nomArt + ") salió de " + zonaOrigen + " y quedó entregado en locación " + infoViaje.destino)
        : ("🚚 ODS " + idOds + " x " + cantEnv + " (" + nomArt + ") salió en vehículo (bodega móvil) de " + zonaOrigen + " rumbo a " + zonaDestino);

      _registrarHistorial(sheetHist, {
        fecha_hora: ahora,
        id_viaje: target,
        tipo_movimiento: infoViaje.tipo_viaje === "ENVIO_EVENTO" ? "ENVIO_A_EVENTO" : "SALIDA_TRASLADO",
        bodega_origen: infoViaje.bodega_origen,
        zona_origen: zonaOrigen,
        bodega_destino: infoViaje.tipo_viaje === "ENVIO_EVENTO" ? "LOCACIONES" : infoViaje.destino,
        zona_destino: zonaDestino,
        id_ods: idOds,
        nombre_evento: nomEv,
        locacion_nombre: locNom || infoViaje.destino,
        vendedor_nombre: "",
        fecha_ods: fMont,
        codigo_art: codArt,
        nombre_art: nomArt,
        cantidad: cantEnv,
        vehiculo: infoViaje.vehiculo,
        chofer: infoViaje.chofer,
        novedad: "",
        resumen_texto: textoHist
      });
    }

    if (totalItemsCargados === 0) {
      return { exito: false, error: "El camión está vacío. Súbele al menos 1 artículo desde tu Zona de Alistamiento antes de darle salida." };
    }

    // Si el viaje es A EVENTO / HOTEL, se descarga automáticamente en la locación al darle salida y el camión queda libre (COMPLETADO)
    if (infoViaje.tipo_viaje === "ENVIO_EVENTO") {
      sheetViajes.getRange(filaViaje, 10).setValue("COMPLETADO");
      sheetViajes.getRange(filaViaje, 11).setValue(ahora);
      sheetViajes.getRange(filaViaje, 12).setValue(ahora);
      sheetViajes.getRange(filaViaje, 13).setValue("Entregado automáticamente en locación: " + infoViaje.destino);
      _actualizarEstadoHojasDeViaje(ssOp, target, "ENTREGADA", false);
    } else {
      sheetViajes.getRange(filaViaje, 10).setValue("EN_RUTA");
      sheetViajes.getRange(filaViaje, 11).setValue(ahora);
    }

    const estadoOp = _leerEstadoOperativoCompleto(ssOp);
    return {
      exito: true,
      entregado_en_locacion: infoViaje.tipo_viaje === "ENVIO_EVENTO",
      zonas: estadoOp.zonas,
      viajes: estadoOp.viajes,
      historial: estadoOp.historial,
      hojas_salida: estadoOp.hojas_salida
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * Compatibilidad directa (si se envía viaje con items de un solo golpe)
 */
function apiCrearViaje(payload) {
  const resCab = apiCrearCabeceraViaje(payload);
  if (!resCab || !resCab.exito) return resCab;
  if (Array.isArray(payload.items) && payload.items.length > 0) {
    apiSubirItemsAViaje({ id_viaje: resCab.id_viaje, items: payload.items });
  }
  const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
  const estadoOp = _leerEstadoOperativoCompleto(ssOp);
  return {
    exito: true,
    id_viaje: resCab.id_viaje,
    zonas: estadoOp.zonas,
    viajes: estadoOp.viajes,
    historial: estadoOp.historial
  };
}

/**
 * 7. TOMAR ARTÍCULOS DE UN VEHÍCULO EN RUTA (BODEGA MÓVIL — DESCARGA PARCIAL O TOTAL HACIA ZONA DE ALISTAMIENTO PROPIA)
 */
function apiCompletarViaje(payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
    _garantizarHojasOperacion(ssOp);
    const sheetViajes = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.VIAJES.NOMBRE);
    const sheetDet = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.VIAJES_DETALLE.NOMBRE);
    const sheetZonas = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ZONAS.NOMBRE);
    const sheetHist = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.HISTORIAL.NOMBRE);

    const idViaje = String(payload.id_viaje || "").trim();
    const zonaDestinoSeleccionada = String(payload.zona_destino || "").trim().toUpperCase();
    const obsGeneral = String(payload.observaciones_cierre || "").trim();
    const itemsRecibidos = payload.items_recibidos || {};
    const ahora = _ahoraStr();

    const dViajes = sheetViajes.getDataRange().getValues();
    let filaViaje = -1;
    let infoViaje = null;

    for (let v = 1; v < dViajes.length; v++) {
      if (String(dViajes[v][0] || "").trim() === idViaje && dViajes[v][13] !== 0 && String(dViajes[v][13]) !== "0") {
        filaViaje = v + 1;
        infoViaje = {
          tipo_viaje: String(dViajes[v][1] || "TRASLADO_BODEGA").trim().toUpperCase(),
          bodega_origen: String(dViajes[v][2] || "").trim(),
          destino: String(dViajes[v][3] || "").trim(),
          vehiculo: String(dViajes[v][7] || "").trim(),
          chofer: String(dViajes[v][8] || "").trim(),
          estado: String(dViajes[v][9] || "").trim().toUpperCase()
        };
        break;
      }
    }

    if (filaViaje === -1 || !infoViaje) {
      return { exito: false, error: "No se encontró el viaje " + idViaje };
    }
    if (infoViaje.estado === "COMPLETADO") {
      return { exito: false, error: "Este vehículo ya fue descargado por completo." };
    }

    const dDet = sheetDet.getDataRange().getValues();
    let piezasRestantesEnVehiculo = 0;
    let piezasDescargadasEnEstaAccion = 0;

    for (let d = 1; d < dDet.length; d++) {
      const rd = dDet[d];
      if (String(rd[1] || "").trim() !== idViaje || rd[16] === 0 || String(rd[16]) === "0") continue;

      const idDet = String(rd[0] || "").trim();
      const codArt = String(rd[2] || "").trim();
      const nomArt = String(rd[3] || "").trim();
      const tipoArt = String(rd[4] || "MOBILIARIO").trim();
      const zonaOrigen = String(rd[5] || "").trim();
      const zonaDestinoDefault = String(rd[6] || "").trim();
      const idOds = String(rd[7] || "").trim();
      const nomEv = String(rd[8] || "").trim();
      const locNom = String(rd[9] || "").trim();
      const fMont = _formatearFechaHora(rd[10]);
      const cantEnCamion = Number(rd[11]) || 0;

      if (cantEnCamion <= 0) continue;

      const ajuste = itemsRecibidos[idDet];
      if (!ajuste) {
        piezasRestantesEnVehiculo += cantEnCamion;
        continue;
      }

      const cantTomada = ajuste.cant_recibida !== undefined
        ? Math.min(cantEnCamion, Math.max(0, Number(ajuste.cant_recibida) || 0))
        : 0;
      const novedadItem = String(ajuste.novedad || "").trim();
      const zonaFinalItem = String(ajuste.zona_destino || zonaDestinoSeleccionada || zonaDestinoDefault || infoViaje.destino).trim().toUpperCase();
      const bodegaFinalItem = _obtenerBodegaBaseDeZona(zonaFinalItem);

      if (cantTomada <= 0 && !novedadItem) {
        piezasRestantesEnVehiculo += cantEnCamion;
        continue;
      }

      piezasDescargadasEnEstaAccion += cantTomada;
      const cantRestanteItem = Math.max(0, cantEnCamion - cantTomada);

      if (cantTomada > 0) {
        const esExtraItem = (codArt.toUpperCase() === "EXTRA" || codArt.toUpperCase() === "S/C");
        if (!esExtraItem) {
          _modificarStockZona(sheetZonas, {
            zona: zonaFinalItem,
            codigo_art: codArt,
            nombre_art: nomArt,
            tipo_art: tipoArt,
            id_ods: idOds,
            fecha_montaje: fMont,
            locacion_nombre: locNom,
            nombre_evento: nomEv,
            delta: cantTomada
          });
        }

        const txtRec = (esExtraItem ? "📦 [EXTRA] " : "📥 ") + "ODS " + idOds + " x " + cantTomada + " (" + nomArt + ") se bajó del vehículo " + infoViaje.vehiculo + " (" + idViaje + ") hacia " + zonaFinalItem + (novedadItem ? (" [Novedad: " + novedadItem + "]") : "");
        _registrarHistorial(sheetHist, {
          fecha_hora: ahora,
          id_viaje: idViaje,
          tipo_movimiento: "DESCARGA_VEHICULO_A_ZONA",
          bodega_origen: infoViaje.bodega_origen,
          zona_origen: zonaOrigen,
          bodega_destino: bodegaFinalItem,
          zona_destino: zonaFinalItem,
          id_ods: idOds,
          nombre_evento: nomEv,
          locacion_nombre: locNom,
          vendedor_nombre: "",
          fecha_ods: fMont,
          codigo_art: codArt,
          nombre_art: nomArt,
          cantidad: cantTomada,
          vehiculo: infoViaje.vehiculo,
          chofer: infoViaje.chofer,
          novedad: novedadItem,
          resumen_texto: txtRec
        });
      }

      if (novedadItem) {
        _registrarHistorial(sheetHist, {
          fecha_hora: ahora,
          id_viaje: idViaje,
          tipo_movimiento: "NOVEDAD_FALTANTE",
          bodega_origen: infoViaje.bodega_origen,
          zona_origen: zonaOrigen,
          bodega_destino: bodegaFinalItem,
          zona_destino: zonaFinalItem,
          id_ods: idOds,
          nombre_evento: nomEv,
          locacion_nombre: locNom,
          vendedor_nombre: "",
          fecha_ods: fMont,
          codigo_art: codArt,
          nombre_art: nomArt,
          cantidad: cantTomada,
          vehiculo: infoViaje.vehiculo,
          chofer: infoViaje.chofer,
          novedad: novedadItem,
          resumen_texto: "⚠️ ODS " + idOds + " (" + nomArt + ") en " + idViaje + ": " + novedadItem
        });
      }

      if (cantRestanteItem > 0) {
        // Descarga parcial: el resto del artículo sigue arriba del vehículo (bodega móvil)
        sheetDet.getRange(d + 1, 12).setValue(cantRestanteItem);
        sheetDet.getRange(d + 1, 13).setValue(0);
        if (novedadItem) sheetDet.getRange(d + 1, 15).setValue(novedadItem);
        piezasRestantesEnVehiculo += cantRestanteItem;
      } else {
        // Se bajó el total de este renglón
        sheetDet.getRange(d + 1, 7).setValue(zonaFinalItem);
        sheetDet.getRange(d + 1, 13).setValue(cantTomada);
        sheetDet.getRange(d + 1, 15).setValue(novedadItem);
        sheetDet.getRange(d + 1, 16).setValue("DESCARGADO");
        sheetDet.getRange(d + 1, 17).setValue(0);
      }
    }

    if (piezasDescargadasEnEstaAccion === 0) {
      return { exito: false, error: "Indica al menos 1 pieza a bajar del vehículo hacia tu Zona de Alistamiento." };
    }

    if (piezasRestantesEnVehiculo === 0) {
      sheetViajes.getRange(filaViaje, 10).setValue("COMPLETADO");
      sheetViajes.getRange(filaViaje, 12).setValue(ahora);
      if (obsGeneral) sheetViajes.getRange(filaViaje, 13).setValue(obsGeneral);
      _actualizarEstadoHojasDeViaje(ssOp, idViaje, "ENTREGADA", false);
    } else if (obsGeneral) {
      sheetViajes.getRange(filaViaje, 13).setValue(obsGeneral);
    }

    const estadoOp = _leerEstadoOperativoCompleto(ssOp);
    return {
      exito: true,
      viaje_completado: piezasRestantesEnVehiculo === 0,
      piezas_restantes: piezasRestantesEnVehiculo,
      zonas: estadoOp.zonas,
      viajes: estadoOp.viajes,
      historial: estadoOp.historial,
      hojas_salida: estadoOp.hojas_salida
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * 7B. CREAR REPORTE DE VIAJE (RECIBIR DE LOCACIÓN / HOTELES HACIA MI ZONA DE ALISTAMIENTO)
 *     Solo permite recibir artículos que estén actualmente en la zona LOCACIONES,
 *     sin importar si el chofer los trajo de 1 hotel o de varios hoteles.
 */
function apiCrearReporteViajeLocacion(payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
    _garantizarHojasOperacion(ssOp);
    const sheetViajes = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.VIAJES.NOMBRE);
    const sheetDet = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.VIAJES_DETALLE.NOMBRE);
    const sheetZonas = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ZONAS.NOMBRE);
    const sheetHist = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.HISTORIAL.NOMBRE);

    const vehiculo = String(payload.vehiculo || "").trim();
    const chofer = String(payload.chofer || "").trim();
    const zonaDestino = String(payload.zona_destino || "").trim().toUpperCase();
    const bodegaDestino = _obtenerBodegaBaseDeZona(zonaDestino);
    const observaciones = String(payload.observaciones || "").trim();
    const items = Array.isArray(payload.items) ? payload.items : [];
    const ahora = _ahoraStr();

    if (!vehiculo || !chofer || !zonaDestino) {
      return { exito: false, error: "Selecciona Unidad/Vehículo, Chofer y tu Zona de Alistamiento destino." };
    }
    if (items.length === 0) {
      return { exito: false, error: "Selecciona al menos un artículo de LOCACIONES que haya traído el chofer." };
    }

    const numViaje = sheetViajes.getLastRow();
    const idViaje = "RV-" + String(numViaje).padStart(4, "0");

    // Recolectar hoteles de los que trajo carga en este reporte
    const hotelesSet = {};
    items.forEach(function(it) {
      if (it.locacion_nombre) hotelesSet[String(it.locacion_nombre).trim()] = true;
    });
    const origenHotelesTxt = Object.keys(hotelesSet).length > 0
      ? ("LOCACIONES (" + Object.keys(hotelesSet).join(", ") + ")")
      : "LOCACIONES";

    sheetViajes.appendRow([
      idViaje,
      "REPORTE_LOCACION",
      origenHotelesTxt,
      zonaDestino,
      "",
      "Reporte de Recepción desde Locación",
      ahora,
      vehiculo,
      chofer,
      "COMPLETADO",
      ahora,
      ahora,
      observaciones || ("Recibido en " + zonaDestino + " desde " + origenHotelesTxt),
      1
    ]);

    items.forEach(function(it) {
      const cantRec = Math.max(0, Number(it.cantidad) || 0);
      if (!it.codigo_art || cantRec <= 0) return;

      const codArt = String(it.codigo_art).trim();
      const nomArt = String(it.nombre_art || "").trim();
      const tipoArt = String(it.tipo_art || "MOBILIARIO").trim();
      const idOds = String(it.id_ods || "").trim();
      const nomEv = String(it.nombre_evento || "").trim();
      const locNom = String(it.locacion_nombre || "").trim();
      const fMont = _formatearFechaHora(it.fecha_montaje);
      const novedadItem = String(it.novedad || "").trim();

      // 1. Descontar de la zona LOCACIONES
      _modificarStockZona(sheetZonas, {
        zona: "LOCACIONES",
        codigo_art: codArt,
        nombre_art: nomArt,
        tipo_art: tipoArt,
        id_ods: idOds,
        fecha_montaje: fMont,
        locacion_nombre: locNom,
        nombre_evento: nomEv,
        delta: -cantRec
      });

      // 2. Ingresar a la Zona de Alistamiento propia del encargado que recibe
      _modificarStockZona(sheetZonas, {
        zona: zonaDestino,
        codigo_art: codArt,
        nombre_art: nomArt,
        tipo_art: tipoArt,
        id_ods: idOds,
        fecha_montaje: fMont,
        locacion_nombre: locNom,
        nombre_evento: nomEv,
        delta: cantRec
      });

      const idDet = idViaje + "-D" + new Date().getTime() + "-" + Math.floor(Math.random() * 900 + 100);
      sheetDet.appendRow([
        idDet,
        idViaje,
        codArt,
        nomArt,
        tipoArt,
        "LOCACIONES (" + (locNom || "Hotel") + ")",
        zonaDestino,
        idOds,
        nomEv,
        locNom,
        fMont,
        cantRec,
        cantRec,
        0,
        novedadItem,
        novedadItem ? "CON_NOVEDAD" : "COMPLETO",
        1
      ]);

      const txtHist = "📋 Reporte " + idViaje + ": ODS " + idOds + " x " + cantRec + " (" + nomArt + ") recibido de locación " + (locNom || "Hotel") + " hacia zona " + zonaDestino + " (Chofer: " + chofer + ")" + (novedadItem ? (" [Novedad: " + novedadItem + "]") : "");
      _registrarHistorial(sheetHist, {
        fecha_hora: ahora,
        id_viaje: idViaje,
        tipo_movimiento: "REPORTE_RECEPCION_LOCACION",
        bodega_origen: "LOCACIONES",
        zona_origen: locNom || "LOCACIONES",
        bodega_destino: bodegaDestino,
        zona_destino: zonaDestino,
        id_ods: idOds,
        nombre_evento: nomEv,
        locacion_nombre: locNom,
        vendedor_nombre: "",
        fecha_ods: fMont,
        codigo_art: codArt,
        nombre_art: nomArt,
        cantidad: cantRec,
        vehiculo: vehiculo,
        chofer: chofer,
        novedad: novedadItem,
        resumen_texto: txtHist
      });
    });

    const estadoOp = _leerEstadoOperativoCompleto(ssOp);
    return {
      exito: true,
      id_viaje: idViaje,
      zonas: estadoOp.zonas,
      viajes: estadoOp.viajes,
      historial: estadoOp.historial
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * 8. CANCELAR UN VIAJE (EN ANDÉN O EN RUTA) -> REVIERTE STOCK A ORIGEN
 */
function apiCancelarViaje(idViaje, motivo) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
    _garantizarHojasOperacion(ssOp);
    const sheetViajes = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.VIAJES.NOMBRE);
    const sheetDet = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.VIAJES_DETALLE.NOMBRE);
    const sheetZonas = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ZONAS.NOMBRE);
    const sheetHist = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.HISTORIAL.NOMBRE);

    const target = String(idViaje || "").trim();
    const ahora = _ahoraStr();

    const dViajes = sheetViajes.getDataRange().getValues();
    let filaViaje = -1;
    let infoViaje = null;
    for (let v = 1; v < dViajes.length; v++) {
      if (String(dViajes[v][0] || "").trim() === target && dViajes[v][13] !== 0 && String(dViajes[v][13]) !== "0") {
        filaViaje = v + 1;
        infoViaje = {
          tipo_viaje: String(dViajes[v][1] || "").trim().toUpperCase(),
          bodega_origen: String(dViajes[v][2] || "").trim(),
          destino: String(dViajes[v][3] || "").trim(),
          estado: String(dViajes[v][9] || "EN_CARGA").trim().toUpperCase()
        };
        break;
      }
    }

    if (filaViaje === -1 || !infoViaje) {
      return { exito: false, error: "Viaje no encontrado." };
    }

    const dDet = sheetDet.getDataRange().getValues();
    for (let d = 1; d < dDet.length; d++) {
      const rd = dDet[d];
      if (String(rd[1] || "").trim() !== target || rd[16] === 0 || String(rd[16]) === "0") continue;

      const codArt = String(rd[2] || "").trim();
      const nomArt = String(rd[3] || "").trim();
      const tipoArt = String(rd[4] || "").trim();
      const zonaOrigen = String(rd[5] || "").trim();
      const idOds = String(rd[7] || "").trim();
      const nomEv = String(rd[8] || "").trim();
      const locNom = String(rd[9] || "").trim();
      const fMont = _formatearFechaHora(rd[10]);
      const cantEnv = Number(rd[11]) || 0;

      // Devolver a la zona origen (salvo EXTRA fuera de inventario)
      if (codArt.toUpperCase() !== "EXTRA" && codArt.toUpperCase() !== "S/C") {
        _modificarStockZona(sheetZonas, {
          zona: zonaOrigen,
          codigo_art: codArt,
          nombre_art: nomArt,
          tipo_art: tipoArt,
          id_ods: idOds,
          fecha_montaje: fMont,
          locacion_nombre: locNom,
          nombre_evento: nomEv,
          delta: cantEnv
        });

        // Si ya estaba EN_RUTA y era ENVIO_EVENTO, quitar de LOCACIONES
        if ((infoViaje.estado === "EN_RUTA" || infoViaje.estado === "EN_CURSO") && infoViaje.tipo_viaje === "ENVIO_EVENTO") {
          _modificarStockZona(sheetZonas, {
            zona: "LOCACIONES",
            codigo_art: codArt,
            nombre_art: nomArt,
            tipo_art: tipoArt,
            id_ods: idOds,
            fecha_montaje: fMont,
            locacion_nombre: infoViaje.destino,
            nombre_evento: nomEv,
            delta: -cantEnv
          });
        }
      }

      sheetDet.getRange(d + 1, 16).setValue("CANCELADO");
      sheetDet.getRange(d + 1, 17).setValue(0);
    }

    sheetViajes.getRange(filaViaje, 10).setValue("CANCELADO");
    sheetViajes.getRange(filaViaje, 12).setValue(ahora);
    sheetViajes.getRange(filaViaje, 13).setValue(String(motivo || "Viaje cancelado"));
    _actualizarEstadoHojasDeViaje(ssOp, target, "PREPARADA", true);

    _registrarHistorial(sheetHist, {
      fecha_hora: ahora,
      id_viaje: target,
      tipo_movimiento: "VIAJE_CANCELADO",
      bodega_origen: infoViaje.bodega_origen,
      zona_origen: infoViaje.bodega_origen,
      bodega_destino: infoViaje.destino,
      zona_destino: infoViaje.destino,
      id_ods: "",
      nombre_evento: "",
      locacion_nombre: "",
      vendedor_nombre: "",
      fecha_ods: "",
      codigo_art: "",
      nombre_art: "",
      cantidad: 0,
      vehiculo: "",
      chofer: "",
      novedad: motivo || "Cancelado",
      resumen_texto: "🚫 Viaje " + target + " cancelado (artículos devueltos a " + infoViaje.bodega_origen + ")"
    });

    const estadoOp = _leerEstadoOperativoCompleto(ssOp);
    return {
      exito: true,
      zonas: estadoOp.zonas,
      viajes: estadoOp.viajes,
      historial: estadoOp.historial,
      hojas_salida: estadoOp.hojas_salida
    };
  } finally {
    lock.releaseLock();
  }
}

/**
 * 9. COMPATIBILIDAD DIRECTA PARA CONSULTA DE ETIQUETA INDIVIDUAL
 */
function apiObtenerDatosEtiqueta(ods, cop) {
  const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
  const ssInv = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_INVENTARIO);
  _garantizarHojasOperacion(ssOp);

  const idOds = String(ods || "").trim();
  const idCop = String(cop || "").trim().toUpperCase();

  let locacion = "SIN LOCACIÓN";
  let fechaEvento = _hoyIso();

  const sheetOds = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ODS.NOMBRE);
  if (sheetOds && sheetOds.getLastRow() > 1) {
    const dOds = sheetOds.getDataRange().getValues();
    for (let i = 1; i < dOds.length; i++) {
      if (String(dOds[i][0] || "").trim() === idOds) {
        locacion = String(dOds[i][5] || "SIN LOCACIÓN").trim();
        fechaEvento = _formatearFechaHora(dOds[i][6]).substring(0, 10);
        break;
      }
    }
  }

  let nombreArticulo = "ARTÍCULO " + idCop;
  const sheetInv = ssInv.getSheetByName("INVENTARIO");
  if (sheetInv && sheetInv.getLastRow() >= 4) {
    const dInv = sheetInv.getDataRange().getValues();
    for (let r = 3; r < dInv.length; r++) {
      if (String(dInv[r][1] || "").trim().toUpperCase() === idCop) {
        nombreArticulo = String(dInv[r][2] || "").trim();
        break;
      }
    }
  }

  return {
    success: true,
    data: {
      ods: idOds,
      cop: idCop,
      locacion: locacion,
      fechaEvento: fechaEvento,
      nombreArticulo: nombreArticulo
    }
  };
}

/**
 * ============================================================================
 * 10. KARDEX DE ARTÍCULO (FASE 1: INVENTARIO GENERAL + FOTOS COLUMNA U + PIN)
 * ============================================================================
 */
function _extraerDriveIdFoto(rawFoto) {
  const s = String(rawFoto || "").trim();
  if (!s || s === "-") return "";
  if (s.indexOf("http") === 0) {
    const m = s.match(/[-\w]{25,}/);
    if (m && (s.indexOf("drive.google.com") !== -1 || s.indexOf("docs.google.com") !== -1 || s.indexOf("googleusercontent.com") !== -1)) {
      return m[0];
    }
    return "";
  }
  if (/^[-\w]{20,}$/.test(s)) {
    return s;
  }
  return "";
}

function _normalizarUrlFotoKardexHD(rawFoto) {
  const s = String(rawFoto || "").trim();
  if (!s || s === "-") return "";
  const id = _extraerDriveIdFoto(s);
  if (id) {
    return "https:" + "/" + "/lh3.googleusercontent.com/d/" + id + "=w1000";
  }
  if (s.indexOf("http") === 0) return s;
  return "";
}

function _bytesAHexKardex(bytes) {
  let hex = "";
  for (let i = 0; i < bytes.length; i++) {
    const b = (bytes[i] < 0 ? bytes[i] + 256 : bytes[i]).toString(16);
    hex += (b.length === 1 ? "0" + b : b);
  }
  return hex;
}

function _compararTiempoConstanteKardex(strA, strB) {
  const a = String(strA || "");
  const b = String(strB || "");
  const maxLen = Math.max(a.length, b.length, 64);
  let diff = a.length ^ b.length;
  for (let i = 0; i < maxLen; i++) {
    const cA = i < a.length ? a.charCodeAt(i) : 0;
    const cB = i < b.length ? b.charCodeAt(i) : 0;
    diff |= (cA ^ cB);
  }
  return diff === 0;
}

function _verificarPinKardexServidor(pinIngresado) {
  const cache = CacheService.getScriptCache();
  if (cache.get("kardex_pin_lock")) {
    return {
      valido: false,
      bloqueado: true,
      error: "Demasiados intentos fallidos. Por seguridad, la subida de fotos está bloqueada por 15 minutos."
    };
  }

  const pinStr = String(pinIngresado || "").trim();
  const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, pinStr, Utilities.Charset.UTF_8);
  const hashIngresado = _bytesAHexKardex(digest);

  const props = PropertiesService.getScriptProperties();
  const hashEsperado = props.getProperty("KARDEX_FOTO_PIN_HASH") || EYS_CONFIG.KARDEX_SECURITY.PIN_HASH_DEFAULT;

  if (!_compararTiempoConstanteKardex(hashIngresado, hashEsperado)) {
    const fallos = parseInt(cache.get("kardex_pin_fail") || "0", 10) + 1;
    cache.put("kardex_pin_fail", String(fallos), EYS_CONFIG.KARDEX_SECURITY.LOCKOUT_SECONDS);
    if (fallos >= EYS_CONFIG.KARDEX_SECURITY.MAX_FAILED_ATTEMPTS) {
      cache.put("kardex_pin_lock", "1", EYS_CONFIG.KARDEX_SECURITY.LOCKOUT_SECONDS);
    }
    return {
      valido: false,
      bloqueado: fallos >= EYS_CONFIG.KARDEX_SECURITY.MAX_FAILED_ATTEMPTS,
      error: "PIN de seguridad incorrecto."
    };
  }

  cache.remove("kardex_pin_fail");
  cache.remove("kardex_pin_lock");
  return { valido: true, bloqueado: false };
}

function _validarMagicBytesImagenKardex(bytes) {
  if (!bytes || bytes.length < 12) {
    return { valido: false, error: "Archivo de imagen inválido o vacío." };
  }
  if (bytes.length > EYS_CONFIG.KARDEX_SECURITY.MAX_IMAGE_BYTES) {
    return { valido: false, error: "La imagen supera el límite máximo permitido de 3 MB." };
  }

  const b0 = bytes[0] < 0 ? bytes[0] + 256 : bytes[0];
  const b1 = bytes[1] < 0 ? bytes[1] + 256 : bytes[1];
  const b2 = bytes[2] < 0 ? bytes[2] + 256 : bytes[2];
  const b3 = bytes[3] < 0 ? bytes[3] + 256 : bytes[3];

  if (b0 === 0x89 && b1 === 0x50 && b2 === 0x4E && b3 === 0x47) {
    return { valido: true, mime: "image/png", ext: ".png" };
  }
  const b8 = bytes[8] < 0 ? bytes[8] + 256 : bytes[8];
  const b9 = bytes[9] < 0 ? bytes[9] + 256 : bytes[9];
  const b10 = bytes[10] < 0 ? bytes[10] + 256 : bytes[10];
  const b11 = bytes[11] < 0 ? bytes[11] + 256 : bytes[11];
  if (b0 === 0x52 && b1 === 0x49 && b2 === 0x46 && b3 === 0x46 && b8 === 0x57 && b9 === 0x45 && b10 === 0x42 && b11 === 0x50) {
    return { valido: true, mime: "image/webp", ext: ".webp" };
  }
  if (b0 === 0xFF && b1 === 0xD8 && b2 === 0xFF) {
    return { valido: true, mime: "image/jpeg", ext: ".jpg" };
  }
  if (b0 === 0x47 && b1 === 0x49 && b2 === 0x46 && b3 === 0x38) {
    return { valido: true, mime: "image/gif", ext: ".gif" };
  }

  return { valido: false, error: "Formato no permitido. Usa PNG, WEBP, JPG o GIF reales." };
}

function _limpiarTextoKardex(v) {
  return String(v || "").replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim();
}

function apiValidarPinKardexFoto(pinRaw) {
  const check = _verificarPinKardexServidor(pinRaw);
  if (!check.valido) {
    return { exito: false, bloqueado: check.bloqueado, error: check.error };
  }
  return { exito: true };
}

function _hashSha256Kardex(texto) {
  const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(texto || ""), Utilities.Charset.UTF_8);
  return _bytesAHexKardex(digest);
}

function _leerSesionesEditorKardex() {
  try {
    const raw = PropertiesService.getScriptProperties().getProperty("KARDEX_EDITOR_SESSIONS");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const ahora = new Date().getTime();
    return parsed.filter(function (s) { return s && s.h && Number(s.exp) > ahora; });
  } catch (e) {
    return [];
  }
}

function _guardarSesionesEditorKardex(lista) {
  const props = PropertiesService.getScriptProperties();
  const recortada = Array.isArray(lista) ? lista.slice(-12) : [];
  props.setProperty("KARDEX_EDITOR_SESSIONS", JSON.stringify(recortada));
}

function _validarTokenEditorKardex(tokenRaw) {
  const tok = String(tokenRaw || "").trim();
  if (!tok || tok.length < 20) return false;
  const hashBuscado = _hashSha256Kardex(tok);
  const sesiones = _leerSesionesEditorKardex();
  for (let i = 0; i < sesiones.length; i++) {
    if (_compararTiempoConstanteKardex(hashBuscado, sesiones[i].h)) {
      return true;
    }
  }
  return false;
}

function _validarAutorizacionEditorKardex(pinRaw, tokenRaw) {
  if (_validarTokenEditorKardex(tokenRaw)) {
    return { valido: true, bloqueado: false, via: "TOKEN" };
  }
  if (String(pinRaw || "").trim()) {
    return _verificarPinKardexServidor(pinRaw);
  }
  return {
    valido: false,
    bloqueado: false,
    error: "Sesión de Modo Editor no válida o expirada. Activa el Modo Editor con tu PIN."
  };
}

function apiIniciarModoEditorKardex(pinRaw) {
  const check = _verificarPinKardexServidor(pinRaw);
  if (!check.valido) {
    return { exito: false, bloqueado: check.bloqueado, error: check.error };
  }
  const token = Utilities.getUuid() + "-" + Utilities.getUuid();
  const expiraMs = new Date().getTime() + (30 * 24 * 60 * 60 * 1000); // 30 días persistente
  const sesiones = _leerSesionesEditorKardex();
  sesiones.push({ h: _hashSha256Kardex(token), exp: expiraMs });
  _guardarSesionesEditorKardex(sesiones);
  return { exito: true, editor_token: token, expira_ms: expiraMs };
}

function apiVerificarTokenEditorKardex(tokenRaw) {
  return { exito: _validarTokenEditorKardex(tokenRaw) };
}

function apiCerrarModoEditorKardex(tokenRaw) {
  const tok = String(tokenRaw || "").trim();
  if (tok) {
    const hashBorrar = _hashSha256Kardex(tok);
    const sesiones = _leerSesionesEditorKardex().filter(function (s) {
      return !_compararTiempoConstanteKardex(hashBorrar, s.h);
    });
    _guardarSesionesEditorKardex(sesiones);
  }
  return { exito: true };
}

function apiObtenerKardexArticulo(codigoRaw) {
  try {
    const codBuscado = _limpiarTextoKardex(codigoRaw).toUpperCase();
    if (!codBuscado) {
      return { exito: false, error: "Indica un código de artículo válido (ej. B3000001)." };
    }

    const ssInv = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_INVENTARIO);
    const sheetInv = ssInv.getSheetByName("INVENTARIO");
    if (!sheetInv || sheetInv.getLastRow() < 4) {
      return { exito: false, error: "No se encontró la hoja INVENTARIO o está vacía." };
    }

    const lastRow = sheetInv.getLastRow();
    const lastCol = Math.max(sheetInv.getLastColumn(), 21); // Garantizar lectura hasta Columna U (21)
    const dataInv = sheetInv.getRange(1, 1, lastRow, lastCol).getValues();

    let articuloEncontrado = null;
    for (let r = 3; r < dataInv.length; r++) {
      const fila = dataInv[r];
      const codFila = _limpiarTextoKardex(fila[1]).toUpperCase();
      if (codFila === codBuscado) {
        const cantRaw = fila[7]; // Columna H = CANTIDAD TOTAL
        const cantNum = Number(String(cantRaw === null || cantRaw === undefined ? "" : cantRaw).replace(/[^0-9.-]/g, "")) || 0;
        const colFRaw = String(fila[5] === null || fila[5] === undefined ? "" : fila[5]).trim();
        const verificacionF = colFRaw === "SI" ? "SI" : (colFRaw === "si" ? "si" : (colFRaw === "foto" ? "foto" : ""));
        const ubicacionRawM = _limpiarTextoKardex(fila[12]); // Columna M = Ubicación en bodega
        const fotoRawU = _limpiarTextoKardex(fila[20]); // Columna U = ID o link de Foto Drive
        const fotoId = _extraerDriveIdFoto(fotoRawU);
        const fotoUrl = _normalizarUrlFotoKardexHD(fotoRawU);

        articuloEncontrado = {
          codigo: _limpiarTextoKardex(fila[1]),
          nombre: _limpiarTextoKardex(fila[2]),
          tipo: _limpiarTextoKardex(fila[3] || "MOBILIARIO"),
          verificacion_f: verificacionF,
          cantidad_total: cantNum,
          bodega_base: _limpiarTextoKardex(fila[11] || "SIN BODEGA"),
          ubicacion: ubicacionRawM,
          estado: _limpiarTextoKardex(fila[15] || "ACTIVO"),
          foto_id: fotoId,
          foto_raw: fotoRawU,
          foto_url: fotoUrl,
          fila_sheet: r + 1
        };
        break;
      }
    }

    if (!articuloEncontrado) {
      return {
        exito: false,
        codigo_err: "NO_ENCONTRADO",
        error: "No se encontró el código '" + codBuscado + "' en la hoja INVENTARIO."
      };
    }

    // Lectura en vivo de ZONAS_ALISTAMIENTO (Alistamiento y En Evento / LOCACIONES)
    let totalAlistamiento = 0;
    let totalEnEvento = 0;
    const detallesAlistamiento = [];
    const detallesEnEvento = [];

    try {
      const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);

      // Mapa rápido de ODS para enriquecer hotel, evento, fecha y vendedor si faltan en la fila
      const mapaOds = {};
      const sheetOds = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ODS.NOMBRE);
      if (sheetOds && sheetOds.getLastRow() > 1) {
        const dOds = sheetOds.getDataRange().getValues();
        for (let i = 1; i < dOds.length; i++) {
          const ro = dOds[i];
          const idO = _limpiarTextoKardex(ro[0]);
          const actO = ro[10];
          if (!idO || actO === 0 || String(actO) === "0" || String(actO).toUpperCase() === "FALSE") continue;
          mapaOds[idO] = {
            nombre_evento: _limpiarTextoKardex(ro[1]),
            vendedor_nombre: _limpiarTextoKardex(ro[3]),
            locacion_nombre: _limpiarTextoKardex(ro[5]),
            fecha_montaje: _formatearFechaHora(ro[6])
          };
        }
      }

      const sheetZonas = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ZONAS.NOMBRE);
      if (sheetZonas && sheetZonas.getLastRow() > 1) {
        const dZ = sheetZonas.getDataRange().getValues();
        for (let j = 1; j < dZ.length; j++) {
          const rz = dZ[j];
          const idReg = _limpiarTextoKardex(rz[0]);
          const cant = Number(rz[6]) || 0;
          const actZ = rz[12];
          if (!idReg || cant <= 0 || actZ === 0 || String(actZ) === "0" || String(actZ).toUpperCase() === "FALSE") continue;

          const codFilaZ = _limpiarTextoKardex(rz[3]).toUpperCase();
          if (codFilaZ !== codBuscado) continue;

          const zonaTxt = _limpiarTextoKardex(rz[1]);
          const zonaUpper = zonaTxt.toUpperCase();
          const idOds = _limpiarTextoKardex(rz[7]);
          const infoOds = idOds && mapaOds[idOds] ? mapaOds[idOds] : null;

          const itemZona = {
            id_reg: idReg,
            zona: zonaTxt || "SIN ZONA",
            bodega_base: _limpiarTextoKardex(rz[2]),
            cantidad: cant,
            id_ods: idOds,
            fecha_montaje: _formatearFechaHora(rz[8]) || (infoOds ? infoOds.fecha_montaje : ""),
            locacion_nombre: _limpiarTextoKardex(rz[9]) || (infoOds ? infoOds.locacion_nombre : ""),
            nombre_evento: _limpiarTextoKardex(rz[10]) || (infoOds ? infoOds.nombre_evento : ""),
            vendedor_nombre: infoOds ? infoOds.vendedor_nombre : "",
            fecha_actualizacion: _formatearFechaHora(rz[11])
          };

          if (zonaUpper === "LOCACIONES") {
            totalEnEvento += cant;
            detallesEnEvento.push(itemZona);
          } else {
            totalAlistamiento += cant;
            detallesAlistamiento.push(itemZona);
          }
        }
      }

      detallesAlistamiento.sort(function (a, b) {
        const cmpZ = String(a.zona || "").localeCompare(String(b.zona || ""));
        if (cmpZ !== 0) return cmpZ;
        return String(a.fecha_montaje || "9999").localeCompare(String(b.fecha_montaje || "9999"));
      });

      detallesEnEvento.sort(function (a, b) {
        const cmpF = String(a.fecha_montaje || "9999").localeCompare(String(b.fecha_montaje || "9999"));
        if (cmpF !== 0) return cmpF;
        return String(a.locacion_nombre || "").localeCompare(String(b.locacion_nombre || ""));
      });
    } catch (eOp) {
      Logger.log("Aviso leyendo ZONAS_ALISTAMIENTO para Kardex: " + eOp.message);
    }

    let listaAltasBajasArt = [];
    let listaDanosActivosArt = [];
    let totalDanoPendiente = 0;
    let totalEnReparacion = 0;
    let totalEnRuta = 0;
    let detallesEnRuta = [];
    let listaMovimientosEyS = [];
    try {
      const ssOpStock = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
      listaAltasBajasArt = _leerAltasBajasStockSegura(ssOpStock, codBuscado);
      const todosDanosArt = _leerReportesDanoSegura(ssOpStock, codBuscado);
      for (let d = 0; d < todosDanosArt.length; d++) {
        const rd = todosDanosArt[d];
        if (rd.estado === "PENDIENTE") {
          totalDanoPendiente += Number(rd.cantidad) || 0;
          listaDanosActivosArt.push(rd);
        } else if (rd.estado === "EN_REPARACION") {
          totalEnReparacion += Number(rd.cantidad) || 0;
          listaDanosActivosArt.push(rd);
        }
      }

      // En Ruta (VIAJES + VIAJES_DETALLE activos sin doble conteo de ENVIO_EVENTO ya en LOCACIONES)
      detallesEnRuta = _leerItemsEnRutaActivos(ssOpStock, codBuscado);
      for (let rIdx = 0; rIdx < detallesEnRuta.length; rIdx++) {
        totalEnRuta += Number(detallesEnRuta[rIdx].cantidad) || 0;
      }

      // Pestaña 1: Entradas y Salidas Operativas (HISTORIAL_MOVIMIENTOS)
      const sheetHist = ssOpStock.getSheetByName(EYS_CONFIG.HOJAS_OP.HISTORIAL.NOMBRE);
      if (sheetHist && sheetHist.getLastRow() > 1) {
        const dH = sheetHist.getDataRange().getValues();
        for (let h = 1; h < dH.length; h++) {
          const rh = dH[h];
          const idMov = _limpiarTextoKardex(rh[0]);
          const actH = rh[21];
          if (!idMov || actH === 0 || String(actH) === "0" || String(actH).toUpperCase() === "FALSE") continue;
          const codH = _limpiarTextoKardex(rh[14]).toUpperCase();
          if (codH !== codBuscado) continue;

          const origenTxt = _limpiarTextoKardex(rh[6]) || _limpiarTextoKardex(rh[5]) || "—";
          const destinoTxt = _limpiarTextoKardex(rh[8]) || _limpiarTextoKardex(rh[7]) || "—";
          const choferTxt = _limpiarTextoKardex(rh[18]);
          const vehTxt = _limpiarTextoKardex(rh[17]);

          listaMovimientosEyS.push({
            id_mov: idMov,
            fecha_hora: _formatearFechaHora(rh[1]),
            id_viaje: _limpiarTextoKardex(rh[3]),
            tipo_movimiento: _limpiarTextoKardex(rh[4]),
            origen: origenTxt,
            destino: destinoTxt,
            id_ods: _limpiarTextoKardex(rh[9]),
            nombre_evento: _limpiarTextoKardex(rh[10]),
            locacion_nombre: _limpiarTextoKardex(rh[11]),
            cantidad: Number(rh[16]) || 0,
            vehiculo: vehTxt,
            chofer: choferTxt ? (vehTxt ? (choferTxt + " (" + vehTxt + ")") : choferTxt) : (vehTxt || "—"),
            novedad: _limpiarTextoKardex(rh[19]) || _limpiarTextoKardex(rh[20])
          });
        }
        listaMovimientosEyS.sort(function (a, b) {
          return String(b.fecha_hora || "").localeCompare(String(a.fecha_hora || ""));
        });
      }
    } catch (eAb) {
      Logger.log("Aviso leyendo operación / historial para Kardex: " + eAb.message);
    }

    return {
      exito: true,
      carpeta_fotos_id: EYS_CONFIG.IDS.FOLDER_FOTOS_INVENTARIO,
      actualizado_en: _ahoraStr(),
      articulo: articuloEncontrado,
      resumen: {
        stock_total: articuloEncontrado.cantidad_total,
        alistamiento: totalAlistamiento,
        en_ruta: totalEnRuta,
        en_evento: totalEnEvento,
        dano_pendiente: totalDanoPendiente,
        en_reparacion: totalEnReparacion
      },
      detalles: {
        alistamiento: detallesAlistamiento,
        en_ruta: detallesEnRuta,
        en_evento: detallesEnEvento
      },
      reportes_dano_activos: listaDanosActivosArt,
      movimientos_eys: listaMovimientosEyS,
      altas_bajas_stock: listaAltasBajasArt,
      fase_datos: "FASE_2_COMPLETA"
    };
  } catch (err) {
    return { exito: false, error: err.message };
  }
}

function apiSubirFotoKardex(codigoRaw, pinRaw, base64Data, fileNameOriginal, editorTokenRaw) {
  const lock = LockService.getScriptLock();
  const locked = lock.tryLock(15000);
  try {
    const checkAuth = _validarAutorizacionEditorKardex(pinRaw, editorTokenRaw);
    if (!checkAuth.valido) {
      return { exito: false, bloqueado: checkAuth.bloqueado, error: checkAuth.error };
    }

    const codBuscado = _limpiarTextoKardex(codigoRaw).toUpperCase();
    if (!codBuscado) {
      return { exito: false, error: "Código de artículo inválido." };
    }

    const cleanBase64 = String(base64Data || "").replace(/^data:[^;]+;base64,/, "");
    const bytes = Utilities.base64Decode(cleanBase64);
    const validImg = _validarMagicBytesImagenKardex(bytes);
    if (!validImg.valido) {
      return { exito: false, error: validImg.error };
    }

    const ssInv = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_INVENTARIO);
    const sheetInv = ssInv.getSheetByName("INVENTARIO");
    if (!sheetInv || sheetInv.getLastRow() < 4) {
      return { exito: false, error: "No se encontró la hoja INVENTARIO." };
    }

    const lastRow = sheetInv.getLastRow();
    const codigosColB = sheetInv.getRange(4, 2, lastRow - 3, 1).getValues();
    let filaEncontrada = -1;
    for (let i = 0; i < codigosColB.length; i++) {
      if (_limpiarTextoKardex(codigosColB[i][0]).toUpperCase() === codBuscado) {
        filaEncontrada = i + 4;
        break;
      }
    }

    if (filaEncontrada === -1) {
      return { exito: false, error: "No se encontró el código '" + codBuscado + "' en INVENTARIO." };
    }

    const carpetaFotos = DriveApp.getFolderById(EYS_CONFIG.IDS.FOLDER_FOTOS_INVENTARIO);
    const nombreArchivo = codBuscado + validImg.ext;
    const blob = Utilities.newBlob(bytes, validImg.mime, nombreArchivo);
    const file = carpetaFotos.createFile(blob);

    try {
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    } catch (ePerm) {}

    const fileId = file.getId();
    // Escribir automáticamente el ID en la Columna U (columna 21)
    sheetInv.getRange(filaEncontrada, 21).setValue(fileId);
    SpreadsheetApp.flush();

    return {
      exito: true,
      codigo: codBuscado,
      fila_sheet: filaEncontrada,
      foto_id: fileId,
      foto_url: "https:" + "/" + "/lh3.googleusercontent.com/d/" + fileId + "=w1000"
    };
  } catch (err) {
    const msg = String(err && err.message ? err.message : err);
    if (msg.indexOf("DriveApp") !== -1 || msg.toLowerCase().indexOf("permission") !== -1 || msg.toLowerCase().indexOf("permiso") !== -1) {
      return {
        exito: false,
        codigo_err: "DRIVE_AUTH_REQUIRED",
        error: "Falta autorizar el permiso de Google Drive en Apps Script. Abre el editor de Apps Script y ejecuta 1 vez la función autorizarPermisosDriveKardex. (" + msg + ")"
      };
    }
    return { exito: false, error: msg };
  } finally {
    if (locked) lock.releaseLock();
  }
}

function apiGuardarUbicacionKardex(codigoRaw, ubicacionRaw, pinRaw, editorTokenRaw) {
  const lock = LockService.getScriptLock();
  const locked = lock.tryLock(15000);
  try {
    const checkAuth = _validarAutorizacionEditorKardex(pinRaw, editorTokenRaw);
    if (!checkAuth.valido) {
      return { exito: false, bloqueado: checkAuth.bloqueado, error: checkAuth.error };
    }

    const codBuscado = _limpiarTextoKardex(codigoRaw).toUpperCase();
    if (!codBuscado) {
      return { exito: false, error: "Código de artículo inválido." };
    }

    // Sanitizar contra fórmulas y saltos de línea
    let ubicacionLimpia = _limpiarTextoKardex(ubicacionRaw).replace(/^[=+\-@]+/, "").trim();
    if (ubicacionLimpia.length > 200) {
      ubicacionLimpia = ubicacionLimpia.substring(0, 200);
    }

    const ssInv = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_INVENTARIO);
    const sheetInv = ssInv.getSheetByName("INVENTARIO");
    if (!sheetInv || sheetInv.getLastRow() < 4) {
      return { exito: false, error: "No se encontró la hoja INVENTARIO." };
    }

    const lastRow = sheetInv.getLastRow();
    const codigosColB = sheetInv.getRange(4, 2, lastRow - 3, 1).getValues();
    let filaEncontrada = -1;
    for (let i = 0; i < codigosColB.length; i++) {
      if (_limpiarTextoKardex(codigosColB[i][0]).toUpperCase() === codBuscado) {
        filaEncontrada = i + 4;
        break;
      }
    }

    if (filaEncontrada === -1) {
      return { exito: false, error: "No se encontró el código '" + codBuscado + "' en INVENTARIO." };
    }

    // Escribir ubicación estructurada en Columna M (columna 13)
    sheetInv.getRange(filaEncontrada, 13).setValue(ubicacionLimpia);
    SpreadsheetApp.flush();

    return {
      exito: true,
      codigo: codBuscado,
      fila_sheet: filaEncontrada,
      ubicacion: ubicacionLimpia
    };
  } catch (err) {
    return { exito: false, error: String(err && err.message ? err.message : err) };
  } finally {
    if (locked) lock.releaseLock();
  }
}

/**
 * Helper ligero: agrupa cantidades activas por código desde ZONAS_ALISTAMIENTO
 * (separa Alistamiento de En Evento / LOCACIONES).
 */
function _leerMapaZonasOperacionKardex() {
  const estados = {};
  try {
    const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
    const sheetZonas = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ZONAS.NOMBRE);
    if (sheetZonas && sheetZonas.getLastRow() > 1) {
      const dZ = sheetZonas.getDataRange().getValues();
      for (let j = 1; j < dZ.length; j++) {
        const rz = dZ[j];
        const idReg = _limpiarTextoKardex(rz[0]);
        const cant = Number(rz[6]) || 0;
        const actZ = rz[12];
        if (!idReg || cant <= 0 || actZ === 0 || String(actZ) === "0" || String(actZ).toUpperCase() === "FALSE") continue;

        const cod = _limpiarTextoKardex(rz[3]).toUpperCase();
        if (!cod) continue;
        if (!estados[cod]) estados[cod] = { al: 0, ru: 0, ev: 0, dp: 0, rep: 0 };

        const zonaUpper = _limpiarTextoKardex(rz[1]).toUpperCase();
        if (zonaUpper === "LOCACIONES") {
          estados[cod].ev += cant;
        } else {
          estados[cod].al += cant;
        }
      }
    }

    const sheetDanos = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.REPORTES_DANO.NOMBRE);
    if (sheetDanos && sheetDanos.getLastRow() > 1) {
      const dD = sheetDanos.getDataRange().getValues();
      for (let k = 1; k < dD.length; k++) {
        const rd = dD[k];
        const idD = _limpiarTextoKardex(rd[0]);
        const cantD = Number(rd[4]) || 0;
        const estD = _limpiarTextoKardex(rd[10]).toUpperCase();
        const actD = rd[16];
        if (!idD || cantD <= 0 || actD === 0 || String(actD) === "0" || String(actD).toUpperCase() === "FALSE") continue;
        if (estD !== "PENDIENTE" && estD !== "EN_REPARACION") continue;

        const codD = _limpiarTextoKardex(rd[2]).toUpperCase();
        if (!codD) continue;
        if (!estados[codD]) estados[codD] = { al: 0, ru: 0, ev: 0, dp: 0, rep: 0 };
        if (estD === "PENDIENTE") estados[codD].dp += cantD;
        else estados[codD].rep += cantD;
      }
    }

    const itemsEnRuta = _leerItemsEnRutaActivos(ssOp, "");
    for (let r = 0; r < itemsEnRuta.length; r++) {
      const itR = itemsEnRuta[r];
      const codR = _limpiarTextoKardex(itR.codigo_art).toUpperCase();
      if (!codR || itR.cantidad <= 0) continue;
      if (!estados[codR]) estados[codR] = { al: 0, ru: 0, ev: 0, dp: 0, rep: 0 };
      estados[codR].ru += itR.cantidad;
    }
  } catch (eOp) {
    Logger.log("Aviso leyendo resumen operativo Kardex: " + eOp.message);
  }
  return estados;
}

/**
 * Catálogo maestro optimizado para la página principal del Kardex (~6,000+ artículos).
 * Aplica regla estricta en Columna F: "si" (verificado), "SI" (verificado + Ya en el ERP), otro (oculto).
 */
function apiObtenerCatalogoKardex() {
  try {
    const estadosOp = _leerMapaZonasOperacionKardex();

    const ssInv = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_INVENTARIO);
    const sheetInv = ssInv.getSheetByName("INVENTARIO");
    if (!sheetInv || sheetInv.getLastRow() < 4) {
      return { exito: false, error: "No se encontró la hoja INVENTARIO o está vacía." };
    }

    const lastRow = sheetInv.getLastRow();
    const lastCol = Math.max(sheetInv.getLastColumn(), 21);
    const dataInv = sheetInv.getRange(4, 1, lastRow - 3, lastCol).getValues();

    const items = [];
    for (let i = 0; i < dataInv.length; i++) {
      const fila = dataInv[i];
      const cod = _limpiarTextoKardex(fila[1]);
      const nom = _limpiarTextoKardex(fila[2]);
      if (!cod && !nom) continue;

      const codUpper = cod.toUpperCase();
      const colFRaw = String(fila[5] === null || fila[5] === undefined ? "" : fila[5]).trim();
      const vf = colFRaw === "SI" ? "SI" : (colFRaw === "si" ? "si" : (colFRaw === "foto" ? "foto" : ""));

      const cantRaw = fila[7];
      const cantNum = Number(String(cantRaw === null || cantRaw === undefined ? "" : cantRaw).replace(/[^0-9.-]/g, "")) || 0;
      const fotoId = _extraerDriveIdFoto(fila[20]);
      const op = estadosOp[codUpper];

      items.push({
        c: cod,
        n: nom,
        t: _limpiarTextoKardex(fila[3] || "MOBILIARIO"),
        vf: vf,
        h: cantNum,
        b: _limpiarTextoKardex(fila[11] || "SIN BODEGA"),
        m: _limpiarTextoKardex(fila[12]),
        e: _limpiarTextoKardex(fila[15] || "ACTIVO"),
        f: fotoId,
        al: op ? op.al : 0,
        ru: op ? op.ru : 0,
        ev: op ? op.ev : 0,
        dp: op ? op.dp : 0,
        rep: op ? op.rep : 0
      });
    }

    return {
      exito: true,
      actualizado_en: _ahoraStr(),
      total: items.length,
      items: items
    };
  } catch (err) {
    return { exito: false, error: String(err && err.message ? err.message : err) };
  }
}

/**
 * Endpoint ligero para actualización silenciosa "En Vivo" de la lista principal.
 */
function apiObtenerResumenOperativoKardex() {
  try {
    const estados = _leerMapaZonasOperacionKardex();
    return {
      exito: true,
      actualizado_en: _ahoraStr(),
      estados: estados
    };
  } catch (err) {
    return { exito: false, error: String(err && err.message ? err.message : err) };
  }
}

/**
 * ============================================================================
 * 11. MÓDULO 5: ALTAS Y BAJAS DE STOCK (ACTUALIZA COL H + ALTAS_BAJAS_STOCK)
 * ============================================================================
 */
function _leerAltasBajasStockSegura(ssOp, codigoFiltroRaw) {
  const resultado = [];
  try {
    const sheetAB = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ALTAS_BAJAS.NOMBRE);
    if (!sheetAB || sheetAB.getLastRow() <= 1) return resultado;

    const codFiltro = _limpiarTextoKardex(codigoFiltroRaw).toUpperCase();
    const datos = sheetAB.getDataRange().getValues();
    for (let i = 1; i < datos.length; i++) {
      const r = datos[i];
      const idRep = _limpiarTextoKardex(r[0]);
      const act = r[15];
      if (!idRep || act === 0 || String(act) === "0" || String(act).toUpperCase() === "FALSE") continue;

      const codArt = _limpiarTextoKardex(r[2]);
      if (codFiltro && codArt.toUpperCase() !== codFiltro) continue;

      resultado.push({
        id_reporte: idRep,
        fecha_hora: _formatearFechaHora(r[1]),
        codigo_art: codArt,
        nombre_art: _limpiarTextoKardex(r[3]),
        tipo_accion: _limpiarTextoKardex(r[4]).toUpperCase(),
        cantidad: Number(r[5]) || 0,
        stock_antes: Number(r[6]) || 0,
        stock_despues: Number(r[7]) || 0,
        bodega: _limpiarTextoKardex(r[8]),
        id_ods: _limpiarTextoKardex(r[9]),
        motivo: _limpiarTextoKardex(r[10]),
        nota: _limpiarTextoKardex(r[11]),
        responsable: _limpiarTextoKardex(r[12]),
        email_responsable: _limpiarTextoKardex(r[13]),
        url_evidencia: _limpiarTextoKardex(r[14])
      });
    }

    resultado.sort(function (a, b) {
      return String(b.fecha_hora || "").localeCompare(String(a.fecha_hora || ""));
    });
  } catch (e) {
    Logger.log("Aviso leyendo ALTAS_BAJAS_STOCK: " + e.message);
  }
  return resultado;
}

function _validarPermisoUsuarioStockServidor(ssOp, emailRaw, bodegaObjetivoRaw) {
  const email = String(emailRaw || "").trim().toLowerCase();
  if (!email) {
    return { permitido: false, error: "Debes iniciar sesión con un usuario autorizado para modificar stock." };
  }

  const permisos = _leerHojaPermisosSegura(ssOp);
  const filasUsr = permisos.filter(function (p) {
    return String(p.usuario || "").trim().toLowerCase() === email;
  });

  if (filasUsr.length === 0) {
    return { permitido: false, error: "Tu usuario (" + email + ") no está en la lista de PERMISOS para modificar stock." };
  }

  const bodObj = String(bodegaObjetivoRaw || "").trim().toUpperCase();
  const bodNorm = bodObj.indexOf("BONFIL") === 0 ? "BONFIL"
    : (bodObj.indexOf("CEDIS") !== -1 ? "CEDIS"
      : (bodObj.indexOf("PUERTO") !== -1 ? "PUERTO" : ""));

  if (!bodNorm) return { permitido: true };

  let accesoBodega = false;
  for (let i = 0; i < filasUsr.length; i++) {
    const b = String(filasUsr[i].bodega || "").trim().toUpperCase();
    const z = String(filasUsr[i].zona || "").trim().toUpperCase();
    if ((!b && !z) || b === "TODAS" || b === "TODOS" || b === "ADMIN" || b === "GENERAL" || z === "TODAS") {
      accesoBodega = true;
      break;
    }
    if (bodNorm === "BONFIL" && (b.indexOf("BONFIL") === 0 || z.indexOf("BONFIL") === 0)) {
      accesoBodega = true;
      break;
    }
    if (bodNorm === "CEDIS" && (b.indexOf("CEDIS") !== -1 || z === "CEDIS")) {
      accesoBodega = true;
      break;
    }
    if (bodNorm === "PUERTO" && (b.indexOf("PUERTO") !== -1 || z === "PUERTO")) {
      accesoBodega = true;
      break;
    }
  }

  if (!accesoBodega) {
    return { permitido: false, error: "Tu permiso actual no incluye la bodega " + bodNorm + " para modificar este artículo." };
  }
  return { permitido: true };
}

function _sanitizarCeldaSeguraStock(txt, maxLen) {
  let s = _limpiarTextoKardex(txt).replace(/^[=+\-@]+/, "").trim();
  if (maxLen && s.length > maxLen) s = s.substring(0, maxLen);
  return s;
}

function _combinarIdsEvidencia(existenteStr, nuevosIdsArr) {
  const mapa = {};
  const salida = [];
  String(existenteStr || "").split(",").forEach(function (part) {
    const limpio = _limpiarTextoKardex(part);
    if (limpio && !mapa[limpio]) {
      mapa[limpio] = true;
      salida.push(limpio);
    }
  });
  (Array.isArray(nuevosIdsArr) ? nuevosIdsArr : []).forEach(function (part) {
    const limpio = _limpiarTextoKardex(part);
    if (limpio && !mapa[limpio]) {
      mapa[limpio] = true;
      salida.push(limpio);
    }
  });
  return salida.join(", ");
}

function _subirEvidenciasDriveStock(evidenciasRaw, folderId, prefijoNombre) {
  const lista = Array.isArray(evidenciasRaw) ? evidenciasRaw : [];
  if (lista.length === 0) {
    return { exito: true, ids: [], texto_ids: "" };
  }

  const maxFiles = EYS_CONFIG.KARDEX_SECURITY.MAX_EVIDENCE_FILES || 6;
  const maxBytes = EYS_CONFIG.KARDEX_SECURITY.MAX_EVIDENCE_BYTES_PER_FILE || (2 * 1024 * 1024);

  if (lista.length > maxFiles) {
    return { exito: false, error: "Puedes adjuntar un máximo de " + maxFiles + " fotografías por reporte." };
  }

  const archivosValidados = [];
  for (let i = 0; i < lista.length; i++) {
    const item = lista[i];
    const b64Raw = typeof item === "string" ? item : (item && item.base64 ? item.base64 : "");
    const cleanBase64 = String(b64Raw || "").replace(/^data:[^;]+;base64,/, "").trim();
    if (!cleanBase64) continue;

    let bytes;
    try {
      bytes = Utilities.base64Decode(cleanBase64);
    } catch (eDec) {
      return { exito: false, error: "La fotografía #" + (i + 1) + " tiene un formato dañado o inválido." };
    }

    if (bytes.length > maxBytes) {
      return {
        exito: false,
        error: "La fotografía #" + (i + 1) + " excede el peso máximo permitido (" + Math.round(maxBytes / (1024 * 1024)) + " MB)."
      };
    }

    const validImg = _validarMagicBytesImagenKardex(bytes);
    if (!validImg.valido) {
      return { exito: false, error: "Fotografía #" + (i + 1) + ": " + validImg.error };
    }
    archivosValidados.push({ bytes: bytes, mime: validImg.mime, ext: validImg.ext });
  }

  if (archivosValidados.length === 0) {
    return { exito: true, ids: [], texto_ids: "" };
  }

  try {
    const carpeta = DriveApp.getFolderById(folderId);
    const idsSubidos = [];
    const prefSeguro = String(prefijoNombre || "EVIDENCIA").replace(/[^A-Za-z0-9_-]/g, "_");
    for (let j = 0; j < archivosValidados.length; j++) {
      const av = archivosValidados[j];
      const nombreArch = prefSeguro + "_" + (j + 1) + av.ext;
      const blob = Utilities.newBlob(av.bytes, av.mime, nombreArch);
      const file = carpeta.createFile(blob);
      try {
        file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      } catch (ePerm) {}
      idsSubidos.push(file.getId());
    }
    return { exito: true, ids: idsSubidos, texto_ids: idsSubidos.join(", ") };
  } catch (errDrive) {
    const msg = String(errDrive && errDrive.message ? errDrive.message : errDrive);
    return { exito: false, error: "No se pudieron guardar las fotografías en Drive: " + msg };
  }
}

function apiRegistrarAltaBajaStock(payload) {
  const lock = LockService.getScriptLock();
  const locked = lock.tryLock(15000);
  if (!locked) {
    return { exito: false, error: "El servidor está procesando otro movimiento de stock. Intenta nuevamente en unos segundos." };
  }
  try {
    const p = payload || {};
    const tipoAccion = _limpiarTextoKardex(p.tipo_accion).toUpperCase();
    const codBuscado = _limpiarTextoKardex(p.codigo_art).toUpperCase();
    const cantNum = parseInt(p.cantidad, 10);
    const idOds = _sanitizarCeldaSeguraStock(p.id_ods || "", 40);
    const motivo = _sanitizarCeldaSeguraStock(p.motivo || "", 120);
    const nota = _sanitizarCeldaSeguraStock(p.nota || "", 300);
    const responsable = _sanitizarCeldaSeguraStock(p.responsable || "", 100);
    const emailResp = String(p.email_responsable || "").trim().toLowerCase();

    if (tipoAccion !== "ALTA" && tipoAccion !== "BAJA") {
      return { exito: false, error: "El tipo de movimiento debe ser ALTA o BAJA." };
    }
    if (!codBuscado) {
      return { exito: false, error: "Selecciona un artículo válido." };
    }
    if (isNaN(cantNum) || cantNum <= 0) {
      return { exito: false, error: "Ingresa una cantidad entera mayor a 0." };
    }
    if (!motivo) {
      return { exito: false, error: "Selecciona un motivo para el reporte." };
    }

    const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
    _garantizarHojasOperacion(ssOp);

    // 1. Buscar artículo en INVENTARIO GENERAL
    const ssInv = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_INVENTARIO);
    const sheetInv = ssInv.getSheetByName("INVENTARIO");
    if (!sheetInv || sheetInv.getLastRow() < 4) {
      return { exito: false, error: "No se encontró la hoja INVENTARIO." };
    }

    const lastRow = sheetInv.getLastRow();
    const lastCol = Math.max(sheetInv.getLastColumn(), 16);
    const dataInv = sheetInv.getRange(4, 1, lastRow - 3, lastCol).getValues();

    let filaEncontrada = -1;
    let nombreArt = "";
    let bodegaArt = "";
    let stockAntes = 0;

    for (let i = 0; i < dataInv.length; i++) {
      const row = dataInv[i];
      if (_limpiarTextoKardex(row[1]).toUpperCase() === codBuscado) {
        filaEncontrada = i + 4;
        nombreArt = _limpiarTextoKardex(row[2]);
        bodegaArt = _limpiarTextoKardex(row[11] || p.bodega || "SIN BODEGA");
        const cantRaw = row[7];
        stockAntes = Number(String(cantRaw === null || cantRaw === undefined ? "" : cantRaw).replace(/[^0-9.-]/g, "")) || 0;
        break;
      }
    }

    if (filaEncontrada === -1) {
      return { exito: false, error: "No se encontró el código '" + codBuscado + "' en INVENTARIO GENERAL." };
    }

    // 2. Validar permiso real en hoja PERMISOS (servidor)
    const permCheck = _validarPermisoUsuarioStockServidor(ssOp, emailResp, bodegaArt);
    if (!permCheck.permitido) {
      return { exito: false, error: permCheck.error };
    }

    // 3. Calcular nuevo stock (nunca negativo)
    let stockDespues = stockAntes;
    if (tipoAccion === "ALTA") {
      stockDespues = stockAntes + cantNum;
    } else {
      if (cantNum > stockAntes) {
        return {
          exito: false,
          error: "No puedes dar de baja " + cantNum + " pzas porque el stock actual de " + codBuscado + " es de " + stockAntes + " pzas."
        };
      }
      stockDespues = stockAntes - cantNum;
    }

    // 4. Generar folio único diario: STK-YYYYMMDD-001
    const sheetAB = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ALTAS_BAJAS.NOMBRE);
    const hoyIso = _hoyIso().replace(/-/g, "");
    const prefijoFolio = "STK-" + hoyIso + "-";
    let maxSeq = 0;
    if (sheetAB && sheetAB.getLastRow() > 1) {
      const colIds = sheetAB.getRange(2, 1, sheetAB.getLastRow() - 1, 1).getValues();
      for (let k = 0; k < colIds.length; k++) {
        const valId = String(colIds[k][0] || "").trim();
        if (valId.indexOf(prefijoFolio) === 0) {
          const numS = parseInt(valId.substring(prefijoFolio.length), 10) || 0;
          if (numS > maxSeq) maxSeq = numS;
        }
      }
    }
    const seqStr = String(maxSeq + 1);
    const idReporte = prefijoFolio + (seqStr.length === 1 ? "00" + seqStr : (seqStr.length === 2 ? "0" + seqStr : seqStr));
    const ahora = _ahoraStr();
    const nombreRespFinal = responsable || emailResp || "Usuario autorizado";

    // 4.5. Subir evidencias fotográficas a la carpeta correspondiente en Drive (si fueron adjuntadas)
    const carpetaEvidenciaId = (tipoAccion === "ALTA")
      ? EYS_CONFIG.IDS.FOLDER_EVIDENCIA_ALTAS
      : EYS_CONFIG.IDS.FOLDER_EVIDENCIA_BAJAS_REPORTES;
    const evUpload = _subirEvidenciasDriveStock(p.evidencias, carpetaEvidenciaId, idReporte + "_" + codBuscado);
    if (!evUpload.exito) {
      return { exito: false, error: evUpload.error };
    }
    const urlEvidenciaFinal = evUpload.texto_ids || "";

    // 5. Actualizar Columna H (columna 8 = CANTIDAD TOTAL) en INVENTARIO GENERAL
    sheetInv.getRange(filaEncontrada, 8).setValue(stockDespues);

    // 6. Guardar registro histórico en ALTAS_BAJAS_STOCK (activo = 1)
    sheetAB.appendRow([
      idReporte,
      ahora,
      codBuscado,
      nombreArt,
      tipoAccion,
      cantNum,
      stockAntes,
      stockDespues,
      bodegaArt,
      idOds,
      motivo,
      nota,
      nombreRespFinal,
      emailResp,
      urlEvidenciaFinal,
      1
    ]);

    SpreadsheetApp.flush();

    const nuevoReporte = {
      id_reporte: idReporte,
      fecha_hora: ahora,
      codigo_art: codBuscado,
      nombre_art: nombreArt,
      tipo_accion: tipoAccion,
      cantidad: cantNum,
      stock_antes: stockAntes,
      stock_despues: stockDespues,
      bodega: bodegaArt,
      id_ods: idOds,
      motivo: motivo,
      nota: nota,
      responsable: nombreRespFinal,
      email_responsable: emailResp,
      url_evidencia: urlEvidenciaFinal
    };

    const listaActualizada = _leerAltasBajasStockSegura(ssOp, "");

    return {
      exito: true,
      reporte: nuevoReporte,
      nuevo_stock: stockDespues,
      altas_bajas: listaActualizada
    };
  } catch (err) {
    return { exito: false, error: String(err && err.message ? err.message : err) };
  } finally {
    lock.releaseLock();
  }
}

/**
 * ============================================================================
 * 12. REPORTES DE DAÑO PENDIENTES (REVISIÓN DEL ENCARGADO ANTES DE BAJA)
 * ============================================================================
 */
function _leerReportesDanoSegura(ssOp, codigoFiltroRaw) {
  const resultado = [];
  try {
    const sheetD = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.REPORTES_DANO.NOMBRE);
    if (!sheetD || sheetD.getLastRow() <= 1) return resultado;

    const codFiltro = _limpiarTextoKardex(codigoFiltroRaw).toUpperCase();
    const datos = sheetD.getDataRange().getValues();
    for (let i = 1; i < datos.length; i++) {
      const r = datos[i];
      const idDano = _limpiarTextoKardex(r[0]);
      const act = r[16];
      if (!idDano || act === 0 || String(act) === "0" || String(act).toUpperCase() === "FALSE") continue;

      const codArt = _limpiarTextoKardex(r[2]);
      if (codFiltro && codArt.toUpperCase() !== codFiltro) continue;

      resultado.push({
        id_dano: idDano,
        fecha_hora: _formatearFechaHora(r[1]),
        codigo_art: codArt,
        nombre_art: _limpiarTextoKardex(r[3]),
        cantidad: Number(r[4]) || 0,
        bodega: _limpiarTextoKardex(r[5]),
        id_ods: _limpiarTextoKardex(r[6]),
        descripcion: _limpiarTextoKardex(r[7]),
        reportado_por: _limpiarTextoKardex(r[8]),
        email_reporta: _limpiarTextoKardex(r[9]),
        estado: _limpiarTextoKardex(r[10] || "PENDIENTE").toUpperCase(),
        dictamen_nota: _limpiarTextoKardex(r[11]),
        cant_baja: Number(r[12]) || 0,
        id_reporte_stock: _limpiarTextoKardex(r[13]),
        resuelto_por: _limpiarTextoKardex(r[14]),
        fecha_resolucion: _formatearFechaHora(r[15]),
        url_evidencia: _limpiarTextoKardex(r[17])
      });
    }

    const prioridadEstado = { PENDIENTE: 0, EN_REPARACION: 1, BAJA_CONFIRMADA: 2, REPARADO: 3, SOLO_AVISO: 4 };
    resultado.sort(function (a, b) {
      const pa = prioridadEstado[a.estado] !== undefined ? prioridadEstado[a.estado] : 9;
      const pb = prioridadEstado[b.estado] !== undefined ? prioridadEstado[b.estado] : 9;
      if (pa !== pb) return pa - pb;
      return String(b.fecha_hora || "").localeCompare(String(a.fecha_hora || ""));
    });
  } catch (e) {
    Logger.log("Aviso leyendo REPORTES_DANO: " + e.message);
  }
  return resultado;
}

function apiRegistrarReporteDano(payload) {
  const lock = LockService.getScriptLock();
  const locked = lock.tryLock(15000);
  if (!locked) {
    return { exito: false, error: "El servidor está procesando otro reporte. Intenta nuevamente." };
  }
  try {
    const p = payload || {};
    const codBuscado = _limpiarTextoKardex(p.codigo_art).toUpperCase();
    const cantNum = parseInt(p.cantidad, 10);
    const idOds = _sanitizarCeldaSeguraStock(p.id_ods || "", 40);
    const descripcion = _sanitizarCeldaSeguraStock(p.descripcion || "", 320);
    const reportadoPor = _sanitizarCeldaSeguraStock(p.reportado_por || "", 100);
    const emailRep = String(p.email_reporta || "").trim().toLowerCase();

    if (!codBuscado) return { exito: false, error: "Selecciona un artículo válido." };
    if (isNaN(cantNum) || cantNum <= 0) return { exito: false, error: "Ingresa una cantidad afectada mayor a 0." };
    if (!descripcion) return { exito: false, error: "Describe brevemente el daño detectado." };

    const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
    _garantizarHojasOperacion(ssOp);

    const ssInv = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_INVENTARIO);
    const sheetInv = ssInv.getSheetByName("INVENTARIO");
    if (!sheetInv || sheetInv.getLastRow() < 4) {
      return { exito: false, error: "No se encontró la hoja INVENTARIO." };
    }

    const lastRow = sheetInv.getLastRow();
    const dataInv = sheetInv.getRange(4, 1, lastRow - 3, 12).getValues();
    let nombreArt = "";
    let bodegaArt = "";
    let stockActualArt = 0;
    let encontrado = false;

    for (let i = 0; i < dataInv.length; i++) {
      if (_limpiarTextoKardex(dataInv[i][1]).toUpperCase() === codBuscado) {
        encontrado = true;
        nombreArt = _limpiarTextoKardex(dataInv[i][2]);
        bodegaArt = _limpiarTextoKardex(dataInv[i][11] || p.bodega || "SIN BODEGA");
        const cantRawInv = dataInv[i][7];
        stockActualArt = Number(String(cantRawInv === null || cantRawInv === undefined ? "" : cantRawInv).replace(/[^0-9.-]/g, "")) || 0;
        break;
      }
    }
    if (!encontrado) {
      return { exito: false, error: "No se encontró el código '" + codBuscado + "' en INVENTARIO GENERAL." };
    }
    if (cantNum > stockActualArt) {
      return {
        exito: false,
        error: "No puedes reportar daño de " + cantNum + " pzas porque el stock total actual de " + codBuscado + " es de " + stockActualArt + " pzas."
      };
    }

    const permCheck = _validarPermisoUsuarioStockServidor(ssOp, emailRep, bodegaArt);
    if (!permCheck.permitido) {
      return { exito: false, error: permCheck.error };
    }

    const sheetD = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.REPORTES_DANO.NOMBRE);
    const hoyIso = _hoyIso().replace(/-/g, "");
    const prefijo = "DAN-" + hoyIso + "-";
    let maxSeq = 0;
    if (sheetD && sheetD.getLastRow() > 1) {
      const colIds = sheetD.getRange(2, 1, sheetD.getLastRow() - 1, 1).getValues();
      for (let k = 0; k < colIds.length; k++) {
        const val = String(colIds[k][0] || "").trim();
        if (val.indexOf(prefijo) === 0) {
          const n = parseInt(val.substring(prefijo.length), 10) || 0;
          if (n > maxSeq) maxSeq = n;
        }
      }
    }
    const seqStr = String(maxSeq + 1);
    const idDano = prefijo + (seqStr.length === 1 ? "00" + seqStr : (seqStr.length === 2 ? "0" + seqStr : seqStr));
    const ahora = _ahoraStr();
    const nomRepFinal = reportadoPor || emailRep || "Usuario autorizado";

    // Subir evidencias fotográficas a la carpeta de Bajas y Reportes (si fueron adjuntadas)
    const evDano = _subirEvidenciasDriveStock(p.evidencias, EYS_CONFIG.IDS.FOLDER_EVIDENCIA_BAJAS_REPORTES, idDano + "_" + codBuscado);
    if (!evDano.exito) {
      return { exito: false, error: evDano.error };
    }
    const urlEvidenciaDano = evDano.texto_ids || "";

    // NO descuenta stock (Columna H intacta hasta dictamen)
    sheetD.appendRow([
      idDano,
      ahora,
      codBuscado,
      nombreArt,
      cantNum,
      bodegaArt,
      idOds,
      descripcion,
      nomRepFinal,
      emailRep,
      "PENDIENTE",
      "",
      0,
      "",
      "",
      "",
      1,
      urlEvidenciaDano
    ]);
    SpreadsheetApp.flush();

    return {
      exito: true,
      id_dano: idDano,
      reportes_dano: _leerReportesDanoSegura(ssOp, "")
    };
  } catch (err) {
    return { exito: false, error: String(err && err.message ? err.message : err) };
  } finally {
    lock.releaseLock();
  }
}

function apiResolverReporteDano(payload) {
  const lock = LockService.getScriptLock();
  const locked = lock.tryLock(15000);
  if (!locked) {
    return { exito: false, error: "El servidor está procesando otro cambio. Intenta nuevamente." };
  }
  try {
    const p = payload || {};
    const idDanoTarget = _limpiarTextoKardex(p.id_dano);
    const resolucion = _limpiarTextoKardex(p.resolucion).toUpperCase();
    const dictamenNota = _sanitizarCeldaSeguraStock(p.dictamen_nota || "", 300);
    const resueltoPor = _sanitizarCeldaSeguraStock(p.resuelto_por || "", 100);
    const emailRes = String(p.email_resuelve || "").trim().toLowerCase();
    const cantBajaSolicitada = parseInt(p.cant_baja, 10) || 0;

    const estadosValidos = ["BAJA_CONFIRMADA", "EN_REPARACION", "REPARADO", "SOLO_AVISO"];
    if (!idDanoTarget || estadosValidos.indexOf(resolucion) === -1) {
      return { exito: false, error: "Resolución de reporte inválida." };
    }

    const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
    _garantizarHojasOperacion(ssOp);
    const sheetD = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.REPORTES_DANO.NOMBRE);
    if (!sheetD || sheetD.getLastRow() <= 1) {
      return { exito: false, error: "No se encontraron reportes de daño." };
    }

    const datosD = sheetD.getDataRange().getValues();
    let filaDano = -1;
    let reg = null;
    for (let i = 1; i < datosD.length; i++) {
      if (_limpiarTextoKardex(datosD[i][0]) === idDanoTarget && datosD[i][16] !== 0 && String(datosD[i][16]) !== "0") {
        filaDano = i + 1;
        reg = {
          codigo_art: _limpiarTextoKardex(datosD[i][2]).toUpperCase(),
          nombre_art: _limpiarTextoKardex(datosD[i][3]),
          cantidad: Number(datosD[i][4]) || 0,
          bodega: _limpiarTextoKardex(datosD[i][5]),
          id_ods: _limpiarTextoKardex(datosD[i][6]),
          descripcion: _limpiarTextoKardex(datosD[i][7]),
          estado_actual: _limpiarTextoKardex(datosD[i][10]).toUpperCase(),
          url_evidencia: _limpiarTextoKardex(datosD[i][17])
        };
        break;
      }
    }

    if (filaDano === -1 || !reg) {
      return { exito: false, error: "No se encontró el reporte de daño '" + idDanoTarget + "'." };
    }

    if (reg.estado_actual === "BAJA_CONFIRMADA" || reg.estado_actual === "REPARADO" || reg.estado_actual === "SOLO_AVISO") {
      return { exito: false, error: "Este reporte ya fue cerrado anteriormente (" + reg.estado_actual + ")." };
    }

    const permCheck = _validarPermisoUsuarioStockServidor(ssOp, emailRes, reg.bodega);
    if (!permCheck.permitido) {
      return { exito: false, error: permCheck.error };
    }

    const ahora = _ahoraStr();
    const nomResFinal = resueltoPor || emailRes || "Usuario autorizado";
    let idReporteStockGenerado = "";
    let nuevoStockFinal = null;
    let reporteStockObj = null;

    // Evidencias opcionales agregadas durante el dictamen (se suman separadas por coma)
    const evDict = _subirEvidenciasDriveStock(p.evidencias, EYS_CONFIG.IDS.FOLDER_EVIDENCIA_BAJAS_REPORTES, idDanoTarget + "_DICT_" + reg.codigo_art);
    if (!evDict.exito) {
      return { exito: false, error: evDict.error };
    }
    const evidenciaCombinada = _combinarIdsEvidencia(reg.url_evidencia, evDict.ids);

    if (resolucion === "BAJA_CONFIRMADA") {
      const cantBaja = cantBajaSolicitada > 0 ? Math.min(cantBajaSolicitada, reg.cantidad) : reg.cantidad;
      const ssInv = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_INVENTARIO);
      const sheetInv = ssInv.getSheetByName("INVENTARIO");
      if (!sheetInv || sheetInv.getLastRow() < 4) {
        return { exito: false, error: "No se encontró la hoja INVENTARIO." };
      }

      const lastRowInv = sheetInv.getLastRow();
      const dataInv = sheetInv.getRange(4, 1, lastRowInv - 3, 12).getValues();
      let filaInv = -1;
      let stockAntes = 0;
      for (let r = 0; r < dataInv.length; r++) {
        if (_limpiarTextoKardex(dataInv[r][1]).toUpperCase() === reg.codigo_art) {
          filaInv = r + 4;
          const cantRaw = dataInv[r][7];
          stockAntes = Number(String(cantRaw === null || cantRaw === undefined ? "" : cantRaw).replace(/[^0-9.-]/g, "")) || 0;
          break;
        }
      }
      if (filaInv === -1) {
        return { exito: false, error: "Artículo " + reg.codigo_art + " no encontrado en INVENTARIO." };
      }
      if (cantBaja > stockAntes) {
        return { exito: false, error: "Stock insuficiente: el stock actual es " + stockAntes + " pzas y solicitas dar de baja " + cantBaja + " pzas." };
      }

      nuevoStockFinal = stockAntes - cantBaja;
      sheetInv.getRange(filaInv, 8).setValue(nuevoStockFinal);

      // Generar folio STK-... en ALTAS_BAJAS_STOCK
      const sheetAB = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ALTAS_BAJAS.NOMBRE);
      const hoyIso = _hoyIso().replace(/-/g, "");
      const prefijoStk = "STK-" + hoyIso + "-";
      let maxSeq = 0;
      if (sheetAB && sheetAB.getLastRow() > 1) {
        const colIds = sheetAB.getRange(2, 1, sheetAB.getLastRow() - 1, 1).getValues();
        for (let k = 0; k < colIds.length; k++) {
          const valId = String(colIds[k][0] || "").trim();
          if (valId.indexOf(prefijoStk) === 0) {
            const numS = parseInt(valId.substring(prefijoStk.length), 10) || 0;
            if (numS > maxSeq) maxSeq = numS;
          }
        }
      }
      const seqStr = String(maxSeq + 1);
      idReporteStockGenerado = prefijoStk + (seqStr.length === 1 ? "00" + seqStr : (seqStr.length === 2 ? "0" + seqStr : seqStr));
      const notaFinalBaja = "[" + idDanoTarget + "] " + (dictamenNota || reg.descripcion);

      sheetAB.appendRow([
        idReporteStockGenerado,
        ahora,
        reg.codigo_art,
        reg.nombre_art,
        "BAJA",
        cantBaja,
        stockAntes,
        nuevoStockFinal,
        reg.bodega,
        reg.id_ods,
        "Daño irreparable / Merma",
        notaFinalBaja,
        nomResFinal,
        emailRes,
        evidenciaCombinada,
        1
      ]);

      reporteStockObj = {
        id_reporte: idReporteStockGenerado,
        fecha_hora: ahora,
        codigo_art: reg.codigo_art,
        nombre_art: reg.nombre_art,
        tipo_accion: "BAJA",
        cantidad: cantBaja,
        stock_antes: stockAntes,
        stock_despues: nuevoStockFinal,
        bodega: reg.bodega,
        id_ods: reg.id_ods,
        motivo: "Daño irreparable / Merma",
        nota: notaFinalBaja,
        responsable: nomResFinal,
        email_responsable: emailRes,
        url_evidencia: evidenciaCombinada
      };

      // Actualizar fila de REPORTES_DANO (cols 11..16 + evidencia col 18)
      sheetD.getRange(filaDano, 11, 1, 6).setValues([[
        "BAJA_CONFIRMADA",
        dictamenNota || "Baja confirmada tras revisión",
        cantBaja,
        idReporteStockGenerado,
        nomResFinal,
        ahora
      ]]);
      if (evidenciaCombinada !== reg.url_evidencia) {
        sheetD.getRange(filaDano, 18).setValue(evidenciaCombinada);
      }
    } else {
      sheetD.getRange(filaDano, 11, 1, 6).setValues([[
        resolucion,
        dictamenNota || (resolucion === "EN_REPARACION" ? "Enviado a reparación / taller" : (resolucion === "REPARADO" ? "Reparación completada y reintegrado" : "Cerrado como aviso sin baja")),
        0,
        "",
        nomResFinal,
        ahora
      ]]);
      if (evidenciaCombinada !== reg.url_evidencia) {
        sheetD.getRange(filaDano, 18).setValue(evidenciaCombinada);
      }
    }

    SpreadsheetApp.flush();

    return {
      exito: true,
      id_dano: idDanoTarget,
      resolucion: resolucion,
      codigo_art: reg.codigo_art,
      nuevo_stock: nuevoStockFinal,
      reporte_stock: reporteStockObj,
      altas_bajas: _leerAltasBajasStockSegura(ssOp, ""),
      reportes_dano: _leerReportesDanoSegura(ssOp, "")
    };
  } catch (err) {
    return { exito: false, error: String(err && err.message ? err.message : err) };
  } finally {
    lock.releaseLock();
  }
}

/**
 * ============================================================================
 * 13. EN RUTA (VIAJES ACTIVOS) Y TABLERO DE ZONAS / RUTA / LOCACIONES (KARDEX)
 * ============================================================================
 */
function _leerItemsEnRutaActivos(ssOp, codigoFiltroRaw) {
  const resultado = [];
  try {
    const sheetViajes = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.VIAJES.NOMBRE);
    const sheetDet = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.VIAJES_DETALLE.NOMBRE);
    if (!sheetViajes || sheetViajes.getLastRow() <= 1 || !sheetDet || sheetDet.getLastRow() <= 1) {
      return resultado;
    }

    const mapaViajesActivos = {};
    const dV = sheetViajes.getDataRange().getValues();
    for (let v = 1; v < dV.length; v++) {
      const rv = dV[v];
      const idV = _limpiarTextoKardex(rv[0]);
      const actV = rv[13];
      if (!idV || actV === 0 || String(actV) === "0" || String(actV).toUpperCase() === "FALSE") continue;

      let estV = _limpiarTextoKardex(rv[9] || "EN_CARGA").toUpperCase();
      if (estV === "EN_CURSO") estV = "EN_RUTA";
      if (estV !== "EN_CARGA" && estV !== "EN_RUTA") continue;

      mapaViajesActivos[idV] = {
        id_viaje: idV,
        tipo_viaje: _limpiarTextoKardex(rv[1] || "TRASLADO_BODEGA").toUpperCase(),
        bodega_origen: _limpiarTextoKardex(rv[2]),
        destino: _limpiarTextoKardex(rv[3]),
        id_ods_general: _limpiarTextoKardex(rv[4]),
        nombre_evento_general: _limpiarTextoKardex(rv[5]),
        fecha_montaje_general: _formatearFechaHora(rv[6]),
        vehiculo: _limpiarTextoKardex(rv[7]),
        chofer: _limpiarTextoKardex(rv[8]),
        estado_viaje: estV,
        fecha_salida: _formatearFechaHora(rv[10])
      };
    }

    const codFiltro = _limpiarTextoKardex(codigoFiltroRaw).toUpperCase();
    const dDet = sheetDet.getDataRange().getValues();
    for (let d = 1; d < dDet.length; d++) {
      const rd = dDet[d];
      const idDet = _limpiarTextoKardex(rd[0]);
      const idViaje = _limpiarTextoKardex(rd[1]);
      const actD = rd[16];
      if (!idDet || !idViaje || actD === 0 || String(actD) === "0" || String(actD).toUpperCase() === "FALSE") continue;

      const viaje = mapaViajesActivos[idViaje];
      if (!viaje) continue;

      let estItem = _limpiarTextoKardex(rd[15] || "EN_CARGA").toUpperCase();
      if (estItem === "EN_CURSO") estItem = "EN_RUTA";
      // Excluir ítems ya descargados/entregados en locación o cancelados (cero doble conteo)
      if (estItem !== "EN_CARGA" && estItem !== "EN_RUTA") continue;

      const codArt = _limpiarTextoKardex(rd[2]);
      const codUpper = codArt.toUpperCase();
      if (!codUpper || codUpper === "EXTRA" || codUpper === "S/C") continue;
      if (codFiltro && codUpper !== codFiltro) continue;

      // Para filas activas en EN_CARGA o EN_RUTA, col 12 (cant_enviada) siempre contiene el saldo exacto actual arriba del vehículo
      const cantRestante = Math.max(0, Number(rd[11]) || 0);
      if (cantRestante <= 0) continue;

      resultado.push({
        id_det: idDet,
        id_viaje: idViaje,
        estado_viaje: viaje.estado_viaje,
        tipo_viaje: viaje.tipo_viaje,
        bodega_origen: viaje.bodega_origen,
        destino: viaje.destino,
        vehiculo: viaje.vehiculo,
        chofer: viaje.chofer,
        fecha_salida: viaje.fecha_salida,
        codigo_art: codArt,
        nombre_art: _limpiarTextoKardex(rd[3]),
        zona_origen: _limpiarTextoKardex(rd[5]),
        zona_destino: _limpiarTextoKardex(rd[6]),
        id_ods: _limpiarTextoKardex(rd[7]) || viaje.id_ods_general,
        nombre_evento: _limpiarTextoKardex(rd[8]) || viaje.nombre_evento_general,
        locacion_nombre: _limpiarTextoKardex(rd[9]) || (viaje.tipo_viaje === "ENVIO_EVENTO" ? viaje.destino : ""),
        fecha_montaje: _formatearFechaHora(rd[10]) || viaje.fecha_montaje_general,
        cantidad: cantRestante
      });
    }
  } catch (e) {
    Logger.log("Aviso leyendo ítems en ruta activos: " + e.message);
  }
  return resultado;
}

function apiObtenerTableroZonasKardex() {
  try {
    const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);

    // 1. Mapa ligero de fotos (Col B -> Col U) desde INVENTARIO GENERAL
    const mapaFotos = {};
    try {
      const ssInv = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_INVENTARIO);
      const sheetInv = ssInv.getSheetByName("INVENTARIO");
      if (sheetInv && sheetInv.getLastRow() >= 4) {
        const lastRowInv = sheetInv.getLastRow();
        const lastColInv = Math.max(sheetInv.getLastColumn(), 21);
        const colB = sheetInv.getRange(4, 2, lastRowInv - 3, 1).getValues();
        const colU = sheetInv.getRange(4, 21, lastRowInv - 3, 1).getValues();
        for (let i = 0; i < colB.length; i++) {
          const c = _limpiarTextoKardex(colB[i][0]).toUpperCase();
          if (!c) continue;
          const fid = _extraerDriveIdFoto(colU[i][0]);
          if (fid) mapaFotos[c] = fid;
        }
      }
    } catch (eFotos) {
      Logger.log("Aviso leyendo fotos para tablero zonas: " + eFotos.message);
    }

    // 2. Mapa de ODS para enriquecer datos de hotel/evento/fecha
    const mapaOds = {};
    const sheetOds = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ODS.NOMBRE);
    if (sheetOds && sheetOds.getLastRow() > 1) {
      const dOds = sheetOds.getDataRange().getValues();
      for (let i = 1; i < dOds.length; i++) {
        const ro = dOds[i];
        const idO = _limpiarTextoKardex(ro[0]);
        const actO = ro[10];
        if (!idO || actO === 0 || String(actO) === "0" || String(actO).toUpperCase() === "FALSE") continue;
        mapaOds[idO] = {
          nombre_evento: _limpiarTextoKardex(ro[1]),
          vendedor_nombre: _limpiarTextoKardex(ro[3]),
          locacion_nombre: _limpiarTextoKardex(ro[5]),
          fecha_montaje: _formatearFechaHora(ro[6])
        };
      }
    }

    // 3. Inicializar las 6 zonas oficiales de alistamiento + Locaciones
    const zonasOficiales = [
      { zona: "BONFIL MOBILIARIO", bodega: "BONFIL", total_piezas: 0, items: [] },
      { zona: "BONFIL MANUALIDADES", bodega: "BONFIL", total_piezas: 0, items: [] },
      { zona: "BONFIL TELAS", bodega: "BONFIL", total_piezas: 0, items: [] },
      { zona: "BONFIL ILUMINACIÓN", bodega: "BONFIL", total_piezas: 0, items: [] },
      { zona: "CEDIS", bodega: "CEDIS", total_piezas: 0, items: [] },
      { zona: "PUERTO", bodega: "PUERTO", total_piezas: 0, items: [] }
    ];
    const mapaZonasObj = {};
    for (let z = 0; z < zonasOficiales.length; z++) {
      mapaZonasObj[zonasOficiales[z].zona] = zonasOficiales[z];
    }

    const locacionesItems = [];
    let totalPiezasLocaciones = 0;

    const sheetZonas = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ZONAS.NOMBRE);
    if (sheetZonas && sheetZonas.getLastRow() > 1) {
      const dZ = sheetZonas.getDataRange().getValues();
      for (let j = 1; j < dZ.length; j++) {
        const rz = dZ[j];
        const idReg = _limpiarTextoKardex(rz[0]);
        const cant = Number(rz[6]) || 0;
        const actZ = rz[12];
        if (!idReg || cant <= 0 || actZ === 0 || String(actZ) === "0" || String(actZ).toUpperCase() === "FALSE") continue;

        const zonaTxt = _limpiarTextoKardex(rz[1]);
        const zonaUpper = zonaTxt.toUpperCase();
        const codArt = _limpiarTextoKardex(rz[3]);
        const codUpper = codArt.toUpperCase();
        const idOds = _limpiarTextoKardex(rz[7]);
        const infoOds = idOds && mapaOds[idOds] ? mapaOds[idOds] : null;

        const itemObj = {
          id_reg: idReg,
          zona: zonaTxt,
          codigo_art: codArt,
          nombre_art: _limpiarTextoKardex(rz[4]),
          foto_id: mapaFotos[codUpper] || "",
          cantidad: cant,
          id_ods: idOds,
          fecha_montaje: _formatearFechaHora(rz[8]) || (infoOds ? infoOds.fecha_montaje : ""),
          locacion_nombre: _limpiarTextoKardex(rz[9]) || (infoOds ? infoOds.locacion_nombre : ""),
          nombre_evento: _limpiarTextoKardex(rz[10]) || (infoOds ? infoOds.nombre_evento : ""),
          fecha_actualizacion: _formatearFechaHora(rz[11])
        };

        if (zonaUpper === "LOCACIONES") {
          totalPiezasLocaciones += cant;
          locacionesItems.push(itemObj);
        } else {
          if (!mapaZonasObj[zonaUpper]) {
            const nuevaZ = { zona: zonaUpper, bodega: _limpiarTextoKardex(rz[2]) || "OTRA", total_piezas: 0, items: [] };
            mapaZonasObj[zonaUpper] = nuevaZ;
            zonasOficiales.push(nuevaZ);
          }
          mapaZonasObj[zonaUpper].total_piezas += cant;
          mapaZonasObj[zonaUpper].items.push(itemObj);
        }
      }
    }

    // 4. En Ruta (VIAJES + VIAJES_DETALLE activos) + Mapa de fotos de vehículos (VEHICULO Col C)
    const mapaFotosVeh = {};
    try {
      const ssCatV = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_CATALOGOS);
      const sheetVehK = ssCatV.getSheetByName("VEHICULO");
      if (sheetVehK && sheetVehK.getLastRow() > 1) {
        const dVehK = sheetVehK.getDataRange().getValues();
        for (let v = 1; v < dVehK.length; v++) {
          const nomV = _limpiarTextoKardex(dVehK[v][1]).toUpperCase();
          const idVCol = _limpiarTextoKardex(dVehK[v][0]).toUpperCase();
          const rawF = _limpiarTextoKardex(dVehK[v][2]);
          if (!rawF) continue;
          let fotoIdLimpio = "";
          if (rawF.indexOf("http") === 0) {
            const mv = rawF.match(/[-\w]{25,}/);
            if (mv) fotoIdLimpio = mv[0];
          } else if (/^[-\w]{20,}$/.test(rawF)) {
            fotoIdLimpio = rawF;
          }
          if (fotoIdLimpio) {
            if (nomV) mapaFotosVeh[nomV] = fotoIdLimpio;
            if (idVCol) mapaFotosVeh[idVCol] = fotoIdLimpio;
          }
        }
      }
    } catch (eVehF) {}

    const itemsRutaRaw = _leerItemsEnRutaActivos(ssOp, "");
    let totalPiezasRuta = 0;
    const viajesSet = {};
    const itemsRuta = itemsRutaRaw.map(function (it) {
      const codUpper = _limpiarTextoKardex(it.codigo_art).toUpperCase();
      const vehUpper = _limpiarTextoKardex(it.vehiculo).toUpperCase();
      const infoOds = it.id_ods && mapaOds[it.id_ods] ? mapaOds[it.id_ods] : null;
      totalPiezasRuta += Number(it.cantidad) || 0;
      if (it.id_viaje) viajesSet[it.id_viaje] = true;
      return {
        id_viaje: it.id_viaje,
        estado_viaje: it.estado_viaje,
        tipo_viaje: it.tipo_viaje,
        bodega_origen: it.bodega_origen,
        destino: it.destino,
        vehiculo: it.vehiculo,
        vehiculo_foto_id: mapaFotosVeh[vehUpper] || "",
        chofer: it.chofer,
        fecha_salida: it.fecha_salida,
        codigo_art: it.codigo_art,
        nombre_art: it.nombre_art,
        foto_id: mapaFotos[codUpper] || "",
        cantidad: it.cantidad,
        id_ods: it.id_ods,
        nombre_evento: it.nombre_evento || (infoOds ? infoOds.nombre_evento : ""),
        locacion_nombre: it.locacion_nombre || (infoOds ? infoOds.locacion_nombre : ""),
        fecha_montaje: it.fecha_montaje || (infoOds ? infoOds.fecha_montaje : "")
      };
    });

    return {
      exito: true,
      actualizado_en: _ahoraStr(),
      zonas_alistamiento: zonasOficiales,
      en_ruta: {
        total_piezas: totalPiezasRuta,
        viajes_activos: Object.keys(viajesSet).length,
        items: itemsRuta
      },
      locaciones: {
        total_piezas: totalPiezasLocaciones,
        items: locacionesItems
      }
    };
  } catch (err) {
    return { exito: false, error: String(err && err.message ? err.message : err) };
  }
}

/**
 * ============================================================================
 * 14. HOJAS DE SALIDA PREPARADAS (PRE-DESPACHO EN ALISTAMIENTO -> VEHÍCULO)
 * ============================================================================
 */
function _leerHojasSalidaSegura(ssOp) {
  const resultado = [];
  try {
    const sheetH = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.HOJAS_SALIDA.NOMBRE);
    if (!sheetH || sheetH.getLastRow() <= 1) return resultado;

    const detallesPorHoja = {};
    const sheetDet = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.HOJAS_SALIDA_DETALLE.NOMBRE);
    if (sheetDet && sheetDet.getLastRow() > 1) {
      const dDet = sheetDet.getDataRange().getValues();
      for (let i = 1; i < dDet.length; i++) {
        const rd = dDet[i];
        const idItem = _limpiarTextoKardex(rd[0]);
        const idHoja = _limpiarTextoKardex(rd[1]);
        const actD = rd[13];
        if (!idItem || !idHoja || actD === 0 || String(actD) === "0" || String(actD).toUpperCase() === "FALSE") continue;
        if (!detallesPorHoja[idHoja]) detallesPorHoja[idHoja] = [];
        detallesPorHoja[idHoja].push({
          id_item_hoja: idItem,
          id_hoja: idHoja,
          es_extra: (rd[2] === true || rd[2] === 1 || String(rd[2]).toUpperCase() === "TRUE" || String(rd[2]) === "1"),
          requiere_retorno: (rd[3] === true || rd[3] === 1 || String(rd[3]).toUpperCase() === "TRUE" || String(rd[3]) === "1"),
          codigo_art: _limpiarTextoKardex(rd[4]),
          nombre_art: _limpiarTextoKardex(rd[5]),
          tipo_art: _limpiarTextoKardex(rd[6] || "MOBILIARIO"),
          id_ods: _limpiarTextoKardex(rd[7]),
          fecha_montaje: _formatearFechaHora(rd[8]),
          locacion_nombre: _limpiarTextoKardex(rd[9]),
          nombre_evento: _limpiarTextoKardex(rd[10]),
          cantidad: Number(rd[11]) || 0,
          observaciones: _limpiarTextoKardex(rd[12])
        });
      }
    }

    const dH = sheetH.getDataRange().getValues();
    for (let h = 1; h < dH.length; h++) {
      const rh = dH[h];
      const idHoja = _limpiarTextoKardex(rh[0]);
      const actH = rh[15];
      if (!idHoja || actH === 0 || String(actH) === "0" || String(actH).toUpperCase() === "FALSE") continue;
      resultado.push({
        id_hoja: idHoja,
        zona_origen: _limpiarTextoKardex(rh[1]).toUpperCase(),
        bodega_origen: _limpiarTextoKardex(rh[2]).toUpperCase(),
        etiqueta: _limpiarTextoKardex(rh[3]),
        estado: _limpiarTextoKardex(rh[4] || "PREPARADA").toUpperCase(),
        id_viaje: _limpiarTextoKardex(rh[5]),
        destino_heredado: _limpiarTextoKardex(rh[6]),
        zona_destino: _limpiarTextoKardex(rh[7]),
        vehiculo_heredado: _limpiarTextoKardex(rh[8]),
        chofer_heredado: _limpiarTextoKardex(rh[9]),
        fecha_salida: _formatearFechaHora(rh[10]),
        creado_por: _limpiarTextoKardex(rh[11]),
        email_creador: _limpiarTextoKardex(rh[12]),
        fecha_creacion: _formatearFechaHora(rh[13]),
        ultima_mod: _formatearFechaHora(rh[14]),
        items: detallesPorHoja[idHoja] || []
      });
    }

    const ordenEst = { PREPARADA: 0, CARGADA: 1, ENTREGADA: 2, CON_FALTANTE: 3, CANCELADA: 4 };
    resultado.sort(function (a, b) {
      const pa = ordenEst[a.estado] !== undefined ? ordenEst[a.estado] : 9;
      const pb = ordenEst[b.estado] !== undefined ? ordenEst[b.estado] : 9;
      if (pa !== pb) return pa - pb;
      return String(b.ultima_mod || b.fecha_creacion || "").localeCompare(String(a.ultima_mod || a.fecha_creacion || ""));
    });
  } catch (e) {
    Logger.log("Aviso leyendo HOJAS_SALIDA: " + e.message);
  }
  return resultado;
}

function _validarPermisoZonaServidor(ssOp, emailRaw, zonaObjetivoRaw) {
  const email = String(emailRaw || "").trim().toLowerCase();
  if (!email) {
    return { permitido: false, error: "Debes iniciar sesión con un usuario autorizado en PERMISOS." };
  }
  const permisos = _leerHojaPermisosSegura(ssOp);
  const filasUsr = permisos.filter(function (p) {
    return String(p.usuario || "").trim().toLowerCase() === email;
  });
  if (filasUsr.length === 0) {
    return { permitido: false, error: "Tu usuario (" + email + ") no está autorizado en PERMISOS." };
  }

  const zObj = String(zonaObjetivoRaw || "").trim().toUpperCase();
  if (!zObj) return { permitido: true };
  const bObj = _obtenerBodegaBaseDeZona(zObj);

  for (let i = 0; i < filasUsr.length; i++) {
    const b = String(filasUsr[i].bodega || "").trim().toUpperCase();
    const z = String(filasUsr[i].zona || "").trim().toUpperCase();
    if ((!b && !z) || b === "TODAS" || b === "TODOS" || b === "ADMIN" || b === "GENERAL" || z === "TODAS") {
      return { permitido: true };
    }
    if (z && z === zObj) return { permitido: true };
    if (!z && b && b === bObj) return { permitido: true };
    if (zObj === "BONFIL" && (b === "BONFIL" || z.indexOf("BONFIL") === 0)) return { permitido: true };
  }
  return { permitido: false, error: "Tu usuario no tiene permiso para operar la zona " + zObj + "." };
}

function _claveItemZonaHoja(zona, codArt, idOds) {
  return String(zona || "").trim().toUpperCase() + "|" + String(codArt || "").trim().toUpperCase() + "|" + String(idOds || "").trim().toUpperCase();
}

function _obtenerMapaStockZonasServidor(sheetZonas) {
  const mapa = {};
  if (!sheetZonas || sheetZonas.getLastRow() <= 1) return mapa;
  const datos = sheetZonas.getDataRange().getValues();
  for (let i = 1; i < datos.length; i++) {
    const r = datos[i];
    if (r[12] === 0 || String(r[12]) === "0") continue;
    const cant = Number(r[6]) || 0;
    if (cant <= 0) continue;
    const k = _claveItemZonaHoja(r[1], r[3], r[7]);
    mapa[k] = (mapa[k] || 0) + cant;
  }
  return mapa;
}

function _obtenerMapaComprometidoHojasPreparadas(ssOp, idHojaExcluir) {
  const mapa = {};
  const excl = String(idHojaExcluir || "").trim();
  const hojas = _leerHojasSalidaSegura(ssOp);
  for (let i = 0; i < hojas.length; i++) {
    const h = hojas[i];
    if (h.estado !== "PREPARADA") continue;
    if (excl && h.id_hoja === excl) continue;
    for (let j = 0; j < h.items.length; j++) {
      const it = h.items[j];
      if (it.es_extra) continue;
      const k = _claveItemZonaHoja(h.zona_origen, it.codigo_art, it.id_ods);
      mapa[k] = (mapa[k] || 0) + (Number(it.cantidad) || 0);
    }
  }
  return mapa;
}

function _generarFolioHojaSalida(sheetHojas) {
  const hoyIso = _hoyIso().replace(/-/g, "");
  const prefijo = "HS-" + hoyIso + "-";
  let maxSeq = 0;
  if (sheetHojas && sheetHojas.getLastRow() > 1) {
    const colIds = sheetHojas.getRange(2, 1, sheetHojas.getLastRow() - 1, 1).getValues();
    for (let k = 0; k < colIds.length; k++) {
      const val = String(colIds[k][0] || "").trim();
      if (val.indexOf(prefijo) === 0) {
        const n = parseInt(val.substring(prefijo.length), 10) || 0;
        if (n > maxSeq) maxSeq = n;
      }
    }
  }
  const seqStr = String(maxSeq + 1);
  return prefijo + (seqStr.length === 1 ? "00" + seqStr : (seqStr.length === 2 ? "0" + seqStr : seqStr));
}

function _actualizarEstadoHojasDeViaje(ssOp, idViaje, nuevoEstado, limpiarViaje) {
  const sheetH = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.HOJAS_SALIDA.NOMBRE);
  if (!sheetH || sheetH.getLastRow() <= 1) return;
  const targetV = String(idViaje || "").trim();
  if (!targetV) return;
  const ahora = _ahoraStr();
  const datos = sheetH.getDataRange().getValues();
  for (let i = 1; i < datos.length; i++) {
    if (String(datos[i][5] || "").trim() === targetV && datos[i][15] !== 0 && String(datos[i][15]) !== "0") {
      sheetH.getRange(i + 1, 5).setValue(nuevoEstado);
      if (limpiarViaje) {
        sheetH.getRange(i + 1, 6, 1, 6).setValues([["", "", "", "", "", ""]]);
      }
      sheetH.getRange(i + 1, 15).setValue(ahora);
    }
  }
}

function apiGuardarHojaSalida(payload) {
  const lock = LockService.getScriptLock();
  const locked = lock.tryLock(15000);
  if (!locked) {
    return { exito: false, error: "El servidor está procesando otra operación. Intenta en unos segundos." };
  }
  try {
    const p = payload || {};
    const idHojaEdit = _limpiarTextoKardex(p.id_hoja);
    const zonaOrigen = _limpiarTextoKardex(p.zona_origen).toUpperCase();
    const etiqueta = _sanitizarCeldaSeguraStock(p.etiqueta || "", 100);
    const creadoPor = _sanitizarCeldaSeguraStock(p.creado_por || "", 100);
    const emailCreador = String(p.email_creador || "").trim().toLowerCase();
    const itemsRaw = Array.isArray(p.items) ? p.items : [];

    if (!zonaOrigen || zonaOrigen === "LOCACIONES") {
      return { exito: false, error: "Selecciona una Zona de Alistamiento válida para la Hoja de Salida." };
    }
    if (itemsRaw.length === 0) {
      return { exito: false, error: "Agrega al menos 1 artículo (o EXTRA) a la Hoja de Salida." };
    }

    const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
    _garantizarHojasOperacion(ssOp);

    const perm = _validarPermisoZonaServidor(ssOp, emailCreador, zonaOrigen);
    if (!perm.permitido) {
      return { exito: false, error: perm.error };
    }

    const sheetH = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.HOJAS_SALIDA.NOMBRE);
    const sheetDet = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.HOJAS_SALIDA_DETALLE.NOMBRE);
    const sheetZonas = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ZONAS.NOMBRE);

    let filaHoja = -1;
    if (idHojaEdit) {
      const dH = sheetH.getDataRange().getValues();
      for (let i = 1; i < dH.length; i++) {
        if (_limpiarTextoKardex(dH[i][0]) === idHojaEdit && dH[i][15] !== 0 && String(dH[i][15]) !== "0") {
          const estActual = _limpiarTextoKardex(dH[i][4]).toUpperCase();
          if (estActual !== "PREPARADA") {
            return { exito: false, error: "Solo se pueden editar hojas en estado PREPARADA (esta hoja está " + estActual + ")." };
          }
          filaHoja = i + 1;
          break;
        }
      }
      if (filaHoja === -1) {
        return { exito: false, error: "No se encontró la hoja " + idHojaEdit + "." };
      }
    }

    // Validar cantidades solicitadas contra stock real en zona menos otras hojas PREPARADAS
    const stockZonaMapa = _obtenerMapaStockZonasServidor(sheetZonas);
    const compMapa = _obtenerMapaComprometidoHojasPreparadas(ssOp, idHojaEdit);
    const reqPorClave = {};
    const itemsLimpios = [];

    for (let k = 0; k < itemsRaw.length; k++) {
      const it = itemsRaw[k] || {};
      const esExtra = !!it.es_extra;
      const cant = parseInt(it.cantidad, 10) || 0;
      const cod = esExtra ? "EXTRA" : _limpiarTextoKardex(it.codigo_art).toUpperCase();
      const nom = _sanitizarCeldaSeguraStock(it.nombre_art || "", 160);
      if (cant <= 0 || !nom) {
        return { exito: false, error: "Cada renglón debe tener descripción y cantidad mayor a 0." };
      }
      const idOds = _sanitizarCeldaSeguraStock(it.id_ods || (esExtra ? "EXTRA" : ""), 40);
      if (!esExtra) {
        if (!cod) return { exito: false, error: "Falta código de artículo en un renglón de inventario." };
        const clv = _claveItemZonaHoja(zonaOrigen, cod, idOds);
        reqPorClave[clv] = (reqPorClave[clv] || 0) + cant;
        const stockReal = stockZonaMapa[clv] || 0;
        const yaComp = compMapa[clv] || 0;
        const disp = Math.max(0, stockReal - yaComp);
        if (reqPorClave[clv] > disp) {
          return {
            exito: false,
            error: "Stock insuficiente en " + zonaOrigen + " para " + cod + " (ODS #" + idOds + "): solicitas " + reqPorClave[clv] + " pero hay " + disp + " disponibles (" + yaComp + " apartadas en otras hojas)."
          };
        }
      }
      itemsLimpios.push({
        es_extra: esExtra,
        requiere_retorno: esExtra ? !!it.requiere_retorno : false,
        codigo_art: cod,
        nombre_art: nom,
        tipo_art: _sanitizarCeldaSeguraStock(it.tipo_art || (esExtra ? "EXTRA" : "MOBILIARIO"), 60),
        id_ods: idOds,
        fecha_montaje: _formatearFechaHora(it.fecha_montaje || ""),
        locacion_nombre: _sanitizarCeldaSeguraStock(it.locacion_nombre || "", 120),
        nombre_evento: _sanitizarCeldaSeguraStock(it.nombre_evento || "", 120),
        cantidad: cant,
        observaciones: _sanitizarCeldaSeguraStock(it.observaciones || "", 240)
      });
    }

    const ahora = _ahoraStr();
    const bodegaOrigen = _obtenerBodegaBaseDeZona(zonaOrigen);
    let idHojaFinal = idHojaEdit;

    if (filaHoja > 0) {
      // Actualizar cabecera y soft-delete renglones previos
      sheetH.getRange(filaHoja, 4).setValue(etiqueta);
      sheetH.getRange(filaHoja, 15).setValue(ahora);
      if (sheetDet.getLastRow() > 1) {
        const dDet = sheetDet.getDataRange().getValues();
        for (let r = 1; r < dDet.length; r++) {
          if (_limpiarTextoKardex(dDet[r][1]) === idHojaFinal && dDet[r][13] !== 0 && String(dDet[r][13]) !== "0") {
            sheetDet.getRange(r + 1, 14).setValue(0);
          }
        }
      }
    } else {
      idHojaFinal = _generarFolioHojaSalida(sheetH);
      sheetH.appendRow([
        idHojaFinal,
        zonaOrigen,
        bodegaOrigen,
        etiqueta,
        "PREPARADA",
        "",
        "",
        "",
        "",
        "",
        "",
        creadoPor || emailCreador || "Usuario",
        emailCreador,
        ahora,
        ahora,
        1
      ]);
    }

    const ts = new Date().getTime();
    for (let m = 0; m < itemsLimpios.length; m++) {
      const it = itemsLimpios[m];
      sheetDet.appendRow([
        idHojaFinal + "-I" + ts + "-" + m,
        idHojaFinal,
        it.es_extra ? 1 : 0,
        it.requiere_retorno ? 1 : 0,
        it.codigo_art,
        it.nombre_art,
        it.tipo_art,
        it.id_ods,
        it.fecha_montaje,
        it.locacion_nombre,
        it.nombre_evento,
        it.cantidad,
        it.observaciones,
        1
      ]);
    }

    SpreadsheetApp.flush();
    const estadoOp = _leerEstadoOperativoCompleto(ssOp);
    return {
      exito: true,
      id_hoja: idHojaFinal,
      zonas: estadoOp.zonas,
      hojas_salida: estadoOp.hojas_salida
    };
  } catch (err) {
    return { exito: false, error: String(err && err.message ? err.message : err) };
  } finally {
    lock.releaseLock();
  }
}

function apiCancelarHojaSalida(payload) {
  const lock = LockService.getScriptLock();
  const locked = lock.tryLock(15000);
  if (!locked) return { exito: false, error: "Servidor ocupado. Intenta nuevamente." };
  try {
    const p = payload || {};
    const idHoja = _limpiarTextoKardex(p.id_hoja);
    const emailUsr = String(p.email_usuario || "").trim().toLowerCase();
    if (!idHoja) return { exito: false, error: "Folio de hoja inválido." };

    const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
    _garantizarHojasOperacion(ssOp);
    const sheetH = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.HOJAS_SALIDA.NOMBRE);
    if (!sheetH || sheetH.getLastRow() <= 1) return { exito: false, error: "No existen hojas de salida." };

    const dH = sheetH.getDataRange().getValues();
    let fila = -1;
    let zonaOrig = "";
    let estadoAct = "";
    for (let i = 1; i < dH.length; i++) {
      if (_limpiarTextoKardex(dH[i][0]) === idHoja && dH[i][15] !== 0 && String(dH[i][15]) !== "0") {
        fila = i + 1;
        zonaOrig = _limpiarTextoKardex(dH[i][1]).toUpperCase();
        estadoAct = _limpiarTextoKardex(dH[i][4]).toUpperCase();
        break;
      }
    }
    if (fila === -1) return { exito: false, error: "Hoja no encontrada." };
    if (estadoAct !== "PREPARADA") {
      return { exito: false, error: "Solo se pueden cancelar hojas en estado PREPARADA (esta hoja está " + estadoAct + ")." };
    }
    const perm = _validarPermisoZonaServidor(ssOp, emailUsr, zonaOrig);
    if (!perm.permitido) return { exito: false, error: perm.error };

    sheetH.getRange(fila, 5).setValue("CANCELADA");
    sheetH.getRange(fila, 15).setValue(_ahoraStr());
    SpreadsheetApp.flush();

    return {
      exito: true,
      id_hoja: idHoja,
      hojas_salida: _leerHojasSalidaSegura(ssOp)
    };
  } catch (err) {
    return { exito: false, error: String(err && err.message ? err.message : err) };
  } finally {
    lock.releaseLock();
  }
}

function apiSubirHojaAViaje(payload) {
  const lock = LockService.getScriptLock();
  const locked = lock.tryLock(15000);
  if (!locked) return { exito: false, error: "Servidor ocupado. Intenta nuevamente en unos segundos." };
  try {
    const p = payload || {};
    const idViaje = _limpiarTextoKardex(p.id_viaje);
    const idHojaExistente = _limpiarTextoKardex(p.id_hoja);
    const zonaOrigenParam = _limpiarTextoKardex(p.zona_origen).toUpperCase();
    const zonaDestinoElegida = _limpiarTextoKardex(p.zona_destino).toUpperCase();
    const etiquetaParam = _sanitizarCeldaSeguraStock(p.etiqueta || "", 100);
    const emailUsr = String(p.email_usuario || p.email_creador || "").trim().toLowerCase();
    const nomUsr = _sanitizarCeldaSeguraStock(p.usuario_nombre || p.creado_por || "", 100);
    const itemsEditados = Array.isArray(p.items) ? p.items : null;

    if (!idViaje) return { exito: false, error: "Falta indicar el vehículo/viaje destino." };

    const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
    _garantizarHojasOperacion(ssOp);
    const sheetViajes = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.VIAJES.NOMBRE);
    const sheetDetV = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.VIAJES_DETALLE.NOMBRE);
    const sheetZonas = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ZONAS.NOMBRE);
    const sheetHist = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.HISTORIAL.NOMBRE);
    const sheetH = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.HOJAS_SALIDA.NOMBRE);
    const sheetDetH = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.HOJAS_SALIDA_DETALLE.NOMBRE);

    // 1. Buscar el viaje activo
    const dV = sheetViajes.getDataRange().getValues();
    let infoViaje = null;
    for (let v = 1; v < dV.length; v++) {
      if (_limpiarTextoKardex(dV[v][0]) === idViaje && dV[v][13] !== 0 && String(dV[v][13]) !== "0") {
        infoViaje = {
          tipo_viaje: _limpiarTextoKardex(dV[v][1] || "TRASLADO_BODEGA").toUpperCase(),
          bodega_origen: _limpiarTextoKardex(dV[v][2]).toUpperCase(),
          destino: _limpiarTextoKardex(dV[v][3]),
          id_ods_general: _limpiarTextoKardex(dV[v][4]),
          nombre_evento_general: _limpiarTextoKardex(dV[v][5]),
          fecha_montaje_general: _formatearFechaHora(dV[v][6]),
          vehiculo: _limpiarTextoKardex(dV[v][7]),
          chofer: _limpiarTextoKardex(dV[v][8]),
          estado: _limpiarTextoKardex(dV[v][9] || "EN_CARGA").toUpperCase(),
          fecha_salida: _formatearFechaHora(dV[v][10])
        };
        break;
      }
    }
    if (!infoViaje) return { exito: false, error: "No se encontró el viaje " + idViaje + "." };
    if (infoViaje.estado !== "EN_CARGA" && infoViaje.estado !== "EN_RUTA") {
      return { exito: false, error: "Solo se pueden subir hojas cuando el vehículo está en Andén o en Ruta." };
    }

    // 2. Resolver si es hoja preparada existente o creación al momento
    let filaHoja = -1;
    let idHojaFinal = idHojaExistente;
    let zonaOrigenFinal = zonaOrigenParam;
    let etiquetaFinal = etiquetaParam;
    let itemsBase = [];

    if (idHojaExistente) {
      const hojasAll = _leerHojasSalidaSegura(ssOp);
      const hojaObj = hojasAll.find(function (x) { return x.id_hoja === idHojaExistente; });
      if (!hojaObj) return { exito: false, error: "No se encontró la Hoja de Salida " + idHojaExistente + "." };
      if (hojaObj.estado !== "PREPARADA") {
        return { exito: false, error: "La hoja " + idHojaExistente + " ya no está PREPARADA (estado actual: " + hojaObj.estado + ")." };
      }
      zonaOrigenFinal = hojaObj.zona_origen;
      if (!etiquetaFinal) etiquetaFinal = hojaObj.etiqueta;
      itemsBase = itemsEditados ? itemsEditados : hojaObj.items;

      const dH = sheetH.getDataRange().getValues();
      for (let i = 1; i < dH.length; i++) {
        if (_limpiarTextoKardex(dH[i][0]) === idHojaExistente && dH[i][15] !== 0 && String(dH[i][15]) !== "0") {
          filaHoja = i + 1;
          break;
        }
      }
    } else {
      if (!zonaOrigenFinal || zonaOrigenFinal === "LOCACIONES") {
        return { exito: false, error: "Selecciona una Zona de Alistamiento válida para crear la hoja." };
      }
      itemsBase = itemsEditados || [];
    }

    if (!itemsBase || itemsBase.length === 0) {
      return { exito: false, error: "La hoja debe contener al menos 1 artículo para subir al vehículo." };
    }

    const perm = _validarPermisoZonaServidor(ssOp, emailUsr, zonaOrigenFinal);
    if (!perm.permitido) return { exito: false, error: perm.error };

    // 3. Validar stock real disponible en ZONAS_ALISTAMIENTO (restando otras hojas PREPARADAS)
    const stockZonaMapa = _obtenerMapaStockZonasServidor(sheetZonas);
    const compOtros = _obtenerMapaComprometidoHojasPreparadas(ssOp, idHojaExistente);
    const reqPorClave = {};
    const itemsFinales = [];

    for (let k = 0; k < itemsBase.length; k++) {
      const it = itemsBase[k] || {};
      const esExtra = !!it.es_extra || String(it.codigo_art || "").toUpperCase() === "EXTRA";
      const cant = parseInt(it.cantidad, 10) || 0;
      const cod = esExtra ? "EXTRA" : _limpiarTextoKardex(it.codigo_art).toUpperCase();
      const nom = _sanitizarCeldaSeguraStock(it.nombre_art || "", 160);
      if (cant <= 0 || !nom) {
        return { exito: false, error: "Cada renglón debe tener descripción y cantidad mayor a 0." };
      }
      const idOds = _sanitizarCeldaSeguraStock(it.id_ods || infoViaje.id_ods_general || (esExtra ? "EXTRA" : ""), 40);
      if (!esExtra) {
        const clv = _claveItemZonaHoja(zonaOrigenFinal, cod, idOds);
        reqPorClave[clv] = (reqPorClave[clv] || 0) + cant;
        const stockReal = stockZonaMapa[clv] || 0;
        const yaComp = compOtros[clv] || 0;
        const disp = Math.max(0, stockReal - yaComp);
        if (reqPorClave[clv] > disp) {
          return {
            exito: false,
            error: "No hay suficientes piezas en " + zonaOrigenFinal + " de " + cod + " (ODS #" + idOds + "): solicitas " + reqPorClave[clv] + ", disponibles " + disp + "."
          };
        }
      }
      itemsFinales.push({
        es_extra: esExtra,
        requiere_retorno: esExtra ? !!it.requiere_retorno : false,
        codigo_art: cod,
        nombre_art: nom,
        tipo_art: _sanitizarCeldaSeguraStock(it.tipo_art || (esExtra ? "EXTRA" : "MOBILIARIO"), 60),
        id_ods: idOds,
        fecha_montaje: _formatearFechaHora(it.fecha_montaje || infoViaje.fecha_montaje_general || ""),
        locacion_nombre: infoViaje.tipo_viaje === "ENVIO_EVENTO" ? infoViaje.destino : _sanitizarCeldaSeguraStock(it.locacion_nombre || "", 120),
        nombre_evento: _sanitizarCeldaSeguraStock(it.nombre_evento || infoViaje.nombre_evento_general || "", 120),
        cantidad: cant,
        observaciones: _sanitizarCeldaSeguraStock(it.observaciones || "", 240)
      });
    }

    // 4. Guardar o actualizar la Hoja de Salida en HOJAS_SALIDA + HOJAS_SALIDA_DETALLE
    const ahora = _ahoraStr();
    const bodegaOrig = _obtenerBodegaBaseDeZona(zonaOrigenFinal);
    const zonaDestCab = infoViaje.tipo_viaje === "ENVIO_EVENTO"
      ? "LOCACIONES"
      : (zonaDestinoElegida || infoViaje.destino);

    if (filaHoja > 0) {
      sheetH.getRange(filaHoja, 4, 1, 8).setValues([[
        etiquetaFinal,
        "CARGADA",
        idViaje,
        infoViaje.destino,
        zonaDestCab,
        infoViaje.vehiculo,
        infoViaje.chofer,
        infoViaje.fecha_salida || ahora
      ]]);
      sheetH.getRange(filaHoja, 15).setValue(ahora);

      // Si hubo ajustes justo antes de subir, reemplazar detalle (soft-delete previo)
      if (itemsEditados) {
        if (sheetDetH.getLastRow() > 1) {
          const dDetH = sheetDetH.getDataRange().getValues();
          for (let r = 1; r < dDetH.length; r++) {
            if (_limpiarTextoKardex(dDetH[r][1]) === idHojaFinal && dDetH[r][13] !== 0 && String(dDetH[r][13]) !== "0") {
              sheetDetH.getRange(r + 1, 14).setValue(0);
            }
          }
        }
        const tsH = new Date().getTime();
        for (let m = 0; m < itemsFinales.length; m++) {
          const it = itemsFinales[m];
          sheetDetH.appendRow([
            idHojaFinal + "-I" + tsH + "-" + m,
            idHojaFinal,
            it.es_extra ? 1 : 0,
            it.requiere_retorno ? 1 : 0,
            it.codigo_art,
            it.nombre_art,
            it.tipo_art,
            it.id_ods,
            it.fecha_montaje,
            it.locacion_nombre,
            it.nombre_evento,
            it.cantidad,
            it.observaciones,
            1
          ]);
        }
      }
    } else {
      idHojaFinal = _generarFolioHojaSalida(sheetH);
      sheetH.appendRow([
        idHojaFinal,
        zonaOrigenFinal,
        bodegaOrig,
        etiquetaFinal || ("Al momento · " + idViaje),
        "CARGADA",
        idViaje,
        infoViaje.destino,
        zonaDestCab,
        infoViaje.vehiculo,
        infoViaje.chofer,
        infoViaje.fecha_salida || ahora,
        nomUsr || emailUsr || "Usuario",
        emailUsr,
        ahora,
        ahora,
        1
      ]);
      const tsH2 = new Date().getTime();
      for (let m = 0; m < itemsFinales.length; m++) {
        const it = itemsFinales[m];
        sheetDetH.appendRow([
          idHojaFinal + "-I" + tsH2 + "-" + m,
          idHojaFinal,
          it.es_extra ? 1 : 0,
          it.requiere_retorno ? 1 : 0,
          it.codigo_art,
          it.nombre_art,
          it.tipo_art,
          it.id_ods,
          it.fecha_montaje,
          it.locacion_nombre,
          it.nombre_evento,
          it.cantidad,
          it.observaciones,
          1
        ]);
      }
    }

    // 5. Mover automáticamente de ZONAS_ALISTAMIENTO -> VIAJES_DETALLE + HISTORIAL
    const estadoItemNuevo = infoViaje.estado === "EN_RUTA" ? "EN_RUTA" : "EN_CARGA";
    const tsV = new Date().getTime();

    for (let j = 0; j < itemsFinales.length; j++) {
      const it = itemsFinales[j];
      let zonaDestItem = "LOCACIONES";
      if (infoViaje.tipo_viaje !== "ENVIO_EVENTO") {
        if (zonaDestinoElegida) {
          zonaDestItem = zonaDestinoElegida;
        } else if (infoViaje.destino.toUpperCase() === "BONFIL") {
          zonaDestItem = _resolverZonaBonfilPorTipo(it.tipo_art, "");
        } else {
          zonaDestItem = infoViaje.destino.toUpperCase();
        }
      }

      if (!it.es_extra) {
        _modificarStockZona(sheetZonas, {
          zona: zonaOrigenFinal,
          codigo_art: it.codigo_art,
          nombre_art: it.nombre_art,
          tipo_art: it.tipo_art,
          id_ods: it.id_ods,
          fecha_montaje: it.fecha_montaje,
          locacion_nombre: it.locacion_nombre,
          nombre_evento: it.nombre_evento,
          delta: -it.cantidad
        });
      }

      const idDet = idViaje + "-D" + tsV + "-" + j + "-" + Math.floor(Math.random() * 90 + 10);
      sheetDetV.appendRow([
        idDet,
        idViaje,
        it.codigo_art,
        it.nombre_art,
        it.tipo_art,
        zonaOrigenFinal,
        zonaDestItem,
        it.id_ods,
        it.nombre_evento,
        it.locacion_nombre,
        it.fecha_montaje,
        it.cantidad,
        0,
        0,
        it.observaciones,
        estadoItemNuevo,
        1,
        idHojaFinal
      ]);

      _registrarHistorial(sheetHist, {
        fecha_hora: ahora,
        id_viaje: idViaje,
        tipo_movimiento: "CARGA_ANDEN",
        bodega_origen: infoViaje.bodega_origen,
        zona_origen: zonaOrigenFinal,
        bodega_destino: infoViaje.tipo_viaje === "ENVIO_EVENTO" ? "LOCACIONES" : infoViaje.destino,
        zona_destino: zonaDestItem,
        id_ods: it.id_ods,
        nombre_evento: it.nombre_evento,
        locacion_nombre: it.locacion_nombre,
        vendedor_nombre: "",
        fecha_ods: it.fecha_montaje,
        codigo_art: it.codigo_art,
        nombre_art: it.nombre_art,
        cantidad: it.cantidad,
        vehiculo: infoViaje.vehiculo,
        chofer: infoViaje.chofer,
        novedad: it.observaciones,
        resumen_texto: "[" + idHojaFinal + "] ODS " + it.id_ods + " x " + it.cantidad + " (" + it.nombre_art + ") subido al vehículo " + idViaje + " desde " + zonaOrigenFinal + " → " + zonaDestItem
      });
    }

    SpreadsheetApp.flush();
    const estadoOp = _leerEstadoOperativoCompleto(ssOp);
    return {
      exito: true,
      id_hoja: idHojaFinal,
      id_viaje: idViaje,
      zonas: estadoOp.zonas,
      viajes: estadoOp.viajes,
      historial: estadoOp.historial,
      hojas_salida: estadoOp.hojas_salida
    };
  } catch (err) {
    return { exito: false, error: String(err && err.message ? err.message : err) };
  } finally {
    lock.releaseLock();
  }
}

function apiBajarHojaDeViaje(payload) {
  const lock = LockService.getScriptLock();
  const locked = lock.tryLock(15000);
  if (!locked) return { exito: false, error: "Servidor ocupado. Intenta nuevamente." };
  try {
    const p = payload || {};
    const idViaje = _limpiarTextoKardex(p.id_viaje);
    const idHoja = _limpiarTextoKardex(p.id_hoja);
    const emailUsr = String(p.email_usuario || "").trim().toLowerCase();
    if (!idViaje || !idHoja) return { exito: false, error: "Faltan datos de viaje u hoja." };

    const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
    _garantizarHojasOperacion(ssOp);
    const sheetViajes = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.VIAJES.NOMBRE);
    const sheetDetV = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.VIAJES_DETALLE.NOMBRE);
    const sheetZonas = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ZONAS.NOMBRE);
    const sheetH = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.HOJAS_SALIDA.NOMBRE);

    const dV = sheetViajes.getDataRange().getValues();
    let estViaje = "";
    for (let v = 1; v < dV.length; v++) {
      if (_limpiarTextoKardex(dV[v][0]) === idViaje && dV[v][13] !== 0 && String(dV[v][13]) !== "0") {
        estViaje = _limpiarTextoKardex(dV[v][9]).toUpperCase();
        break;
      }
    }
    if (estViaje !== "EN_CARGA") {
      return { exito: false, error: "Solo puedes bajar una hoja completa mientras el vehículo está en Andén (EN_CARGA)." };
    }

    const dDet = sheetDetV.getDataRange().getValues();
    let zonaHoja = "";
    let countBajados = 0;
    for (let d = 1; d < dDet.length; d++) {
      const rd = dDet[d];
      if (_limpiarTextoKardex(rd[1]) === idViaje && _limpiarTextoKardex(rd[17]) === idHoja && rd[16] !== 0 && String(rd[16]) !== "0") {
        zonaHoja = _limpiarTextoKardex(rd[5]).toUpperCase();
        break;
      }
    }
    if (zonaHoja) {
      const perm = _validarPermisoZonaServidor(ssOp, emailUsr, zonaHoja);
      if (!perm.permitido) return { exito: false, error: perm.error };
    }

    for (let d = 1; d < dDet.length; d++) {
      const rd = dDet[d];
      if (_limpiarTextoKardex(rd[1]) !== idViaje || _limpiarTextoKardex(rd[17]) !== idHoja) continue;
      if (rd[16] === 0 || String(rd[16]) === "0") continue;

      const codArt = _limpiarTextoKardex(rd[2]);
      const cantEnv = Number(rd[11]) || 0;
      if (codArt.toUpperCase() !== "EXTRA" && codArt.toUpperCase() !== "S/C" && cantEnv > 0) {
        _modificarStockZona(sheetZonas, {
          zona: _limpiarTextoKardex(rd[5]),
          codigo_art: codArt,
          nombre_art: _limpiarTextoKardex(rd[3]),
          tipo_art: _limpiarTextoKardex(rd[4]),
          id_ods: _limpiarTextoKardex(rd[7]),
          fecha_montaje: _formatearFechaHora(rd[10]),
          locacion_nombre: _limpiarTextoKardex(rd[9]),
          nombre_evento: _limpiarTextoKardex(rd[8]),
          delta: cantEnv
        });
      }
      sheetDetV.getRange(d + 1, 16).setValue("BAJADO_ANDEN");
      sheetDetV.getRange(d + 1, 17).setValue(0);
      countBajados++;
    }

    // Devolver la Hoja a estado PREPARADA
    const dH = sheetH.getDataRange().getValues();
    for (let h = 1; h < dH.length; h++) {
      if (_limpiarTextoKardex(dH[h][0]) === idHoja && dH[h][15] !== 0 && String(dH[h][15]) !== "0") {
        sheetH.getRange(h + 1, 5).setValue("PREPARADA");
        sheetH.getRange(h + 1, 6, 1, 6).setValues([["", "", "", "", "", ""]]);
        sheetH.getRange(h + 1, 15).setValue(_ahoraStr());
        break;
      }
    }

    SpreadsheetApp.flush();
    const estadoOp = _leerEstadoOperativoCompleto(ssOp);
    return {
      exito: true,
      bajados: countBajados,
      zonas: estadoOp.zonas,
      viajes: estadoOp.viajes,
      historial: estadoOp.historial,
      hojas_salida: estadoOp.hojas_salida
    };
  } catch (err) {
    return { exito: false, error: String(err && err.message ? err.message : err) };
  } finally {
    lock.releaseLock();
  }
}

function apiAjustarItemEnViaje(payload) {
  const lock = LockService.getScriptLock();
  const locked = lock.tryLock(15000);
  if (!locked) return { exito: false, error: "Servidor ocupado. Intenta nuevamente." };
  try {
    const p = payload || {};
    const idViaje = _limpiarTextoKardex(p.id_viaje);
    const idDet = _limpiarTextoKardex(p.id_det);
    const nuevaCant = parseInt(p.nueva_cantidad, 10) || 0;
    const nuevaObs = _sanitizarCeldaSeguraStock(p.nueva_observacion !== undefined ? p.nueva_observacion : "", 240);
    const nuevaZonaDest = _limpiarTextoKardex(p.nueva_zona_destino).toUpperCase();
    const emailUsr = String(p.email_usuario || "").trim().toLowerCase();

    if (!idViaje || !idDet || nuevaCant <= 0) {
      return { exito: false, error: "Ingresa una cantidad válida mayor a 0." };
    }

    const ssOp = SpreadsheetApp.openById(EYS_CONFIG.IDS.SS_OPERACION);
    _garantizarHojasOperacion(ssOp);
    const sheetViajes = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.VIAJES.NOMBRE);
    const sheetDetV = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.VIAJES_DETALLE.NOMBRE);
    const sheetZonas = ssOp.getSheetByName(EYS_CONFIG.HOJAS_OP.ZONAS.NOMBRE);

    const dV = sheetViajes.getDataRange().getValues();
    let estViaje = "";
    for (let v = 1; v < dV.length; v++) {
      if (_limpiarTextoKardex(dV[v][0]) === idViaje && dV[v][13] !== 0 && String(dV[v][13]) !== "0") {
        estViaje = _limpiarTextoKardex(dV[v][9]).toUpperCase();
        break;
      }
    }
    if (estViaje !== "EN_CARGA") {
      return { exito: false, error: "Solo se pueden ajustar cantidades mientras el vehículo está en Andén (EN_CARGA)." };
    }

    const dDet = sheetDetV.getDataRange().getValues();
    let filaDet = -1;
    let rdTarget = null;
    for (let d = 1; d < dDet.length; d++) {
      if (_limpiarTextoKardex(dDet[d][0]) === idDet && _limpiarTextoKardex(dDet[d][1]) === idViaje && dDet[d][16] !== 0 && String(dDet[d][16]) !== "0") {
        filaDet = d + 1;
        rdTarget = dDet[d];
        break;
      }
    }
    if (filaDet === -1 || !rdTarget) {
      return { exito: false, error: "Renglón no encontrado en el vehículo." };
    }

    const codArt = _limpiarTextoKardex(rdTarget[2]);
    const nomArt = _limpiarTextoKardex(rdTarget[3]);
    const tipoArt = _limpiarTextoKardex(rdTarget[4]);
    const zonaOrig = _limpiarTextoKardex(rdTarget[5]).toUpperCase();
    const idOds = _limpiarTextoKardex(rdTarget[7]);
    const nomEv = _limpiarTextoKardex(rdTarget[8]);
    const locNom = _limpiarTextoKardex(rdTarget[9]);
    const fMont = _formatearFechaHora(rdTarget[10]);
    const cantActual = Number(rdTarget[11]) || 0;
    const esExtra = (codArt.toUpperCase() === "EXTRA" || codArt.toUpperCase() === "S/C");

    const perm = _validarPermisoZonaServidor(ssOp, emailUsr, zonaOrig);
    if (!perm.permitido) return { exito: false, error: perm.error };

    const diff = nuevaCant - cantActual; // >0 necesita más de zona; <0 devuelve a zona
    if (!esExtra && diff !== 0) {
      if (diff > 0) {
        const stockZonaMapa = _obtenerMapaStockZonasServidor(sheetZonas);
        const compMapa = _obtenerMapaComprometidoHojasPreparadas(ssOp, "");
        const clv = _claveItemZonaHoja(zonaOrig, codArt, idOds);
        const disp = Math.max(0, (stockZonaMapa[clv] || 0) - (compMapa[clv] || 0));
        if (diff > disp) {
          return { exito: false, error: "Solo hay " + disp + " pieza(s) adicionales disponibles en " + zonaOrig + " para aumentar este renglón." };
        }
      }
      _modificarStockZona(sheetZonas, {
        zona: zonaOrig,
        codigo_art: codArt,
        nombre_art: nomArt,
        tipo_art: tipoArt,
        id_ods: idOds,
        fecha_montaje: fMont,
        locacion_nombre: locNom,
        nombre_evento: nomEv,
        delta: -diff
      });
    }

    sheetDetV.getRange(filaDet, 12).setValue(nuevaCant);
    sheetDetV.getRange(filaDet, 15).setValue(nuevaObs);
    if (nuevaZonaDest) {
      sheetDetV.getRange(filaDet, 7).setValue(nuevaZonaDest);
    }

    SpreadsheetApp.flush();
    const estadoOp = _leerEstadoOperativoCompleto(ssOp);
    return {
      exito: true,
      zonas: estadoOp.zonas,
      viajes: estadoOp.viajes,
      historial: estadoOp.historial,
      hojas_salida: estadoOp.hojas_salida
    };
  } catch (err) {
    return { exito: false, error: String(err && err.message ? err.message : err) };
  } finally {
    lock.releaseLock();
  }
}
