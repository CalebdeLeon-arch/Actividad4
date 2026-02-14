# Gestión de Productos (Node + Express + MongoDB + JWT + Jest)

Aplicación web/API para **usuarios autenticados** que pueden **crear, leer, actualizar y eliminar productos (CRUD)**.

## Requisitos
- Node.js 18+ (recomendado 20)
- MongoDB local o MongoDB Atlas

## Configuración
1) Instala dependencias:
```bash
npm install
```

2) Crea tu archivo `.env` basado en `.env.example`:
```bash
cp .env.example .env
```

3) Ejecuta en desarrollo:
```bash
npm run dev
```

Servidor: `http://localhost:3000` (abre `http://localhost:3000/login.html`)

## Endpoints
### Auth
- `POST /api/auth/register` `{ username, password }`
- `POST /api/auth/login` `{ username, password }` -> `{ token }`

### Products (protegido con Bearer token)
Header:
`Authorization: Bearer <TOKEN>`

- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products` `{ name, description?, price, stock }`
- `PUT /api/products/:id` (actualización parcial)
- `DELETE /api/products/:id`

## Tests (Jest)
```bash
npm test
```
Usa `mongodb-memory-server` para correr Mongo en memoria durante las pruebas.

## Deploy en Vercel
Este repo incluye:
- `api/index.js` como entrada serverless.
- `vercel.json` para enrutar todo hacia `api/index.js`.

Variables de entorno en Vercel:
- `MONGODB_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN` (opcional)

## CI/CD con GitHub Actions
- `.github/workflows/ci.yml` corre tests en PRs y pushes.
- `.github/workflows/deploy-vercel.yml` corre tests y despliega a Vercel en `main`.

> Para que el deploy funcione, configura secrets en GitHub:
> `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`.
