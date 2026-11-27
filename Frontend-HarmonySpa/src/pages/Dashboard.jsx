import { useNavigate } from "react-router-dom";

import { LogoutIcon, ShieldIcon, SparklesIcon } from "../components/Icons.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const ROLE_INFO = {
  SUPER_ADMIN: { eyebrow: "Panel super administrador", badge: "Super Administrador" },
  ADMIN: { eyebrow: "Panel administrador", badge: "Administrador" },
};

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const info = ROLE_INFO[user.role];

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  return (
    <div className="page">
      <header className="topbar">
        <div className="topbar__inner">
          <span className="brand">
            <SparklesIcon /> Harmony Spa
          </span>
          <button type="button" className="btn btn--outline" onClick={handleLogout}>
            <LogoutIcon /> Cerrar sesión
          </button>
        </div>
      </header>

      <main className="container dashboard">
        <section className="hero">
          <p className="eyebrow">
            <ShieldIcon width={14} height={14} /> {info.eyebrow}
          </p>
          <h1 className="hero__title">
            ¡Bienvenido, {user.first_name} {user.last_name}!
          </h1>
          <p className="muted">Has iniciado sesión correctamente en Harmony Spa.</p>
          <span className="chip">
            <ShieldIcon width={16} height={16} /> {info.badge}
          </span>
        </section>

        <section className="panel">
          <h2 className="panel__title">Tu espacio de administración</h2>
          <p className="muted">
            En próximas etapas, aquí construiremos las herramientas para
            administrar Harmony Spa.
          </p>
        </section>
      </main>
    </div>
  );
}
