import React from "react";
import "../Cybersecurity - Hardware & Software/CyberSecurity_Hardware_Software.css";
import slide1 from "../Cybersecurity - Hardware & Software/images/slide1.png";
import arrow from "../Cybersecurity - Hardware & Software/images/arrow-up-right.png";
import cybersecurity from "../Cybersecurity - Hardware & Software/images/cybersecurity.png";
import installation from "../Cybersecurity - Hardware & Software/images/installation.png";
import Group_17428 from "../Cybersecurity - Hardware & Software/images/Group_17428.png";
import Group_17418 from "../Cybersecurity - Hardware & Software/images/Group_17418.png";
import Group17431 from "../Cybersecurity - Hardware & Software/images/Group17431.png";

function CyberSecurity_Hardware_Software() {
  return (
    <>
      <div class="row">
        <div class="col-lg-12 col-xl-12 col-md-12 col-sm-12 mb-4 image-container">
          <img
            src={slide1}
            alt=""
            className="img-fluid"
            style={{ height: "100%" }}
          />
          <h2 className="gloock-regular text-start text-white banner-text">
            Cybersecurity - <br />
            Hardware & Software
          </h2>
          <img
            className="img-fluid vector_image d-none d-sm-block"
            src={Group_17418}
            alt=""
          />
          <p className="unbounded text-start text-white banner-para d-none d-sm-block">
            Offer a wide range of services <br />
            to help businesses establish.
          </p>
        </div>
      </div>

      <div className="container">
        <div className="row">
          <div className="col-lg-6 col-md-6 col-sm-12 mb-4">
            <div className="internal-container p-2">
              <h2 className="text-start gloock-regular">
                Cybersecurity - Hardware & Software
                <div className="text-start color-underline"></div>
              </h2>
              <p className="unbounded text-start">
                Cyberica's Digital Fortress - where your business security is
                our top priority. We've got your back with a dual-layer defense:
                Hardware Security that guards your physical assets Software
                Cybersecurity that fortifies your virtual space.
              </p>
              <h3 className="text-start gloock-regular">Hardware Security</h3>
              <p className="unbounded text-start">
                Think of it as a bodyguard for your hardware. Our tech ensures
                that your physical infrastructure is like Fort Knox, impervious
                to unauthorized access. Your data stays safe, and your systems
                run smoothly.
              </p>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12 mb-4">
            <div className="internal-container p-2">
              <img src={cybersecurity} alt="" className="img-fluid h-100" />
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-6 col-md-6 col-sm-12 mb-4 text-start">
            <div className="container-image p-0">
              <img src={Group17431} alt="" className="img-fluid h-100" />
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12 mb-4 text-start">
            <div className="container-2 p-5 animated-card">
              <img src={installation} alt="" className="img-fluid flip-image" />
              <h3 className="gloock-regular text-start mt-4 mb-4">
                Software Security
              </h3>
              <p className="unbounded">
                <b>+</b> In the digital Wild West, our Software Cybersecurity is
                your sheriff. We use the latest tech to fend off malware,
                phishing attacks, and other digital outlaws trying to wreak
                havoc on your business.
              </p>
              <p className="unbounded">
                <b>+</b> Hardware and Software Cybersecurity join forces for an
                unbeatable defense. It's like having Batman and Robin – but for
                your digital world. Layers of protection that adapt to keep your
                business safe from every angle.
              </p>
              <p className="unbounded">
                <b>+</b> Consider us your partners in crime... prevention. We're
                not just a service - we're your support team. Ready to guide you
                through the cybersecurity maze and ensure your digital journey
                is smooth sailing.
              </p>
              <p className="unbounded fw-bold">Your Security, Our Priority!</p>
            </div>
          </div>
        </div>

        <div className="row container-3 mb-4">
          <div className="col-lg-9 col-md-9 col-sm-12 p-5">
            <h2
              className="gloock-regular text-start"
              style={{ fontSize: "50px" }}
            >
              Start your experience <br />
              with <span style={{ color: "#C81E61" }}>Cyberica</span>
            </h2>
            <br />
            <h3 className="unbounded text-start">
              Connect Us
              <img
                src={Group_17428}
                alt=""
                className="img-fluid"
                style={{ marginLeft: "10px", marginRight: "10px" }}
              />
              <ul class="social-links-icon">
                <li>
                  <a href="#">
                    <svg
                      aria-hidden="true"
                      class="e-font-icon-svg e-fab-facebook-f"
                      viewBox="0 0 320 512"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"></path>
                    </svg>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <svg
                      aria-hidden="true"
                      class="e-font-icon-svg e-fab-x-twitter"
                      viewBox="0 0 512 512"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"></path>
                    </svg>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <svg
                      aria-hidden="true"
                      class="e-font-icon-svg e-fab-linkedin-in"
                      viewBox="0 0 448 512"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"></path>
                    </svg>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <svg
                      aria-hidden="true"
                      class="e-font-icon-svg e-fab-instagram"
                      viewBox="0 0 448 512"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"></path>
                    </svg>
                  </a>
                </li>
              </ul>
            </h3>
          </div>
          <div className="col-lg-3 col-md-3 col-sm-12 p-5 d-lg-flex justify-content-center align-items-center">
            <button class="btn btn-dark Contact_Now_Button">
              <img src={arrow} alt="" />
              <h3 className="unbounded text-white">
                Contact <br />
                Now
              </h3>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default CyberSecurity_Hardware_Software;
