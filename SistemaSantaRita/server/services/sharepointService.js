// La lista/columnas no están documentadas en el proyecto. Los métodos operan
// contra Graph solo con una lista configurada; las columnas se reciben del caller.
const { graphConfiguration, graphRequest } = require('../config/graph');

function listPath() {
  const { siteId, listId } = graphConfiguration();
  return `/sites/${encodeURIComponent(siteId)}/lists/${encodeURIComponent(listId)}/items`;
}

module.exports = {
  listar: () => graphRequest('GET', `${listPath()}?$expand=fields`),
  obtener: (id) => graphRequest('GET', `${listPath()}/${encodeURIComponent(id)}?$expand=fields`),
  crear: (fields) => graphRequest('POST', listPath(), { fields }),
  actualizar: (id, fields) => graphRequest('PATCH', `${listPath()}/${encodeURIComponent(id)}/fields`, fields),
  eliminar: (id) => graphRequest('DELETE', `${listPath()}/${encodeURIComponent(id)}`)
};
