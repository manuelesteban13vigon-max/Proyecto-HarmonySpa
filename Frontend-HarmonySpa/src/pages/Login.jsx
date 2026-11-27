import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";

import { EyeIcon, EyeOffIcon, LeafIcon } from "../components/Icons.jsx";
import { HOME_BY_ROLE, useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { user, loading, login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Si ya hay sesión, no tiene sentido ver el login.
  if (!loading && user && HOME_BY_ROLE[user.role]) {
    return <Navigate to={HOME_BY_ROLE[user.role]} replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Ingresa tu correo y tu contraseña.");
      return;
    }

    setSubmitting(true);
    try {
      const profile = await login(email.trim(), password);
      navigate(HOME_BY_ROLE[profile.role], { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <div className="auth-card__brand">
          <span className="brand">
            <LeafIcon /> Harmony Spa
          </span>
          <span className="auth-card__tag">Bienvenido de nuevo</span>
        </div>

        <h1 className="auth-card__title">Iniciar sesión</h1>
        <p className="muted">Ingresa tus credenciales de administrador.</p>

        <form onSubmit={handleSubmit} noValidate className="form">
          <div className="field">
            <label htmlFor="email">Correo electrónico</label>
            <input
              id="email"
              type="email"
              name="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoFocus
            />
          </div>

          <div className="field">
            <label htmlFor="password">Contraseña</label>
            <div className="input-wrap">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Ingresa tu contraseña"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="input-wrap__toggle"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={
                  showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                }
              >
                {showPassword ? <EyeOffIcon /> : <EyeIcon />}
              </button>
            </div>
          </div>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="btn btn--primary"
            disabled={submitting}
          >
            {submitting ? "Ingresando…" : "Ingresar"}
          </button>
        </form>

        <Link to="/" className="auth-card__back">
          ← Volver a la página principal
        </Link>
      </div>
    </div>
  );
}
