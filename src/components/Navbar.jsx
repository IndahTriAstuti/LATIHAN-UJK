import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary shadow-sm">
      <div className="container-fluid">

        <Link className="navbar-brand fw-bold" to="/">
          SMK TELEKOMUNIKASI TELESANDI
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavAltMarkup"
          aria-controls="navbarNavAltMarkup"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div className="navbar-nav ms-auto">

            <Link className="nav-link nav-hover" to="/">
              Beranda
            </Link>

            <Link className="nav-link nav-hover" to="/data-guru">
              Guru & Mapel            
            </Link>

            <Link className="nav-link nav-hover" to="/data-siswa">
              Siswa           
            </Link>

            <Link className="nav-link nav-hover" to="/buku-tamu">
              Buku Tamu
            </Link>

          </div>
        </div>
      </div>
    </nav>
  );
}
