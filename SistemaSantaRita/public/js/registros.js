// ===== Servicio de datos =====
// AHORA: datos de PRUEBA guardados en el navegador (localStorage).
// DESPUÉS: solo hay que reemplazar el contenido de estas 4 funciones por llamadas
// al servidor (Node + Express + Microsoft Graph). El resto del sistema no cambia.
var RegistrosService = {
  _clave: function (maq) { return "sr_prueba_registros_" + maq; },

  _semilla: function (maq) {
    var idx = MAQUINAS.findIndex(function (m) { return m.id === maq; });
    var cantidad = 12 + idx * 3; // cada máquina tiene una cantidad distinta
    var operadores = ["Operador de prueba A", "Operador de prueba B", "Operador de prueba C"];
    var lista = [];
    for (var i = 0; i < cantidad; i++) {
      var f = new Date(2026, 0, 5 + i);
      lista.push({
        id: 101 + i,
        fecha: f.getFullYear() + "-" + String(f.getMonth() + 1).padStart(2, "0") + "-" + String(f.getDate()).padStart(2, "0"),
        hora: String(6 + (i % 12)).padStart(2, "0") + ":" + (i % 2 ? "30" : "00"),
        campana: "CAMP-PRUEBA-" + String(1 + Math.floor(i / 3)).padStart(3, "0"), // se repite a propósito
        operador: operadores[i % 3],
        esPrueba: true
      });
    }
    return lista;
  },

  listar: function (maq) {
    var guardado = localStorage.getItem(this._clave(maq));
    if (!guardado) {
      var datos = this._semilla(maq);
      localStorage.setItem(this._clave(maq), JSON.stringify(datos));
      return datos;
    }
    return JSON.parse(guardado);
  },

  obtener: function (maq, id) {
    return this.listar(maq).find(function (r) { return r.id === Number(id); });
  },

  crear: function (maq, datos) {
    var lista = this.listar(maq);
    var mayor = lista.reduce(function (m, r) { return Math.max(m, r.id); }, 100);
    var nuevo = { id: mayor + 1, fecha: datos.fecha, hora: datos.hora, campana: datos.campana, operador: datos.operador, esPrueba: true };
    lista.push(nuevo);
    localStorage.setItem(this._clave(maq), JSON.stringify(lista));
    return nuevo;
  },

  actualizar: function (maq, id, datos) { // conserva el mismo ID
    var lista = this.listar(maq);
    var reg = lista.find(function (r) { return r.id === Number(id); });
    if (!reg) return null;
    reg.fecha = datos.fecha; reg.hora = datos.hora; reg.campana = datos.campana; reg.operador = datos.operador;
    localStorage.setItem(this._clave(maq), JSON.stringify(lista));
    return reg;
  }
};

// ===== Páginas de Nuevo / Ver / Editar / Quebrazón =====
function iniciarPaginaRegistro() {
  var pagina = document.body.dataset.pagina;
  var params = new URLSearchParams(location.search);
  var maq = buscarMaquina(params.get("maquina"));
  var main = document.querySelector("main");
  if (!maq) { main.innerHTML = '<p>Máquina no encontrada. <a href="' + Rutas.inicio() + '">Volver al inicio</a></p>'; return; }

  var regId = params.get("id");
  var reg = regId ? RegistrosService.obtener(maq.id, regId) : null;
  if (pagina !== "nuevo" && !reg) { main.innerHTML = '<p>Registro no encontrado. <a href="' + Rutas.historial(maq.id) + '">Volver al historial</a></p>'; return; }

  var titulos = { nuevo: "Nuevo registro", ver: "Detalle del registro", editar: "Editar registro", quebranzon: "Quebrazón" };
  document.getElementById("titulo").textContent = titulos[pagina];
  document.getElementById("subtitulo").textContent = maq.nombre + (reg ? " · Registro " + reg.id : "");
  document.getElementById("volver").href = Rutas.historial(maq.id);

  if (pagina === "quebranzon") {
    document.getElementById("resumen-reg").textContent = "ID " + reg.id + " · Campaña " + reg.campana + " · " + formatearFecha(reg.fecha) + " " + reg.hora;
    return;
  }

  var form = document.getElementById("formulario");
  var campos = ["fecha", "hora", "campana", "operador"];
  var campoId = document.getElementById("campo-id");
  var soloLectura = pagina === "ver";

  if (reg) {
    campoId.value = reg.id;
    campos.forEach(function (c) { form[c].value = reg[c]; });
  } else {
    campoId.value = "Se asigna automáticamente";
  }

  if (soloLectura) {
    campos.forEach(function (c) { form[c].disabled = true; });
    document.getElementById("botones-edicion").style.display = "none";
    var enlace = document.getElementById("ir-editar");
    enlace.href = Rutas.editar(maq.id, reg.id);
    enlace.style.display = "inline-block";
  }
  document.getElementById("cancelar").href = Rutas.historial(maq.id);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var hayError = false;
    var datos = {};
    campos.forEach(function (c) {
      datos[c] = form[c].value.trim();
      var vacio = datos[c] === "";
      form[c].classList.toggle("error", vacio);
      document.getElementById("error-" + c).textContent = vacio ? "Este campo es obligatorio" : "";
      if (vacio) hayError = true;
    });
    if (hayError) { mostrarMensaje("Revisa los campos obligatorios", "error"); return; }

    if (pagina === "nuevo") {
      var creado = RegistrosService.crear(maq.id, datos);
      sessionStorage.setItem("sr_mensaje", "Registro " + creado.id + " creado correctamente");
    } else {
      RegistrosService.actualizar(maq.id, reg.id, datos);
      sessionStorage.setItem("sr_mensaje", "Registro " + reg.id + " actualizado correctamente");
    }
    location.href = Rutas.historial(maq.id);
  });
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", function () {
    if (document.body.dataset.pagina) iniciarPaginaRegistro();
  });
}
