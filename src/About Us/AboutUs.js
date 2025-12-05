import React from "react";
import Slider from "react-slick";
import Images from "../Homepage/SlideImages.js";
import "../About Us/AboutUs.css";
import slide1 from "../About Us/images/slide1.png";
import creative_group from "../About Us/images/creative_group.png";
import image from "../About Us/images/image.png";
import banner_certification from "../About Us/images/banner-certification.png";
import cyberica_our_milestone_banner from "../About Us/images/cyberica-our-milestone-banner.png";
import Group1415 from "../About Us/images/Group1415.png";
import Group1416 from "../About Us/images/Group1416.png";
import Group1417 from "../About Us/images/Group1417.png";
import Group17418 from "../About Us/images/Group17418.png";
import Group1418 from "../About Us/images/Group1418.png";
import Group1419 from "../About Us/images/Group1419.png";
import Group1420 from "../About Us/images/Group1420.png";
import arrow from "../About Us/images/arrow-up-right.png";
import Group_17428 from "../About Us/images/Group_17428.png";

function AboutUs() {
  /*First Companies worked with Slider configuration  */
  const first_slider_settings = {
    dots: true,
    infinite: true,
    speed: 300,
    autoplay: true,
    slidesToShow: 7,
    slidesToScroll: 1,
    autoplaySpeed: 4000,
    cssEase: "linear",
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
    ],
  };
  /*First Companies worked with Slider configuration  */
  return (
    <>
      {/* First Section Full image */}
      <div class="row">
        <div class="col-lg-12 col-xl-12 col-md-12 col-sm-12 mb-4 image-container">
          <img src={slide1} alt="" className="img-fluid h-100" />
          <h2 className="gloock-regular text-start text-white banner-text">
            About Us
          </h2>
          <img
            className="img-fluid vector_image d-none d-sm-block"
            src={Group17418}
            alt=""
          />
          <p className="unbounded text-start text-white banner-para d-none d-sm-block">
            Offer a wide range of services <br />
            to help businesses establish.
          </p>
        </div>
      </div>
      {/* First Section Full image */}

      <div className="container">
        {/* Second Section - About our company starts */}

        <div className="row mb-4">
          <div className="col-lg-6 col-md-6 col-sm-12 text-start">
            <div className="container-left h-100">
              <h1 className="gloock-regular mb-4">About our company </h1>
              <p className="unbounded" style={{ fontSize: "15px" }}>
                Cyberica Net Technologies Pvt Ltd, established in 2000 and
                headquartered in Noida, India, is a distinguished IT/ITES
                company. Its core focus lies in software product development,
                offering impeccable IT/ITES services and solutions that
                encompass a wide array of domains, including end-to-end online
                assessments, AI/ML technologies, turnkey solutions, website and
                app design and development, remote proctoring services,
                offline/OMR assessments, skill-based evaluations, content/SME
                services, SEO, digital marketing, and IT infrastructure
                management.{" "}
              </p>
              <p className="unbounded" style={{ fontSize: "15px" }}>
                Renowned as a prominent player in the IT/ITES sector, Cyberica
                Net Technologies Pvt Ltd plays a pivotal role in guiding
                businesses through the complexities of today's digital work
                landscape. The company excels in furnishing technological
                support,expert insights, and essential products that foster
                productivity and proactive growth.
              </p>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12">
            <div className="container-right h-100">
              <img src={creative_group} alt="" className="img-fluid h-100" />
            </div>
          </div>

          {/* Second Section - About our company ends */}
        </div>

        {/* Second Section - About our company ends */}

        {/* Third Section  */}

        <div className="row mb-4 g-0">
          <div className="col-lg-5 col-md-5 col-sm-12">
            <div className="section-left h-100">
              <img src={image} alt="" className="img-fluid h-100" />
            </div>
          </div>
          <div
            className="col-lg-7 col-md-7 col-sm-12"
            style={{ backgroundColor: "#00203E" }}
          >
            <div className="section-right h-100 text-start text-white p-4">
              <p className="unbounded" style={{ fontSize: "15px" }}>
                With a deeply collaborative ethos, the company aids its clients
                in surmounting even the most formidable IT hurdles. By
                partnering with Cyberica Net Technologies Pvt Ltd, clients gain
                access to a reservoir of highly skilled professionals, spanning
                a comprehensive range of expertise. The company empowers
                businesses with the right technological tools, thereby enhancing
                agility, competitiveness, and overall business impact. This
                commitment ensures that clients consistently receive the most
                cutting-edge solutions
              </p>
              <p className="unbounded" style={{ fontSize: "15px" }}>
                An illustrious achiever, Cyberica Net Technologies Pvt Ltd holds
                the distinction of being a CMMI ML5 - SVC appraised
                organization. Additionally, it boasts a collection of ISO
                ertifications, including ISO 9001:2015, ISO/IEC 27001:2013, and
                ISO/IEC 20000-1:2018, further attesting to its commitment to
                quality and excellence.
              </p>
            </div>
          </div>
        </div>

        {/* Third Section  */}

        {/* Fourth Section - Companies Slider Section code start*/}

        <div className="row mb-4">
          <div class="col-lg-3 col-md-3 col-sm-4 p-5 align-content-center brands-card">
            <h3 className="unbounded text-start fw-bolder ">
              Worked with world famous brands and partners
            </h3>
          </div>
          <div class="col-lg-9 col-md-9 col-sm-8 p-5 brands-slider">
            <div className="slider-container">
              <Slider {...first_slider_settings}>
                <div>
                  <img src={Images.image1} alt="" className="slide_image" />
                </div>
                <div>
                  <img src={Images.image2} alt="" className="slide_image" />
                </div>
                <div>
                  <img src={Images.image3} alt="" className="slide_image" />
                </div>
                <div>
                  <img src={Images.image4} alt="" className="slide_image" />
                </div>
                <div>
                  <img src={Images.image5} alt="" className="slide_image" />
                </div>
                <div>
                  <img src={Images.image6} alt="" className="slide_image" />
                </div>
                <div>
                  <img src={Images.image7} alt="" className="slide_image" />
                </div>
                <div>
                  <img src={Images.image8} alt="" className="slide_image" />
                </div>
                <div>
                  <img src={Images.image9} alt="" className="slide_image" />
                </div>
                <div>
                  <img src={Images.image10} alt="" className="slide_image" />
                </div>
                <div>
                  <img src={Images.image11} alt="" className="slide_image" />
                </div>
                <div>
                  <img src={Images.image12} alt="" className="slide_image" />
                </div>
                <div>
                  <img src={Images.image14} alt="" className="slide_image" />
                </div>
                <div>
                  <img src={Images.image15} alt="" className="slide_image" />
                </div>
                <div>
                  <img src={Images.image16} alt="" className="slide_image" />
                </div>
                <div>
                  <img src={Images.image17} alt="" className="slide_image" />
                </div>
              </Slider>
            </div>
          </div>
        </div>
        {/* Fourth Section - Companies Slider Section code end*/}

        {/* Fifth Section - Certification starts */}
        <div className="row g-0 rounded" style={{ backgroundColor: "#FBE7F3" }}>
          <div className="col-lg-5 col-md-5 col-sm-12">
            <div
              className="section-left h-100 text-start"
              style={{ padding: "3.5rem" }}
            >
              <h2 className="gloock-regular mb-4">Certification</h2>
              <p className="unbounded text-start" style={{ fontSize: "15px" }}>
                ISO certification is a globally recognized standard that ensures
                a company adheres to best practices in quality management,
                environmental responsibility, information security, and more. It
                enhances credibility, customer trust, and operational efficiency
                while helping businesses comply with regulatory requirements.
                Achieving ISO certification demonstrates a commitment to
                continuous improvement, risk management, and customer
                satisfaction.
              </p>
            </div>
          </div>
          <div className="col-lg-7 col-md-7 col-sm-12">
            <div className="section-right h-100 text-start text-white pl-4">
              <img
                src={banner_certification}
                alt=""
                className="img-fluid h-100"
              />
            </div>
          </div>
        </div>
        {/* Fifth Section - Certification ends */}

        {/* Sixth Section - Our Milestone starts */}

        <div
          className="row g-0 mb-4 text-center text-white p-5 rounded"
          style={{ backgroundColor: "#052343" }}
        >
          <h2 className="gloock-regular">Our Milestone</h2>
          <p className="unbounded">
            <span style={{ color: "#C81E61" }}>//</span> Pioneering The Industry
            For 23 Consecutive Years
          </p>
          <div className="col-lg-12 col-md-12 col-sm-12">
            <img
              src={cyberica_our_milestone_banner}
              alt=""
              className="img-fluid  h-100"
            />
          </div>
        </div>

        {/* Sixth Section - Our Milestone ends */}

        {/* Seventh Section - Our Values starts */}
        <div className="row mb-4">
          <h2 className="gloock-regular text-center">Our Values</h2>
          <div className="col-lg-4 col-md-6 col-sm-12 mt-4 text-start">
            <div className="internal-card-1 p-4 animated-card">
              <img src={Group1415} alt="" className="img-fluid flip-image" />
              <h3 className="gloock-regular mt-4 mb-4">Uplifting Excellence</h3>
              <p class="unbounded">
                Redefining Success with Ethics, Dedication, and Technology
              </p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 col-sm-12 mt-4 text-start">
            <div className="internal-card-2 p-4 animated-card">
              <img src={Group1416} alt="" className="img-fluid flip-image" />
              <h3 className="gloock-regular mt-4 mb-4">
                Towards a Sustainable India
              </h3>
              <p class="unbounded">Pioneering Environmental Priorities</p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 col-sm-12 mt-4 text-start">
            <div className="internal-card-3 p-4 animated-card">
              <img src={Group1417} alt="" className="img-fluid flip-image" />
              <h3 className="gloock-regular mt-4 mb-4">
                Shaping an Extraordinary Future
              </h3>
              <p class="unbounded">
                Where Morals, Intelligence, And Innovation Converge
              </p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 col-sm-12 mt-4 text-start">
            <div className="internal-card-4 p-4 animated-card">
              <img src={Group1418} alt="" className="img-fluid flip-image" />
              <h3 className="gloock-regular mt-4 mb-4">Ensuring Integrity</h3>
              <p class="unbounded">
                Safeguarding Examinations With Safety, Security, And Ethics
              </p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 col-sm-12 mt-4 text-start">
            <div className="internal-card-5 p-4 animated-card">
              <img src={Group1419} alt="" className="img-fluid flip-image" />
              <h3 className="gloock-regular mt-4 mb-4">
                Preserving the integrity
              </h3>
              <p class="unbounded">
                {" "}
                Upholding The Sanctity Of India's Examinations
              </p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 col-sm-12 mt-4 text-start">
            <div className="internal-card-6 p-4 animated-card">
              <img src={Group1420} alt="" className="img-fluid flip-image" />
              <h3 className="gloock-regular mt-4 mb-4">Empowering Trust</h3>
              <p class="unbounded">
                {" "}
                Fostering Transparency in the Exam Process for Aspiring Students
              </p>
            </div>
          </div>
        </div>
        {/* Seventh Section - Our Values ends */}

        {/* Last Section - Social Media Connection */}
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
        {/* Last Section - Social Media Connection */}
      </div>
    </>
  );
}

export default AboutUs;
