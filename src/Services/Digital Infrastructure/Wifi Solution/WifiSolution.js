import React from "react";
import "../Wifi Solution/WifiSolution.css";
import slide1 from "../Wifi Solution/images/slide1.png";
import wifi from "../Wifi Solution/images/wifi.png";
import Group1415 from "../Wifi Solution/images/Group1415.png";
import Group1416 from "../Wifi Solution/images/Group1416.png";
import Group1417 from "../Wifi Solution/images/Group1417.png";
import arrow from "../Wifi Solution/images/arrow-up-right.png";
import Group_17428 from "../Wifi Solution/images/Group_17428.png";
import Group_17418 from "../Wifi Solution/images/Group_17418.png";

function WifiSolution() {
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
            Wifi Solution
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
                Cyberica's snazzy new Wifi solution - <br />
                Blazing-fast Wifi, everywhere!
                <div className="text-start color-line"></div>
              </h2>
              <p className="unbounded text-start">
                Get ready for non-stop connectivity! Cyberica's Wifi solution
                covers every nook and cranny of your campus, making sure you're
                never stuck in the buffering zone. We are all about making sure
                you stay connected, and our digital magic is here to weave that
                seamless internet experience you've been dreaming of.
              </p>
              <p className="unbounded text-start">
                Our Wifi solution wraps your whole campus in a cozy internet
                blanket. From classroom to chill-out spots, you'll have a speedy
                connection that won't bail on you when you need it most
              </p>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12 mb-4">
            <div className="internal-container p-2">
              <img
                src={wifi}
                alt=""
                className="img-fluid"
                style={{ height: "100%" }}
              />
            </div>
          </div>
        </div>

        {/* Section 2 - Services Included*/}

        <div className="row">
          <h1 className="gloock-regular mb-4">
            Connect Smarter. Connect Safer. Connect with Cyberica.
          </h1>
          <div className="col-lg-4 col-md-4 col-sm-12 mb-4 text-start">
            <div className="p-5 card-1 animated-card">
              <img src={Group1415} alt="" className="img-fluid flip-image" />
              <p className="unbounded text-start mt-3">
                As your campus grows, so does your need for awesome WiFi. Good
                news - Cyberica's solution grows with you. Add more devices,
                more people - no problem. We keep you connected without missing
                a beat.
              </p>
            </div>
          </div>
          <div className="col-lg-4 col-md-4 col-sm-12 mb-4 text-start">
            <div className="p-5 card-2 animated-card">
              <img src={Group1416} alt="" className="img-fluid flip-image" />
              <p className="unbounded mt-3">
                Beside all these, we take security seriously. Cyberica's
                solution has your back with top-notch security features. No need
                to worry about hackers or unwanted guests crashing the online
                party.
              </p>
            </div>
          </div>
          <div className="col-lg-4 col-md-4 col-sm-12 mb-4 text-start">
            <div className="card-3 p-5 animated-card">
              <img src={Group1417} alt="" className="img-fluid flip-image" />
              <p className="unbounded mt-3">
                Ready to experience the magic of seamless campus connectivity?
                Cyberica's WiFi solution is your ticket to a buffer-free,
                secure, and super-smart digital world. Connect, thrive, and let
                the learning begin!
              </p>
            </div>
          </div>
        </div>
        {/* Section 2 - Services Included Ends*/}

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

export default WifiSolution;
