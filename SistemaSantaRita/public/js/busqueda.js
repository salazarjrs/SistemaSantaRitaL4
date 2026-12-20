// ===== Funciones puras: filtrar y ordenar (no tocan la pantalla) =====
function filtrarPorId(registros, texto) {
  texto = String(texto).trim();
  if (texto === "") return registros;
  return registros.filter(function (r) { return String(r.id).indexOf(texto) !== -1; });
}

function ordenarPorId(registros, direccion) { // "asc" o "desc"
  var copia = registros.slice();
  copia.sort(function (a, b) { return direccion === "asc" ? a.id - b.id : b.id - a.id; });
  return copia;
}
