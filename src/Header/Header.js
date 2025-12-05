import React from "react";
import "../Header/Header.css";
import logo from "./images/logo_image.jpg";

function Header() {
  return (
    <nav class="navbar navbar-expand-lg">
      <div class="container-fluid col-lg-12 col-xl-12 col-md-12">
        <div className="col-lg-3 col-md-3">
          <img src={logo} alt="" className="logo_img" />
        </div>

        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div
          className="col-lg-6 collapse navbar-collapse"
          id="navbarSupportedContent"
        >
          <ul class="nav navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <a href="#">Home</a>
            </li>
            <li class="nav-item">
              <a href="#">About</a>
            </li>
            <li class="nav-item dropdown">
              <a
                href="#"
                class="nav-link dropdown-toggle"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Services
              </a>
              <ul class="dropdown-menu">
                <li class="nav-item dropdown">
                  <a
                    href="#"
                    class="dropdown-item nav-link"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    360° Examination Services
                  </a>
                  <ul>
                    <li>
                      <a href="#" class="dropdown-item">
                        Online Registration Portal With PG (PANJIKARAN)
                      </a>
                    </li>
                    <li>
                      <a href="#" class="dropdown-item">
                        Internet Based Test
                      </a>
                    </li>
                    <li>
                      <a href="#" class="dropdown-item">
                        Lan Based Test
                      </a>
                    </li>
                    <li>
                      <a href="#" class="dropdown-item">
                        Tab Based Test
                      </a>
                    </li>
                    <li>
                      <a href="#" class="dropdown-item">
                        Paper Based Test
                      </a>
                    </li>
                  </ul>
                </li>
                <li>
                  <a href="#" class="dropdown-item">
                    Campus Automation
                  </a>
                </li>

                <li>
                  <a href="#" class="dropdown-item">
                    Digital Infrastructure
                  </a>
                  <ul>
                    <li>
                      <a href="#" class="dropdown-item">
                        Routing / Switching / Networking
                      </a>
                    </li>
                    <li>
                      <a href="#" class="dropdown-item">
                        Wifi Solution
                      </a>
                    </li>
                    <li class="nav-item">
                      <a href="#" class="dropdown-item">
                        CCTV
                      </a>
                    </li>
                    <li>
                      <a href="#" class="dropdown-item">
                        Data Storage
                      </a>
                    </li>
                    <li>
                      <a href="#" class="dropdown-item">
                        Data Center
                      </a>
                    </li>
                    <li>
                      <a href="#" class="dropdown-item">
                        Cybersecurity - Hardware & Software
                      </a>
                    </li>
                  </ul>
                </li>

                <li>
                  <a href="#" class="dropdown-item">
                    Web & Software Development Services
                  </a>
                </li>
                <li>
                  <a href="#" class="dropdown-item">
                    Digital Marketing Solution
                  </a>
                </li>
              </ul>
            </li>
            <li>
              <a href="#">Contact Us</a>
            </li>
            <li>
              <a href="#">Blog</a>
            </li>
          </ul>
        </div>

        <div class="col-lg-3 text-right">
          <div class="header-button">
            <a className="quote_button" href="">
              Get A Quote
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Header;
