import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container">
        <a className="navbar-brand d-flex align-items-center" href="#">
          <img src="/bs.png" alt="Logo" width="40" height="40" />
          <span className="logo-text ms-2 fs-4 fw-bold">BEACON STACK</span>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fs-5 gap-2">

            <li className="nav-item">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  isActive
                    ? "nav-link btn btn-secondary text-black"
                    : "nav-link btn btn-secondary text-black"
                }
              >
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/services"
                className={({ isActive }) =>
                  isActive
                    ? "nav-link btn btn-secondary text-black"
                    : "nav-link btn btn-secondary text-black"
                }
              >
                Services
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/clients"
                className={({ isActive }) =>
                  isActive
                    ? "nav-link btn btn-secondary text-black"
                    : "nav-link btn btn-secondary text-black"
                }
              >
                Clients
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive
                    ? "nav-link btn btn-secondary text-black"
                    : "nav-link btn btn-secondary text-black"
                }
              >
                About Us
              </NavLink>
            </li>
          </ul>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive
                ? "btn btn-primary text-white"
                : "btn btn-primary"
            }
          >
            Contact Us
          </NavLink>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
