import React from "react";
import "../Footer/Footer.css";
import logo from "./assets/logo.png";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import { SiMinutemailer } from "react-icons/si";

function Footer() {
  return (
    <>
      <footer
        className="text-center text-lg-start text-white"
        style={{ backgroundColor: "#052343" }}
      >
        <div className="container footer-container">
          <section className="p-3 pt-0">
            <div className="row col-lg-12 col-xl-12">
              <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
                <h1 className="mb-4 font-weight-bold gloock-regular">
                  Need an appointment
                </h1>
                <p className="unbounded">
                  Cyberica is an experienced organization with many high stake
                  test implementations under its belt. Cyberica conducts more
                  than 30 online tests per year across India and
                  internationally.
                </p>
              </div>

              <hr className="w-100 clearfix d-md-none" />
              <div className="col-md-9 col-lg-9 col-xl-9">
                <div className="row">
                  <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
                    <h4 className="mb-4 font-weight-bold gloock-regular">
                      Services
                    </h4>
                    <ul>
                      <li>
                        <a
                          href="/services/online-registration-portal"
                          className="footer-links unbounded"
                        >
                          Portal With PG (PANJIKARAN)
                        </a>
                      </li>
                      <li>
                        <a
                          href="/services/internet-based-test"
                          className="footer-links unbounded"
                        >
                          Internet Based Test
                        </a>
                      </li>
                      <li>
                        <a
                          href="/services/lan-based-test"
                          className="footer-links unbounded"
                        >
                          Lan Based Test
                        </a>
                      </li>
                      <li>
                        <a
                          href="/services/tab-based-test"
                          className="footer-links unbounded"
                        >
                          Tab Based Test
                        </a>
                      </li>
                      <li>
                        <a
                          href="/services/paper-based-test"
                          className="footer-links unbounded"
                        >
                          Paper Based Test
                        </a>
                      </li>
                      <li>
                        <a
                          href="/services/digital-marketing-solution"
                          className="footer-links unbounded"
                        >
                          Digital Marketing
                        </a>
                      </li>
                      <li>
                        <a
                          href="/services/Web-and-software-development-services"
                          className="footer-links unbounded"
                        >
                          Web & Software Development
                        </a>
                      </li>
                    </ul>
                  </div>

                  <hr className="w-100 clearfix d-md-none" />

                  <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
                    <h4 className="mb-4 font-weight-bold gloock-regular">
                      Company
                    </h4>
                    <ul>
                      <li>
                        <a href="/" className="footer-links unbounded">
                          Home
                        </a>
                      </li>
                      <li>
                        <a href="/about-us" className="footer-links unbounded">
                          About
                        </a>
                      </li>
                      <li>
                        <a
                          href="/contact-us"
                          className="footer-links unbounded"
                        >
                          Contact
                        </a>
                      </li>
                      <li>
                        <a href="" className="footer-links unbounded">
                          Blog
                        </a>
                      </li>
                    </ul>
                  </div>

                  <hr className="w-100 clearfix d-md-none" />

                  <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
                    <h4 className="mb-4 font-weight-bold gloock-regular">
                      We build really better idea
                    </h4>
                    <p className="unbounded">
                      Subscribe for newsletter & get day news, service updates
                    </p>
                    <p class="input text-center">
                      <input
                        required=""
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Enter your email"
                        className="input-box align-center"
                      />
                      <a href="" className="mail-icon">
                        <SiMinutemailer />
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="p-3 pt-0">
            <div className="row col-lg-12 col-xl-12">
              <div className="col-md-3 col-lg-3 col-xl-3">
                <div className="p-3">
                  <img src={logo} alt="Cyberica Net Technologies Pvt Ltd" />
                </div>
              </div>

              <div className="col-md-9 col-lg-9 col-xl-9">
                <div className="row">
                  <div className="col-md-3 col-lg-3 col-xl-3 mx-auto">
                    <h4 className="mb-4 font-weight-bold gloock-regular">
                      Location
                    </h4>
                    <p className="unbounded">
                      25th Floor, Bhutani Alphathum, Tower-B, Sector 90, Noida,
                      Uttar Pradesh -201305
                    </p>
                  </div>
                  <div className="col-md-3 col-lg-3 col-xl-3 mx-auto">
                    <h4 className="mb-4 font-weight-bold gloock-regular">
                      Inquiry
                    </h4>
                    <p className="unbounded">
                      Contact for appointment <br />
                      <a
                        href="mailto:director@cyberica.in"
                        className="footer-links unbounded fw-bold"
                      >
                        director@cyberica.in
                      </a>
                    </p>
                  </div>
                  <div className="col-md-3 col-lg-3 col-xl-3 mx-auto">
                    <div className="social-links">
                      <a
                        href="https://www.facebook.com/cybericatechnologies"
                        target="_blank"
                      >
                        <FaFacebook />
                      </a>
                      <a
                        href="https://www.youtube.com/@cybericanettechnologies"
                        target="_blank"
                      >
                        <FaYoutube />
                      </a>
                      <a
                        href="https://www.instagram.com/cyberica_/"
                        target="_blank"
                      >
                        <FaInstagram />
                      </a>
                      <a
                        href="https://www.linkedin.com/company/cyberica/"
                        target="_blank"
                      >
                        <FaLinkedin />
                      </a>
                    </div>

                    <hr />

                    <p className="unbounded">
                      @Copyright 2024 | All rights reserved.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </footer>
    </>
  );
}

export default Footer;
