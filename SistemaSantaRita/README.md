# SistemaSantaRita

Aplicación Express con vistas EJS para consultar los historiales de siete máquinas de producción. En el código existente, los registros son datos de demostración guardados en `localStorage`; no se detectó integración previa con SharePoint.

## Estructura

- `public/`: CSS, JavaScript del navegador e imágenes.
- `views/`: páginas EJS para inicio, máquinas y registros.
- `server/`: Express, MSAL y servicio base de Microsoft Graph.

## Ejecución local

Requiere Node.js 24 y npm. Desde `server/`:

```sh
npm install
npm start
```

El servidor usa `PORT` (3000 por defecto). Abre `http://localhost:3000`. `/health` entrega el estado del servidor.

## SharePoint y Entra ID

Copia `.env.example` como `.env` y completa los valores reales entregados por el administrador de Microsoft Entra y SharePoint. No guardes `.env` en Git. El servicio Graph usa credenciales de aplicación en el backend y espera permisos de aplicación de Microsoft Graph concedidos con consentimiento administrativo.

El proyecto no trae tenant, client, secreto, site ID, list ID ni nombres internos de columnas. Por eso el servicio Graph está preparado como base, pero la API no está expuesta por Express y el frontend continúa usando sus datos demostrativos. Antes de conectar CRUD hay que confirmar también el esquema de campos en la lista; la configuración genérica no lo adivina.

## Rutas de interfaz

- `/`
- `/maquinas/:maquina` para las siete máquinas conocidas
- `/registros/nuevo`, `/registros/ver`, `/registros/editar` y `/registros/quebranzon`

La pantalla Quebrazón sigue en preparación, tal como estaba en la versión original.

## Producción

Configura las variables en el gestor de secretos del host. Publica detrás de un proxy o plataforma que termine TLS/HTTPS, restringe el acceso de red y define los permisos mínimos requeridos para la lista. La autenticación de usuario y la autorización por rol deben definirse antes de habilitar operaciones de escritura desde clientes externos.
