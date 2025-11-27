function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#">
          InfoTech App
        </a>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><a className="nav-link" href="#info">Información</a></li>
            <li className="nav-item"><a className="nav-link" href="#cards">Tecnologías</a></li>
            <li className="nav-item"><a className="nav-link" href="#footer">Autor</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
