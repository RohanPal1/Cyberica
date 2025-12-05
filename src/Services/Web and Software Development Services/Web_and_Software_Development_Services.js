import React from "react";
import "../Web and Software Development Services/Web_and_Software_Development_Services.css";
import slide1 from "../Web and Software Development Services/images/slide1.png";
import Group1415 from "../Web and Software Development Services/images/Group1415.png";
import Group1416 from "../Web and Software Development Services/images/Group1416.png";
import Group1417 from "../Web and Software Development Services/images/Group1417.png";
import bg_vector from "../Web and Software Development Services/images/bg-vector.png";
import sliderimage1 from "../Web and Software Development Services/images/sliderimage1.png";
import sliderimage2 from "../Web and Software Development Services/images/sliderimage2.png";
import sliderimage3 from "../Web and Software Development Services/images/sliderimage3.png";
import AI_Bot from "../Web and Software Development Services/images/AI_Bot.png";
import ai from "../Web and Software Development Services/images/ai.png";
import chatbot from "../Web and Software Development Services/images/chatbot.png";
import voicebot from "../Web and Software Development Services/images/voicebot.png";
import list from "../Web and Software Development Services/images/list.png";
import model3d from "../Web and Software Development Services/images/3d_model.png";
import arrow from "../Web and Software Development Services/images/arrow-up-right.png";
import Group_17428 from "../Web and Software Development Services/images/Group_17428.png";
import Group_17418 from "../Web and Software Development Services/images/Group_17418.png";

function Web_and_Software_Development_Services() {
  return (
    <>
      {/* First Section Full image */}
      <div class="row">
        <div class="col-lg-12 col-xl-12 col-md-12 col-sm-12 mb-4 image-container">
          <img
            src={slide1}
            alt=""
            className="img-fluid"
            style={{ height: "100%" }}
          />
          <h2 className="gloock-regular text-start text-white banner-text">
            Web & Software <br />
            Development Services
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
      {/* First Section Full image */}

      <div className="container">
        {/* Second section Website Development */}
        <div className="row mb-4">
          <h1 className="gloock-regular mb-4">Website Development</h1>
          <div className="col-lg-4 col-md-4 col-sm-12 mb-4 text-start">
            <div className="p-5 card-1 animated-card">
              <img src={Group1415} alt="" className="img-fluid flip-image" />
              <h3 className="gloock-regular p-2 " style={{ fontSize: "27px" }}>
                Optimized JS, CSS, React Native &Html
              </h3>
              <p className="unbounded text-start">
                The JS,CSS and HTML coded fully optimized website for compact
                theme size.
              </p>
            </div>
          </div>
          <div className="col-lg-4 col-md-4 col-sm-12 mb-4 text-start">
            <div className="p-5 card-2 animated-card">
              <img src={Group1416} alt="" className="img-fluid flip-image" />
              <h3 className="gloock-regular p-2" style={{ fontSize: "27px" }}>
                Crafted For Better SEO
              </h3>
              <p className="unbounded">
                The theme will be crafted for pass all the rules of google html
                checks.
              </p>
            </div>
          </div>
          <div className="col-lg-4 col-md-4 col-sm-12 mb-4 text-start">
            <div className="card-3 p-5 animated-card">
              <img src={Group1417} alt="" className="img-fluid flip-image" />
              <h3 className="gloock-regular p-2" style={{ fontSize: "27px" }}>
                Image Preloading
              </h3>
              <p className="unbounded">
                Use the process of image preloading on the background to reduce
                page transition.
              </p>
            </div>
          </div>
        </div>
        {/* Second section Website Development */}

        {/* Third section Website Reimagined Slider */}
        <div className="row">
          <h1 className="gloock-regular text-center">
            Website Design Reimagined
            <span style={{ borderBottom: "10px solid red" }}></span>
          </h1>
          <div className="col-lg-12 col-md-12 col-sm-12 mb-4 p-4 slider-container">
            <img
              src={bg_vector}
              alt=""
              className="d-none d-sm-block bg_vector rotate-circularly"
            />
            <div className="internal-container-slider p-4">
              <div
                id="carouselExampleIndicators"
                class="carousel slide"
                data-bs-ride="carousel"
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
                    <img
                      src={sliderimage1}
                      class="d-block w-100 h-100 img-fluid"
                      alt="..."
                    />
                  </div>
                  <div class="carousel-item">
                    <img
                      src={sliderimage2}
                      class="d-block w-100 h-100"
                      alt="..."
                    />
                  </div>
                  <div class="carousel-item">
                    <img
                      src={sliderimage3}
                      class="d-block w-100 h-100"
                      alt="..."
                    />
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
            </div>
          </div>
        </div>
        {/* Third section Website Reimagined Slider */}

        {/* Fourth Section - Conversational AI starts */}

        <div className="row mb-4">
          <div className="col-lg-4 col-md-4 col-sm-12 g-0">
            <div className="internal-container-left">
              <img
                src={AI_Bot}
                alt=""
                className="img-fluid"
                style={{ height: "100%" }}
              />
            </div>
          </div>
          <div
            className="col-lg-8 col-md-8 col-sm-12 g-0"
            style={{ backgroundColor: "#00203E" }}
          >
            <div className="internal-container-right p-5">
              <h3 className="gloock-regular text-start text-white">
                Conversational AI
              </h3>
              <p
                className="unbounded text-start text-white"
                style={{ fontSize: "14px" }}
              >
                Conversations are complex human behaviour used to discuss around
                a goal, ex. Booking a ticket, purchase a product etc. This
                behaviour becomes more complex when different people follow
                different ways and means to hold a conversation. Hence it
                becomes difficult for the BOT / Conversational AI / NLP to
                understand the user input.
              </p>
              <p
                className="unbounded text-start text-white"
                style={{ fontSize: "14px" }}
              >
                IASSIST Chat Bot has been benchmarked against human agent for
                executing user-bot conversations human-like to help organisation
                scale their operations and support their customers better.
              </p>
            </div>
          </div>
        </div>

        {/* Fourth Section - Conversational AI ends */}

        {/* Fifth Section - Features starts */}

        <div className="row">
          <div className="col-lg-6 col-md-6 col-sm-12 mb-4 text-start">
            <div className="card-left p-5 animated-card">
              <img src={ai} alt="" className="img-fluid flip-image" />
              <h3 class="gloock-regular text-start mt-4 mb-4">
                Key features of IASSIST Conversational AI
              </h3>
              <p class="unbounded">
                <b>+</b> Human Agent Handover
              </p>
              <p class="unbounded">
                <b>+</b> Multi Intent Detection
              </p>
              <p class="unbounded">
                <b>+</b> Omni Channel
              </p>
              <p class="unbounded">
                <b>+</b> Sentiment Detection
              </p>
              <p class="unbounded">
                <b>+</b> Spell Correction
              </p>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12 mb-4 text-start">
            <div className="card-right p-5 animated-card">
              <img src={chatbot} alt="" className="img-fluid flip-image" />
              <h3 class="gloock-regular text-start mt-4 mb-4">
                Key Characteristics of Effective Conversational AI
              </h3>
              <p class="unbounded">
                <b>+</b> It is able to understand inputs that are grammatically
                incorrect from Non native language speakers.
              </p>
              <p class="unbounded">
                <b>+</b> It performs when User may input one sentences through
                multiple inputs i.e. multiple input one intent.
              </p>
              <p class="unbounded">
                <b>+</b> It understands input when User may also club multiple
                intents in one sentence.
              </p>
              <p class="unbounded">
                <b>+</b> It can maintain the state of conversation and record of
                previous conversations to avoid asking user for information
                previously provided.
              </p>
              <p class="unbounded">
                <b>+</b> It Detects sentiment and handovers to human agent when
                sentiment is deeply negative.
              </p>
            </div>
          </div>
        </div>

        {/* Fifth Section - Features ends */}

        {/* Sixth Section - Voicebot starts */}

        <div className="row mt-4">
          <div className="col-lg-6 col-md-6 col-sm-12 mb-4 text-start">
            <h1 className="gloock-regular">Voicebot</h1>
            <p className="unbounded" style={{ fontSize: "15px" }}>
              Voicebot is an artificial intelligence (AI) and natural language
              understanding (NLU) based voice channel for any communication that
              converts speech to text format. iAssist's AI driven NLP
              understands the user query, analysis the intent and sentiments to
              produce the best response in form of user understandable speech
              through Text to Speech (TS) engine.
            </p>
            <p className="unbounded" style={{ fontSize: "15px" }}>
              iAssist voice assistant can be easily integrated into various
              devices of customer service like - IVR, chatbot, self-service,
              etc. to extend seamless experience to the customers of every
              industry. It can notably be used for caller authentication for
              critical industries and operations like Banking, Insurance etc.
            </p>
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12 mb-4">
            <img src={voicebot} alt="" className="img-fluid" />
          </div>
        </div>

        {/* Sixth Section - Voicebot ends */}

        {/* Seventh Section - Key Features of  IASSIST Voicebot Starts */}

        <div
          className="row p-4 text-white mb-4 rounded"
          style={{ backgroundColor: "#00203E" }}
        >
          <h2 className="gloock-regular text-center p-3">
            Key Features of IASSIST Voicebot
          </h2>
          <div className="col-lg-3 col-md-3 col-sm-6">
            <p className="unbounded feature-list-item">Language Detection</p>
          </div>
          <div className="col-lg-3 col-md-3 col-sm-6">
            <p className="unbounded feature-list-item">Multilingual</p>
          </div>
          <div className="col-lg-3 col-md-3 col-sm-6">
            <p className="unbounded feature-list-item">
              Personilisation User Calling
            </p>
          </div>
          <div className="col-lg-3 col-md-3 col-sm-6">
            <p className="unbounded feature-list-item">Speech To Text</p>
          </div>
          <div className="col-lg-3 col-md-3 col-sm-6">
            <p className="unbounded feature-list-item">Text To Speech</p>
          </div>
          <div className="col-lg-3 col-md-3 col-sm-6">
            <p className="unbounded feature-list-item">Voice Authentication</p>
          </div>
          <div className="col-lg-3 col-md-3 col-sm-6">
            <p className="unbounded feature-list-item">
              Voice Command Activation
            </p>
          </div>
          <div className="col-lg-3 col-md-3 col-sm-6">
            <p className="unbounded feature-list-item">
              Digital Transmition With Pbx
            </p>
          </div>
        </div>

        {/* Seventh Section - Key Features of  IASSIST Voicebot Ends */}

        {/* Eighth Section - Instant Analytics/BI starts*/}

        <div className="row">
          <div className="col-lg-12 col-md-12 col-sm-12 mb-4 text-start">
            <h2 className="gloock-regular mb-4">Instant Analytics/BI</h2>
            <p className="unbounded" style={{ fontSize: "15px" }}>
              The fixed KPI dashboard presents challenge as these days business
              or tools gather huge amount of data and each data point might have
              relevance in different context hence the future has to move
              towards Flexible KPI Dashboarding or Instant Analytics.
            </p>
            <p className="unbounded" style={{ fontSize: "15px" }}>
              iASSIST is an instant analytics tool for any dashboard to perform
              various interactive analysis to understand data more intuitively
              on ad-hoc basis to help faster and better informed decisions. It
              gives simplified yet flexibility to analyse and present data into
              more friendly format helping granular understanding of individual
              or combination of KPI. This helps improving the operational
              efficiencies of the organisation.
            </p>
            <p className="unbounded" style={{ fontSize: "15px" }}>
              Business Intelligence Bot gets granular business insights
              on-the-go to provide decision-makers critical business metrics
              instantly and help them make crucial and data backed business
              decisions in a faster and cost-effective manner.
            </p>
          </div>
        </div>

        {/* Eighth Section - Instant Analytics/BI ends*/}

        {/* Ninth Section - Key Features and Functionalities starts */}

        <div className="row">
          <div className="col-lg-6 col-md-6 col-sm-12 text-start mb-4">
            <div className="internal-card-container-1 p-5 animated-card">
              <img src={list} alt="" className="img-fluid flip-image" />
              <h3 class="gloock-regular text-start mt-4 mb-4">
                Key Features of Instant Analytics/Bi
              </h3>
              <p class="unbounded">
                <b>+</b> Data Source Agnostic
              </p>
              <p class="unbounded">
                <b>+</b> Easy To Configure and Deploy
              </p>
              <p class="unbounded">
                <b>+</b> Faster Analytics Of Data
              </p>
              <p class="unbounded">
                <b>+</b> Make Dashboard Smarter
              </p>
              <p class="unbounded">
                <b>+</b> Quick Custom Report
              </p>
              <p class="unbounded">
                <b>+</b> Smart Ai Chatting
              </p>
              <p class="unbounded">
                <b>+</b> Talk To Your Database
              </p>
              <p class="unbounded">
                <b>+</b> Text To SQL
              </p>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12 text-start mb-4">
            <div className="internal-card-container-2 p-5 animated-card">
              <img src={model3d} alt="" className="img-fluid flip-image" />
              <h3 class="gloock-regular text-start mt-4 mb-4">
                Key Characteristics
              </h3>
              <p class="unbounded">
                <b>+</b> Interpret complex data with utmost Accuracy.
              </p>
              <p class="unbounded">
                <b>+</b> Find Correlations fast and Easy.
              </p>
              <p class="unbounded">
                <b>+</b> Convert Static KPI to Dynamic KP.
              </p>
              <p class="unbounded">
                <b>+</b> Unified View for Database Analysis.
              </p>
              <p class="unbounded">
                <b>+</b> Seamless Integration with the existing tools and BI
                Dashboard.
              </p>
              <p class="unbounded">
                <b>+</b> Custom Reports from Multiple Tools/ application
                generated instantly.
              </p>
              <p class="unbounded">
                <b>+</b> Tabular Data, Pictorial or Chart Presentation of Data.
              </p>
              <p class="unbounded">
                <b>+</b> Automation of Report Cycle & Notifications at custom
                schedules.
              </p>
            </div>
          </div>
        </div>

        {/* Ninth Section - Key Features and Functionalities ends */}

        {/* Tenth Section - Social Network Connect */}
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
        {/* Tenth Section - Social Network Connect */}
      </div>
    </>
  );
}

export default Web_and_Software_Development_Services;
