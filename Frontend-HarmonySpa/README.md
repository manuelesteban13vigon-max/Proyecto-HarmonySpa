# Harmony Spa · Frontend

Frontend sencillo en **React + Vite** para el backend FastAPI de Harmony Spa.

## Qué incluye

- `/` página principal con acceso al login.
- `/login` inicio de sesión (`POST /api/v1/auth/login`, luego `GET /api/v1/auth/me`).
- `/superadmin/dashboard` panel del SUPER_ADMIN (ruta protegida por rol).
- `/admin/dashboard` panel del ADMIN (mismo componente, texto según rol).
- Cerrar sesión (`POST /api/v1/auth/logout`, revoca la sesión en MySQL).
- Si el backend responde 401 (token vencido o 30 min de inactividad), la sesión local se cierra y vuelves al login.
- Las cuentas ESTETICISTA y CLIENTE reciben el mensaje "Esta cuenta no tiene acceso al panel administrativo." (todavía no tienen panel).

## Cómo ejecutarlo

1. Enciende el backend (en la carpeta `HarmorySpa`):

   ```bash
   uvicorn app.main:app --reload
   ```

   Debe quedar en `http://127.0.0.1:8000`.

2. En otra terminal, dentro de esta carpeta:

   ```bash
   npm install
   npm run dev
   ```

3. Abre `http://localhost:5173/login` e ingresa con el SUPER_ADMIN creado con `scripts/create_super_admin.py`.

## Conexión con el backend

Vite reenvía todo lo que empiece por `/api` hacia `http://127.0.0.1:8000` (ver `vite.config.js`),
así que **no necesitas tocar el backend** ni configurar CORS en desarrollo.

Si tu backend corre en otra dirección, copia `.env.example` a `.env` y cambia `VITE_PROXY_TARGET`.

### Si prefieres CORS en lugar del proxy

Tu `app/main.py` todavía no tiene CORS. Si quieres que el frontend llame directo al backend,
agrega esto dentro de `create_application()` y pon `VITE_API_URL=http://127.0.0.1:8000/api/v1`:

```python
from fastapi.middleware.cors import CORSMiddleware

application.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## Estructura

```
src/
├── api/            client.js (fetch + token) · auth.js (login, me, logout)
├── context/        AuthContext.jsx (sesión y rol del usuario)
├── components/     ProtectedRoute.jsx · Icons.jsx
├── pages/          Home.jsx · Login.jsx · Dashboard.jsx
├── App.jsx         rutas
└── styles.css      estilos
```

El token se guarda en `localStorage` con la clave `harmony_token`.
