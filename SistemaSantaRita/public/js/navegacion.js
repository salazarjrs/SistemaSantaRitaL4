// Rutas servidas por Express.
var Rutas = {
  inicio: function () { return "/"; },
  historial: function (maq) { return "/maquinas/" + encodeURIComponent(maq); },
  nuevo: function (maq) { return "/registros/nuevo?maquina=" + encodeURIComponent(maq); },
  ver: function (maq, id) { return "/registros/ver?maquina=" + encodeURIComponent(maq) + "&id=" + encodeURIComponent(id); },
  editar: function (maq, id) { return "/registros/editar?maquina=" + encodeURIComponent(maq) + "&id=" + encodeURIComponent(id); },
  quebranzon: function (maq, id) { return "/registros/quebranzon?maquina=" + encodeURIComponent(maq) + "&id=" + encodeURIComponent(id); }
};
