import { Link } from "react-router-dom";

import { LeafIcon } from "../components/Icons.jsx";

export default function Home() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="topbar__inner">
          <span className="brand">
            <LeafIcon /> Harmony Spa
          </span>
          <Link to="/login" className="btn btn--outline">
            Iniciar sesión
          </Link>
        </div>
      </header>

      <main className="container home">
        <h1 className="home__title">Un espacio para volver a ti.</h1>
        <p className="home__text">
          Harmony Spa reúne en un solo lugar la agenda, los procedimientos y la
          atención de nuestro equipo.
        </p>
        <Link to="/login" className="btn btn--primary btn--inline">
          Entrar al panel
        </Link>
      </main>
    </div>
  );
}
