const express = require('express');
const sharepoint = require('../services/sharepointService');

const router = express.Router();
function run(action) {
  return async (req, res, next) => {
    try { res.json(await action(req)); }
    catch (error) {
      if (error.code === 'GRAPH_NOT_CONFIGURED') return res.status(503).json({ error: 'SharePoint no está configurado', missing: error.message.slice('Falta configurar: '.length).split(', ') });
      next(error);
    }
  };
}
router.get('/registros', run(() => sharepoint.listar()));
router.get('/registros/:id', run((req) => sharepoint.obtener(req.params.id)));
router.post('/registros', run((req) => sharepoint.crear(req.body?.fields)));
router.patch('/registros/:id', run((req) => sharepoint.actualizar(req.params.id, req.body?.fields)));
router.delete('/registros/:id', run((req) => sharepoint.eliminar(req.params.id)));
module.exports = router;
