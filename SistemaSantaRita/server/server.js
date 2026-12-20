const path = require('node:path');
const express = require('express');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const root = path.join(__dirname, '..');
app.set('view engine', 'ejs');
app.set('views', path.join(root, 'views'));
app.disable('x-powered-by');
app.use(express.json({ limit: '32kb' }));
app.use(express.urlencoded({ extended: false, limit: '32kb' }));
app.use(express.static(path.join(root, 'public'), { maxAge: process.env.NODE_ENV === 'production' ? '1d' : 0 }));

const maquinas = [
  'despaletizadora-l4', 'capsuladora-l4', 'llenadora-l4', 'etiquetadora-l4',
  'armadora-l4', 'encajonadora-l4', 'paletizadora-l4'
];
const labels = {
  'despaletizadora-l4': 'Despaletizadora L4', 'capsuladora-l4': 'Capsuladora L4',
  'llenadora-l4': 'Llenadora L4', 'etiquetadora-l4': 'Etiquetadora L4',
  'armadora-l4': 'Armadora L4', 'encajonadora-l4': 'Encajonadora L4',
  'paletizadora-l4': 'Paletizadora L4'
};

app.get('/', (_req, res) => res.render('index'));
app.get('/maquinas/:maquina', (req, res, next) => {
  if (!maquinas.includes(req.params.maquina)) return next();
  res.render(`maquinas/${req.params.maquina}`, { maquina: req.params.maquina, nombre: labels[req.params.maquina] });
});
for (const pagina of ['nuevo', 'ver', 'editar', 'quebranzon']) {
  const vista = pagina === 'quebranzon' ? 'quebranzon' : `${pagina}-registro`;
  app.get(`/registros/${pagina}`, (_req, res) => res.render(`registros/${vista}`));
}
app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use((_req, res) => res.status(404).render('error', { status: 404, message: 'Página no encontrada' }));
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).render('error', { status: 500, message: 'Ocurrió un error al procesar la solicitud' });
});

const port = Number(process.env.PORT) || 3000;
app.listen(port, () => console.log(`SistemaSantaRita disponible en http://localhost:${port}`));
