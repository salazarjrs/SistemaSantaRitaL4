// ===== Pantalla de historial (una sola lógica para las 7 máquinas) =====
// Se muestran TODOS los registros de la máquina en una sola página (scroll normal).
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", function () {
    var maq = buscarMaquina(document.body.dataset.maquina);
    if (!maq) return;
    var estado = { texto: "", orden: "asc" };
    var todos = RegistrosService.listar(maq.id); // solo los registros de ESTA máquina

    function $(id) { return document.getElementById(id); }
    document.title = "Registro de " + maq.nombre;
    $("titulo").textContent = "Registro de " + maq.nombre;
    $("volver").href = Rutas.inicio();
    $("btn-nuevo").href = Rutas.nuevo(maq.id);

    // Tarjetas de resumen (se calculan con los datos de la máquina)
    $("stat-total").textContent = todos.length;
    $("stat-maquina").textContent = maq.nombre;
    var ultimo = todos.reduce(function (m, r) { return !m || r.id > m.id ? r : m; }, null);
    $("stat-ultimo").textContent = ultimo ? "ID " + ultimo.id + " · " + formatearFecha(ultimo.fecha) : "Sin registros";

    function dibujar() {
      var lista = ordenarPorId(filtrarPorId(todos, estado.texto), estado.orden);

      $("cuerpo").innerHTML = lista.map(function (r) {
        return "<tr>" +
          '<td class="col-id" data-label="ID">' + r.id + "</td>" +
          '<td data-label="Fecha">' + formatearFecha(r.fecha) + "</td>" +
          '<td data-label="Hora">' + escapeHtml(r.hora) + "</td>" +
          '<td data-label="Número de campaña">' + escapeHtml(r.campana) + "</td>" +
          '<td data-label="Operador">' + escapeHtml(r.operador) + "</td>" +
          '<td class="acciones">' +
          '<a class="btn btn-quebranzon btn-chico" href="' + Rutas.quebranzon(maq.id, r.id) + '">Quebrazón</a>' +
          '<a class="btn btn-claro btn-chico" href="' + Rutas.ver(maq.id, r.id) + '">Ver</a>' +
          '<a class="btn btn-primario btn-chico" href="' + Rutas.editar(maq.id, r.id) + '">Editar</a></td></tr>';
      }).join("");

      $("sin-resultados").hidden = lista.length !== 0;
      $("resumen").textContent = "Mostrando " + lista.length + " de " + todos.length + " registros";
      $("btn-asc").classList.toggle("activo", estado.orden === "asc");
      $("btn-desc").classList.toggle("activo", estado.orden === "desc");
    }

    $("buscar").addEventListener("input", function (e) { estado.texto = e.target.value; dibujar(); });
    $("btn-asc").addEventListener("click", function () { estado.orden = "asc"; dibujar(); });
    $("btn-desc").addEventListener("click", function () { estado.orden = "desc"; dibujar(); });
    dibujar();
  });
}
