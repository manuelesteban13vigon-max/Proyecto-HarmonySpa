import { request } from "./client.js";

// POST /auth/login -> { access_token, token_type, expires_in }
export const loginRequest = (email, password) =>
  request("/auth/login", {
    method: "POST",
    body: { email, password },
    auth: false,
  });

// GET /auth/me -> perfil del usuario autenticado
export const meRequest = () => request("/auth/me");

// POST /auth/logout -> 204 (revoca la sesión del token actual)
export const logoutRequest = () => request("/auth/logout", { method: "POST" });
