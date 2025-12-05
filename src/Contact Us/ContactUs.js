import React from "react";
import "../Contact Us/ContactUs.css";
import slide1 from "../Contact Us/images/slide1.png";
import phone from "../Contact Us/images/phone-alt.png";
import envelope from "../Contact Us/images/envelope.png";
import map_marker from "../Contact Us/images/map-marker-alt.png";
import arrow from "../Contact Us/images/arrow-up-right.png";

function ContactUs() {
  return (
    <>
      {/* First Section Full image */}
      <div class="row">
        <div class="col-lg-12 col-xl-12 col-md-12 col-sm-12 mb-4 image-container">
          <img src={slide1} alt="" className="img-fluid h-100" />
          <h2 className="gloock-regular text-start text-white banner-text">
            Contact Us
          </h2>
          {/*<img className="img-fluid vector_image" src={Group_17418} alt="" /> */}
          <p className="unbounded text-start text-white banner-para d-none d-sm-block">
            Offer a wide range of services <br />
            to help businesses establish.
          </p>
        </div>
      </div>
      {/* First Section Full image */}

      {/* Second Section - Contact Us Form starts */}
      <div className="container mb-4">
        <div className="row">
          <div className="col-lg-4 col-md-4 col-sm-12">
            <div
              className="internal-container-left h-100 p-2 text-start rounded animated-card"
              style={{ backgroundColor: "#FAF8FB" }}
            >
              <p
                className="unbounded fw-bold"
                style={{ fontSize: "25px", fontWeight: "500" }}
              >
                Contact Information:
              </p>
              <div className="row text-start">
                <div className="col-lg-2 col-md-2 col-sm-6">
                  <img src={phone} alt="" className="img-fluid" />
                </div>
                <div className="col-lg-10 col-md-10 col-sm-6">
                  <p
                    className="unbounded"
                    style={{ fontSize: "20px", fontWeight: "400" }}
                  >
                    +91 9953067111
                  </p>
                </div>
              </div>
              <div className="row text-start">
                <div className="col-lg-2 col-md-2 col-sm-6">
                  <img src={envelope} alt="" className="img-fluid" />
                </div>
                <div className="col-lg-10 col-md-10 col-sm-6">
                  <p
                    className="unbounded"
                    style={{ fontSize: "20px", fontWeight: "400" }}
                  >
                    director@cyberica.in
                  </p>
                </div>
              </div>
              <div className="row text-start">
                <div className="col-lg-2 col-md-2 col-sm-6">
                  <img src={map_marker} alt="" className="img-fluid" />
                </div>
                <div className="col-lg-10 col-md-10 col-sm-6">
                  <p
                    className="unbounded"
                    style={{ fontSize: "20px", fontWeight: "400" }}
                  >
                    25th Floor, Bhutani Alphathum, Tower-B, Sector 90, Noida,
                    Uttar Pradesh -201305
                  </p>
                </div>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d25707.682198775983!2d77.26686640114663!3d28.56065220833983!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3ed2a415ec3%3A0xd036d9a85616ecbd!2sCyberica%20Net%20Technologies!5e0!3m2!1sen!2sin!4v1709535086885!5m2!1sen!2sin"
                  allowfullscreen=""
                  loading="lazy"
                  style={{ width: "100%", height: "400px" }}
                ></iframe>
              </div>
            </div>
          </div>
          <div className="col-lg-8 col-md-8 col-sm-12 text-start">
            <div
              className="internal-container-right h-100 p-5 rounded animated-card"
              style={{ backgroundColor: "#ECE8E5" }}
            >
              <div className="row">
                <div className="col-lg-6 col-md-6 col-sm-12 internal-form-container-left">
                  <p className="unbounded fw-bold mb-0 mt-3">Full Name: </p>
                  <input
                    type="text"
                    name=""
                    id="input-field"
                    placeholder="Your Name here"
                  />

                  <p className="unbounded fw-bold mb-0 mt-3">
                    Phone Number(optional):
                  </p>
                  <input
                    type="tel"
                    name=""
                    id="input-field"
                    placeholder="123-45-678"
                    pattern="[0-9]{3}-[0-9]{2}-[0-9]{3}"
                  />
                </div>
                <div className="col-lg-6 col-md-6 col-sm-12 internal-form-container-right">
                  <p className="unbounded fw-bold mb-0 mt-3">Your Email: </p>
                  <input
                    type="email"
                    name=""
                    id="input-field"
                    placeholder="Your email"
                  />
                  <p className="unbounded fw-bold mb-0 mt-3">
                    Choose a Subject:{" "}
                  </p>
                  <select class="custom-select" name="subject" id="input-field">
                    <option selected="">Subject</option>
                    <option value="Online Registration Portal With PG">
                      Online Registration Portal With PG (PANJIKARAN)
                    </option>
                    <option value="Internet Based Test">
                      Internet Based Test
                    </option>
                    <option value="Lan Based Test">Lan Based Test</option>
                    <option value="Tab Based Test">Tab Based Test</option>
                    <option value="Paper Based Test">Paper Based Test</option>
                    <option value="Wifi Solution">Wifi Solution</option>
                    <option value="Cctv">Cctv</option>
                    <option value="Web and Software Development Services">
                      Web &amp; Software Development Services
                    </option>
                    <option value="Digital Marketing Solution">
                      Digital Marketing Solution
                    </option>
                  </select>
                </div>
                <p className="unbounded fw-bold mb-0 mt-3">
                  How can We Help You?
                </p>
                <textarea
                  class="form-control"
                  name="description"
                  rows="10"
                  placeholder="What's on your mind?"
                  spellcheck="false"
                  data-gramm="false"
                  style={{ lineHeight: "24px" }}
                ></textarea>
              </div>
              <p className="unbounded" style={{ marginTop: "50px" }}>
                <a href="" className="submit-btn">
                  Submit Now
                  <img src={arrow} alt="" className="img-fluid" />
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Second Section - Contact Us Form starts */}
    </>
  );
}

export default ContactUs;
