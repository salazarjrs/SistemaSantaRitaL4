// ===== Datos generales y funciones de ayuda (compartidas por todas las páginas) =====
const MAQUINAS = [
  { id: "despaletizadora-l4", nombre: "Despaletizadora L4", icono: "despaletizadora" },
  { id: "capsuladora-l4",     nombre: "Capsuladora L4",     icono: "capsuladora" },
  { id: "llenadora-l4",       nombre: "Llenadora L4",       icono: "llenadora" },
  { id: "etiquetadora-l4",    nombre: "Etiquetadora L4",    icono: "etiquetadora" },
  { id: "armadora-l4",        nombre: "Armadora L4",        icono: "armadora" },
  { id: "encajonadora-l4",    nombre: "Encajonadora L4",    icono: "encajonadora" },
  { id: "paletizadora-l4",    nombre: "Paletizadora L4",    icono: "paletizadora" }
];


// Iconos en SVG (dibujos simples de línea), uno por máquina
var ICONOS = {
  despaletizadora: '<rect x="4" y="14" width="16" height="3"/><path d="M6 17v3M12 17v3M18 17v3"/><rect x="6" y="9" width="12" height="3"/><path d="M12 6V2M9 5l3-3 3 3"/>',
  capsuladora: '<rect x="9" y="2" width="6" height="4" rx="1"/><path d="M9 6v3c0 1-3 2-3 5v6a1 1 0 001 1h10a1 1 0 001-1v-6c0-3-3-4-3-5V6"/>',
  llenadora: '<path d="M12 2c-1.5 2-2 3-2 4a2 2 0 004 0c0-1-.5-2-2-4z"/><path d="M5 12h14l-2 9H7z"/>',
  etiquetadora: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
  armadora: '<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  encajonadora: '<rect x="3" y="10" width="18" height="10" rx="1"/><path d="M7 10V5M12 10V3M17 10V5M3 14h18"/>',
  paletizadora: '<rect x="4" y="17" width="16" height="3"/><rect x="5" y="11" width="6" height="6"/><rect x="13" y="11" width="6" height="6"/><rect x="9" y="5" width="6" height="6"/>'
};

function buscarMaquina(id) {
  return MAQUINAS.find(function (m) { return m.id === id; });
}

function escapeHtml(texto) {
  return String(texto).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

function formatearFecha(iso) { // 2026-01-05 -> 05/01/2026
  var p = String(iso).split("-");
  return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : iso;
}

function mostrarMensaje(texto, tipo) {
  var caja = document.createElement("div");
  caja.id = "mensaje";
  caja.className = tipo || "ok";
  caja.textContent = texto;
  document.body.appendChild(caja);
  setTimeout(function () { caja.remove(); }, 3500);
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", function () {
    // Mensaje guardado antes de cambiar de página (ej. "Registro guardado")
    var pendiente = sessionStorage.getItem("sr_mensaje");
    if (pendiente) { sessionStorage.removeItem("sr_mensaje"); mostrarMensaje(pendiente, "ok"); }

    // Pantalla principal: dibujar las 7 tarjetas
    var cont = document.getElementById("maquinas");
    if (cont) {
      cont.innerHTML = MAQUINAS.map(function (m) {
        return '<a class="tarjeta" href="' + Rutas.historial(m.id) + '">' +
          '<span class="icono"><svg viewBox="0 0 24 24" aria-hidden="true">' + ICONOS[m.icono] + '</svg></span>' +
          '<h3>' + m.nombre + '</h3><span class="tarjeta-descripcion">Línea 4 · Producción</span>' +
          '<span class="tarjeta-accion"><span>Ingresar a máquina</span>' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>';
      }).join("");
    }
  });
}
