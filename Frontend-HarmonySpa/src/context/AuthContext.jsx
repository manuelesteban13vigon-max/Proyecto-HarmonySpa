import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { loginRequest, logoutRequest, meRequest } from "../api/auth.js";
import { ApiError, setUnauthorizedHandler, tokenStore } from "../api/client.js";

const AuthContext = createContext(null);

// A dónde lleva cada rol después de iniciar sesión.
// Esteticista y cliente todavía no tienen panel en esta etapa.
export const HOME_BY_ROLE = {
  SUPER_ADMIN: "/superadmin/dashboard",
  ADMIN: "/admin/dashboard",
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const clearSession = useCallback(() => {
    tokenStore.clear();
    setUser(null);
  }, []);

  // Si el backend responde 401 en cualquier petición, cerramos la sesión local.
  useEffect(() => {
    setUnauthorizedHandler(clearSession);
  }, [clearSession]);

  // Al abrir la app, si hay token guardado, recuperamos el perfil.
  useEffect(() => {
    let active = true;

    async function restore() {
      if (!tokenStore.get()) {
        setLoading(false);
        return;
      }
      try {
        const profile = await meRequest();
        if (active) setUser(profile);
      } catch {
        if (active) clearSession();
      } finally {
        if (active) setLoading(false);
      }
    }

    restore();
    return () => {
      active = false;
    };
  }, [clearSession]);

  const login = useCallback(
    async (email, password) => {
      const { access_token } = await loginRequest(email, password);
      tokenStore.set(access_token);

      const profile = await meRequest();

      if (!HOME_BY_ROLE[profile.role]) {
        // La cuenta existe, pero no tiene acceso a este panel.
        try {
          await logoutRequest();
        } catch {
          // no importa si falla: igual limpiamos el token local
        }
        clearSession();
        throw new ApiError(
          "Esta cuenta no tiene acceso al panel administrativo.",
          403
        );
      }

      setUser(profile);
      return profile;
    },
    [clearSession]
  );

  const logout = useCallback(async () => {
    try {
      await logoutRequest();
    } catch {
      // si el token ya venció, de todos modos cerramos sesión aquí
    }
    clearSession();
  }, [clearSession]);

  const value = useMemo(
    () => ({ user, loading, login, logout }),
    [user, loading, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de <AuthProvider>");
  return ctx;
}
