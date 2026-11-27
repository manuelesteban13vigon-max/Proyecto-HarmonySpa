# DEFINICIÓN: app/api/v1/router.py - Enrutador central de la versión 1 (v1).
# Sirve para agrupar de forma organizada todos los submódulos de la API (clientes, citas, etc.) bajo un mismo punto de acceso.

from fastapi import APIRouter

from app.api.v1.auth import router as auth_router
from app.api.v1.users import router as users_router

api_router = APIRouter()
api_router.include_router(auth_router)
api_router.include_router(users_router)


# En las siguientes fases registraremos aquí los routers de:
# clientes, empleados, procedimientos, citas, tratamientos, etc.

