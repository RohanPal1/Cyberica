import React from "react";
import "../Navbar/Navbar.css";
import logo from "./images/logo_image.jpg";

function Navbar() {
  return (
    <div className="">
      <nav className="navbar navbar-expand-lg">
        <div className="container navbar-container">
          <a className="navbar-brand" href="/">
            <img src={logo} alt="" className="logo_img" />
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-lg-4 mb-2 mb-lg-0">
              <li className="nav-item unbounded-small">
                <a className="nav-link active" aria-current="page" href="/">
                  Home
                </a>
              </li>
              <li className="nav-item unbounded-small">
                <a
                  className="nav-link active"
                  aria-current="page"
                  href="/about-us"
                >
                  About
                </a>
              </li>
              <li className="nav-item dropdown unbounded-small">
                <a
                  className="nav-link active dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Services
                </a>
                <ul className="dropdown-menu">
                  {/* 360° Examination Services */}
                  <li className="dropdown-submenu unbounded-small">
                    <a
                      className="dropdown-item dropdown-toggle"
                      href="#"
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      360° Examination Services
                    </a>
                    <ul className="dropdown-menu">
                      <li className="unbounded-small">
                        <a
                          className="dropdown-item"
                          href="/services/online-registration-portal"
                        >
                          Online Registration Portal <br />
                          With PG (PANJIKARAN)
                        </a>
                      </li>
                      <li className="unbounded-small">
                        <a
                          className="dropdown-item"
                          href="/services/internet-based-test"
                        >
                          Internet Based Test
                        </a>
                      </li>
                      <li className="unbounded-small">
                        <a
                          className="dropdown-item"
                          href="/services/lan-based-test"
                        >
                          Lan Based Test
                        </a>
                      </li>
                      <li className="unbounded-small">
                        <a
                          className="dropdown-item"
                          href="/services/tab-based-test"
                        >
                          Tab Based Test
                        </a>
                      </li>
                      <li className="unbounded-small">
                        <a
                          className="dropdown-item"
                          href="/services/paper-based-test"
                        >
                          Paper Based Test
                        </a>
                      </li>
                    </ul>
                  </li>

                  {/* Campus Automation */}
                  <li className="unbounded-small">
                    <a
                      className="dropdown-item"
                      href="/services/campus-automation"
                    >
                      Campus Automation
                    </a>
                  </li>
                  {/* Campus Automation */}

                  {/* Digital Infrastructure */}
                  <li className="dropdown-submenu unbounded-small">
                    <a
                      className="dropdown-item dropdown-toggle"
                      href="#"
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      Digital Infrastructure
                    </a>
                    <ul className="dropdown-menu">
                      <li className="unbounded-small">
                        <a
                          className="dropdown-item"
                          href="/services/routing-switching-networking"
                        >
                          Routing/Switching/Networking
                        </a>
                      </li>
                      <li className="unbounded-small">
                        <a
                          className="dropdown-item"
                          href="/services/wifi-solution"
                        >
                          Wifi Solution
                        </a>
                      </li>
                      <li className="unbounded-small">
                        <a
                          className="dropdown-item"
                          href="/services/cctv-installation-in-campus"
                        >
                          CCTV
                        </a>
                      </li>
                      <li className="unbounded-small">
                        <a
                          className="dropdown-item"
                          href="/services/data-storage"
                        >
                          Data Storage
                        </a>
                      </li>
                      <li className="unbounded-small">
                        <a
                          className="dropdown-item"
                          href="/services/data-center"
                        >
                          Data Center
                        </a>
                      </li>
                      <li className="unbounded-small">
                        <a
                          className="dropdown-item"
                          href="/services/cybersecurity-hardware-and-software"
                        >
                          Cybersecurity - Hardware & Software
                        </a>
                      </li>
                    </ul>
                  </li>

                  {/* Other flat items */}
                  <li className="unbounded-small">
                    <a
                      className="dropdown-item"
                      href="/services/Web-and-software-development-services"
                    >
                      Software & Web Development
                    </a>
                  </li>
                  <li className="unbounded-small">
                    <a
                      className="dropdown-item"
                      href="/services/digital-marketing-solution"
                    >
                      Digital Marketing Solution
                    </a>
                  </li>
                </ul>
              </li>
              <li className="nav-item unbounded-small">
                <a className="nav-link active" href="#">
                  Blog
                </a>
              </li>
              <li className="nav-item unbounded-small">
                <a className="nav-link active" href="/contact-us">
                  Contact
                </a>
              </li>
            </ul>

            <button class="btn btn-primary lets-talk-btn ms-auto text-uppercase unbounded-small">
              Let's Talk
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
