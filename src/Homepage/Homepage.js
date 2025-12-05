import React from "react";
import $ from "jquery";
import "../Homepage/Homepage.css";
import Slider from "react-slick";
import { FaQuoteLeft } from "react-icons/fa";
import floatingImg from "../Homepage/images/floatingImg.png";
import Slide1 from "../Homepage/images/Slide1.jpg";
import Slide2 from "../Homepage/images/Slide2.jpg";
import Slide3 from "../Homepage/images/Slide3.jpg";
import Vector from "../Homepage/images/Vector.png";
import PersonsIcon from "../Homepage/images/persons_image.png";
import Images from "../Homepage/SlideImages.js";
import Group1415 from "../Homepage/images/Group1415.png";
import Group1416 from "../Homepage/images/Group1416.png";
import Group1417 from "../Homepage/images/Group1417.png";
import image7117 from "../Homepage/images/image7117.png";
import arrow from "../Homepage/images/arrow-up-right.png";
import circle from "../Homepage/images/11.png";
import Client_feedback_icon from "../Homepage/images/Client_feedback_icon.png";
import success_data from "../Homepage/images/success_data.png";
import Rating_icon from "../Homepage/images/Rating_icon.png";
import Internet_Based_test from "../Homepage/images/Internet_Based_test.png";
import Lan_Based_Test from "../Homepage/images/Lan_Based_Test.png";
import Tab_Based_Test from "../Homepage/images/Tab_Based_Test.png";
import Paper_Based_Test from "../Homepage/images/Paper_Based_Test.png";
import Campus_Automation from "../Homepage/images/Campus_Automation.png";
import Software_Development from "../Homepage/images/Software_Development.png";

function Homepage() {
  /*First Companies worked with Slider configuration  */
  const first_slider_settings = {
    dots: true,
    infinite: true,
    speed: 300,
    autoplay: true,
    slidesToShow: 7,
    slidesToScroll: 1,
    autoplaySpeed: 2000,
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

  /* Second Feedback comments Slider Configuration */
  var second_slider_settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  /* Second Feedback comments Slider Configuration */

  return (
    <div class="container">
      {/* First section code starts */}
      <div class="row">
        <div class="col-lg-6 col-md-6 col-sm-12 mb-4 left-box">
          <div class="container p-5">
            <div class="header-button text-start">
              <a className="mybtn">Ensure</a>
              <img src={floatingImg} alt="" class="floatImg" />
            </div>
            <h3 className="gloock-regular heading-text text-start">
              Innovation. Integrity. <br />
              Excellence In Exams with Cyberica - The Best Exam Conducting
              Agency!
            </h3>
            <p className="unbounded text-white text-start">
              Cyberica, the exam conducting agency, where excellence meets
              innovation, and success becomes a reality.
            </p>
            <div class="header-button text-start mt-5">
              <a className="read-more-btn" href="/contact-us">
                Read More
              </a>
            </div>
          </div>
        </div>
        <div class="col-lg-6 col-md-6 col-sm-12 mb-4">
          <div
            id="carouselExampleIndicators"
            class="carousel slide"
            data-bs-ride="carousel"
            data-bs-interval="4000"
          >
            <div class="carousel-indicators">
              <button
                type="button"
                data-bs-target="#carouselExampleIndicators"
                data-bs-slide-to="0"
                class="active"
                aria-current="true"
                aria-label="Slide 1"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselExampleIndicators"
                data-bs-slide-to="1"
                aria-label="Slide 2"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselExampleIndicators"
                data-bs-slide-to="2"
                aria-label="Slide 3"
              ></button>
            </div>
            <div class="carousel-inner">
              <div class="carousel-item active">
                <img src={Slide1} class="d-block w-100" alt="..." />
              </div>
              <div class="carousel-item">
                <img src={Slide2} class="d-block w-100" alt="..." />
              </div>
              <div class="carousel-item">
                <img src={Slide3} class="d-block w-100" alt="..." />
              </div>
            </div>
            <button
              class="carousel-control-prev"
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide="prev"
            >
              <span
                class="carousel-control-prev-icon"
                aria-hidden="true"
              ></span>
              <span class="visually-hidden">Previous</span>
            </button>
            <button
              class="carousel-control-next"
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide="next"
            >
              <span
                class="carousel-control-next-icon"
                aria-hidden="true"
              ></span>
              <span class="visually-hidden">Next</span>
            </button>
          </div>
          <div class="row">
            <div class="col count-card m-3">
              <h3 class="gloock-regular text-start">
                100 <span className="plus-sign">+</span>
              </h3>
              <h3 class="unbounded text-start fw-bold">
                Award Winning Company.
              </h3>
              <img src={Vector} alt="Vector Image" className="Vector_Image" />
            </div>
            <div class="col count-card m-3">
              <h3 class="gloock-regular text-start">
                250 <span className="plus-sign">+</span>
              </h3>
              <h3 class="unbounded text-start fw-bold">
                We consultant customer all over india.
              </h3>
              <img src={PersonsIcon} alt="" className="Person_Icon" />
            </div>
          </div>
        </div>
      </div>

      {/* First section code end */}

      {/* Companies Slider Section code start*/}

      <div className="row mb-4">
        <div class="col-lg-3 col-md-3 col-sm-4 p-5 align-content-center brands-card">
          <h3 className="unbounded text-start" style={{ fontWeight: "500" }}>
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
      {/* Companies Slider Section code end*/}

      {/* Section 2 - Our Core Values code starts*/}

      <div className="row">
        <p className="unbounded fw-semibold text-uppercase">
          <span style={{ color: "#C81E61" }}>//</span> 01 - Values
        </p>
        <h1 className="gloock-regular mb-4">Our Core Values</h1>
        <div className="col-lg-4 col-md-4 col-sm-12 mb-4 text-start">
          <div className="p-5 card-1 animated-card">
            <img src={Group1415} alt="" className="img-fluid flip-image" />
            <h3 className="gloock-regular p-2 ">Excellence</h3>
            <p className="unbounded text-start">
              We strive for excellence in everything we do. Our dedication to
              delivering top-notch exam conducting services reflects our
              commitment to maintaining the highest standards of quality and
              accuracy.
            </p>
          </div>
        </div>
        <div className="col-lg-4 col-md-4 col-sm-12 mb-4 text-start">
          <div className="p-5 card-2 animated-card">
            <img src={Group1416} alt="" className="img-fluid flip-image" />
            <h3 className="gloock-regular p-2">Integrity</h3>
            <p className="unbounded">
              At Cyberica, integrity forms the foundation of our operations. We
              uphold the principles of fairness, honesty, and transparency in
              every step of the examination process.
            </p>
          </div>
        </div>
        <div className="col-lg-4 col-md-4 col-sm-12 mb-4 text-start">
          <div className="card-3 p-5 animated-card">
            <img src={Group1417} alt="" className="img-fluid flip-image" />
            <h3 className="gloock-regular p-2">Innovation</h3>
            <p className="unbounded">
              Embracing technology and innovation, we continuously evolve our
              examination methodologies to stay ahead in a rapidly changing
              educational landscape.
            </p>
          </div>
        </div>
      </div>
      {/* Section 2 - Our Core Values code ends*/}

      {/* Section 3 - About Us code starts*/}
      <div className="row mt-4">
        <div className="col-lg-6 col-md-6 col-sm-12 mb-4">
          <p className="unbounded text-start text-uppercase fw-semibold mb-4">
            <span style={{ color: "#C81E61" }}>//</span> 02 - About Us
          </p>
          <h1 className="gloock-regular text-start mb-4">
            The Best Exam <br />
            Conducting Agency! <div className="text-start color-line"></div>
          </h1>
          <p className="unbounded text-start mb-4">
            Cyberica Net Technologies Pvt Ltd, established in 2000 and
            headquartered in Noida, India, is a distinguished IT/ITES company.
            Its core focus lies in software product development, offering
            impeccable IT/ITES services and solutions that encompass a wide
            array of domains, including end-to-end online assessments, AI/ML
            technologies, turnkey solutions, website and app design and
            development, remote proctoring services, offline/OMR assessments,
            skill-based evaluations, content/SME services, SEO, digital
            marketing, and IT infrastructure management.
          </p>
          <h1
            className="gloock-regular text-start mb-4"
            style={{ color: "#C81E61", fontSize: "68px" }}
          >
            24{" "}
            <sup style={{ color: "black" }}>
              <span className="plus-sign">+</span>
            </sup>
          </h1>
          <p className="unbounded text-start fw-bold mb-4">
            Years of hall of fame <br></br>& experience
          </p>
          <div className="text-start">
            <button type="button" class="btn btn-primary learn-more-button">
              Learn More
            </button>
          </div>
        </div>
        <div className="col-lg-6 col-md-6 col-sm-12 mb-4">
          <img src={image7117} alt="" class="img-fluid" />
        </div>
      </div>

      {/* Section 3 - About Us code ends*/}

      {/* Section 4 - Services code starts*/}

      <div className="row mt-4 services-area p-4 mb-4">
        <h4 className="unbounded text-uppercase text-center text-white">
          <span style={{ color: "#C81E61" }}>// </span>
          03 - Services
        </h4>
        <h2 className="gloock-regular text-center text-white mb-4">
          It's big challenge to grow-upyour sales by <br />
          providing best services
        </h2>

        {/* Every Service individiual code starts from here */}
        <div className="row row-card">
          <div className="col-lg-6 col-md-6 col-sm-12 left-section">
            <p className="unbounded text-white text-center">01</p>

            <img src={Internet_Based_test} alt="" />

            <h5 className="gloock-regular text-white text-start">
              Internet Based Test
            </h5>
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12 right-section">
            <p className="unbounded text-white text-start">
              Our Internet Based Examination solution fits in with Customer's
              requirement where Candidates are equipped with Laptop /Mobile...
            </p>
            <a href="/services/internet-based-test" className="text-end">
              <img src={arrow} alt="" className="Arrow_button_link" />
            </a>
          </div>
        </div>

        <hr className="text-white" />
        {/* To here */}

        {/* Every Service individiual code starts from here */}
        <div className="row row-card">
          <div className="col-lg-6 col-md-6 col-sm-12 p-2 left-section">
            <p className="unbounded text-white text-center">02</p>

            <img src={Lan_Based_Test} alt="" />

            <h5 className="gloock-regular text-white text-start">
              Lan Based Test
            </h5>
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12 p-2 right-section">
            <p className="unbounded text-white text-start">
              CYBERICA's online examination system”PAREEKSHANAM” is fully
              customizable to suit your needs. Having served both top-notch...
            </p>

            <a href="/services/lan-based-test" className="text-end">
              <img src={arrow} alt="" className="Arrow_button_link" />
            </a>
          </div>
        </div>

        <hr className="text-white" />
        {/* To here */}

        {/* Every Service individiual code starts from here */}
        <div className="row row-card">
          <div className="col-lg-6 col-md-6 col-sm-12 p-2 left-section">
            <p className="unbounded text-white text-center">03</p>

            <img src={Tab_Based_Test} alt="" />

            <h5 className="gloock-regular text-white text-start">
              Tab Based Test
            </h5>
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12 p-2 right-section">
            <p className="unbounded text-white text-start">
              Cyberica launched its innovative Tablet-based exam solutions in
              2018 while conducting exams for the Education sector...
            </p>

            <a href="/services/tab-based-test" className="text-end">
              <img src={arrow} alt="" className="Arrow_button_link" />
            </a>
          </div>
        </div>

        <hr className="text-white" />
        {/* To here */}

        {/* Every Service individiual code starts from here */}
        <div className="row row-card">
          <div className="col-lg-6 col-md-6 col-sm-12 p-2 left-section">
            <p className="unbounded text-white text-center">04</p>

            <img src={Paper_Based_Test} alt="" />

            <h5 className="gloock-regular text-white text-start">
              Paper Based Test
            </h5>
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12 p-2 right-section">
            <p className="unbounded text-white text-start">
              OMR (Optical Mark Recognition) is a technology used in various
              types of examinations and surveys to collect and process data
              efficiently...
            </p>

            <a href="/services/paper-based-test" className="text-end">
              <img src={arrow} alt="" className="Arrow_button_link" />
            </a>
          </div>
        </div>

        <hr className="text-white" />
        {/* To here */}

        {/* Every Service individiual code starts from here */}
        <div className="row row-card">
          <div className="col-lg-6 col-md-6 col-sm-12 p-2 left-section">
            <p className="unbounded text-white text-center">05</p>

            <img src={Campus_Automation} alt="" />

            <h5 className="gloock-regular text-white text-start">
              Campus Automation
            </h5>
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12 p-2 right-section">
            <p className="unbounded text-white text-start">
              Main Feature of Manage Your University is that it maintains every
              data Session wise. Other features are explained module wise as
              follows:...
            </p>

            <a href="/services/campus-automation" className="text-end">
              <img src={arrow} alt="" className="Arrow_button_link" />
            </a>
          </div>
        </div>

        <hr className="text-white" />
        {/* To here */}

        {/* Every Service individiual code starts from here */}
        <div className="row row-card">
          <div className="col-lg-6 col-md-6 col-sm-12 p-2 left-section">
            <p className="unbounded text-white text-center">06</p>

            <img src={Software_Development} alt="" />

            <h5 className="gloock-regular text-white text-start">
              Software & Web Development
            </h5>
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12 p-2 right-section">
            <p className="unbounded text-white text-start">
              The JSS,CSS and HTML coded fully optimized website for compact
              theme size... <br />
              The theme will be crafted for pass all the rules of google html
              checks.
            </p>

            <a
              href="/services/Web-and-software-development-services"
              className="text-end"
            >
              <img src={arrow} alt="" className="Arrow_button_link" />
            </a>
          </div>
        </div>

        <hr className="text-white" />
        {/* To here */}
      </div>

      {/* Section 4 - Services code ends*/}

      {/* Section 5- Our Data and happy Customers code starts */}
      <div class="container-counter text-center">
        <div class="row">
          <p className="unbounded text-uppercase fw-bold mb-0">
            <span style={{ color: "#C81E61" }}>// </span>04 - Our Data
          </p>
          <h1 className="gloock-regular">
            The reasons why <br />
            you should work with us
          </h1>
          <div class="col-lg-3 col-md-3 col-sm-6">
            <img src={circle} alt="" className="img-fluid" />
            <h2 data-max="820" id="test" className="fw-bold count-number">
              +
            </h2>
            <h4 className="gloock-regular heading-texts">Data Analytics</h4>
          </div>
          <div class="col-lg-3 col-md-3 col-sm-6">
            <img src={circle} alt="" />
            <h2 data-max="120" id="test" className="fw-bold count-number">
              K
            </h2>
            <h4 className="gloock-regular heading-texts">Data Management</h4>
          </div>
          <div class="col-lg-3 col-md-3 col-sm-6">
            <img src={circle} alt="" />
            <h2 data-max="512" id="test" className="fw-bold count-number">
              +{" "}
            </h2>
            <h4 className="gloock-regular heading-texts">Managed Analytics</h4>
          </div>
          <div class="col-lg-3 col-md-3 col-sm-6">
            <img src={circle} alt="" />
            <h2 data-max="430" id="test" className="fw-bold count-number">
              +
            </h2>
            <h4 className="gloock-regular heading-texts">
              Big Data Consulting
            </h4>
          </div>
        </div>
      </div>
      {/* Section 5- Our Data and happy Customers code ends*/}

      {/* Section 6- Client Success Section code starts*/}

      <div className="row p-5 mb-4 Client-Success-section">
        <div className="col-lg-4 col-md-4 col-sm-12">
          <div className="div-internal-container p-5">
            <p className="unbounded text-uppercase text-start fw-bold">
              <span style={{ color: "#C81E61" }}>// </span>04 - Success
            </p>
            <h1 className="gloock-regular text-start">
              Customer satisfaction data
            </h1>
          </div>
        </div>
        <div className="col-lg-4 col-md-4 col-sm-12">
          <img src={success_data} alt="" className="img-fluid" />
        </div>
        <div className="col-lg-4 col-md-4 col-sm-12">
          <div className="div-internal-container p-5">
            <p className="unbounded fw-semi-bold text-start">
              84% Clients Very Satisfied
            </p>

            <p className="unbounded fw-semi-bold text-start">
              10% Clients Satisfied
            </p>
            <p className="unbounded fw-semi-bold text-start">
              4% Client Nuetral
            </p>
            <p className="unbounded fw-semi-bold text-start">
              1% Somewhat dissatisfied
            </p>
          </div>
        </div>
      </div>

      {/* Section 6- Client Success Section code ends*/}

      {/* Section 7- Client Feedbacks code starts */}
      <div className="row p-5 mb-4">
        <div className="col-lg-4 col-md-4 col-sm-12 text-start mb-4">
          <img src={Client_feedback_icon} alt="" className="img-fluid" />
          <h1 className="gloock-regular">What our happy client say</h1>
          <p className="unbounded">
            Optimize your impact this holiday season with an AI-driven,
            multichannel marketing strategy.
          </p>
          <img src={Rating_icon} alt="" className="img-fluid mt-2" />
        </div>
        <div className="col-lg-8 col-md-8 col-sm-12 mb-4">
          <div className="inner-container-feedback-slider p-5">
            <Slider {...second_slider_settings}>
              <div>
                <p>
                  <FaQuoteLeft style={{ color: "black" }} />
                </p>

                <p className="unbounded text-center">
                  With the team, organizing exams is an easy and simple process
                  for me. The team is really helpful and responds on time. I
                  will surely be going to recommend them.
                </p>
                <p className="unbounded fw-semibold">S. K Garg, Principal </p>
                <span style={{ color: "#C81E61", fontWeight: "bold" }}>
                  Deen Dayal Upadhyay College
                </span>
              </div>
              <div>
                <p>
                  <FaQuoteLeft style={{ color: "black" }} />
                </p>

                <p className="unbounded text-center">
                  With the team, organizing exams is an easy and simple process
                  for me. The team is really helpful and responds on time. I
                  will surely be going to recommend them.
                </p>
                <p className="unbounded fw-semibold">Ranbir Singh </p>
                <span style={{ color: "#C81E61", fontWeight: "bold" }}>
                  Vice Chancellor, National Law University
                </span>
              </div>
              <div>
                <p>
                  <FaQuoteLeft style={{ color: "black" }} />
                </p>

                <p className="unbounded text-center">
                  After trying out lots of others, I didn't think I would find
                  one better when my friends suggested Cyberica. I've never had
                  an easier time organizing exams. I like the experience with
                  the team and would like to recommend them.
                </p>
                <p className="unbounded fw-semibold">S. K Garg, Principal </p>
                <span style={{ color: "#C81E61", fontWeight: "bold" }}>
                  Deen Dayal Upadhyay College
                </span>
              </div>
            </Slider>
          </div>
        </div>
      </div>
      {/* Section 7- Client Feedbacks code ends */}
    </div>
  );
}

// Javascript code for Counters
function inVisible(element) {
  //Checking if the element is
  //visible in the viewport
  var WindowTop = $(window).scrollTop();
  var WindowBottom = WindowTop + $(window).height();
  var ElementTop = element.offset().top;
  var ElementBottom = ElementTop + element.height();
  //animating the element if it is
  //visible in the viewport
  if (ElementBottom <= WindowBottom && ElementTop >= WindowTop)
    animate(element);
}

function animate(element) {
  //Animating the element if not animated before
  if (!element.hasClass("ms-animated")) {
    var maxval = element.data("max");
    var html = element.html();
    element.addClass("ms-animated");
    $({
      countNum: element.html(),
    }).animate(
      {
        countNum: maxval,
      },
      {
        //duration 5 seconds
        duration: 5000,
        easing: "linear",
        step: function () {
          element.html(Math.floor(this.countNum) + html);
        },
        complete: function () {
          element.html(this.countNum + html);
        },
      }
    );
  }
}

//When the document is ready
$(function () {
  //This is triggered when the
  //user scrolls the page
  $(window).scroll(function () {
    //Checking if each items to animate are
    //visible in the viewport
    $("h2[data-max]").each(function () {
      inVisible($(this));
    });
  });
});

// Javascript code for Counters

export default Homepage;
