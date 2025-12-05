import "./App.css";
import Loader from "./Navbar/Loader";
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
const Homepage = lazy(() => import("./Homepage/Homepage"));
const Footer = lazy(() => import("./Footer/Footer"));
const Navbar = lazy(() => import("./Navbar/Navbar"));
const OnlineRegistrationPortal = lazy(() =>
  import(
    "./Services/360 Examination Services/Online Registration Portal/OnlineRegistrationPortal"
  )
);
const InternetBasedTest = lazy(() =>
  import(
    "./Services/360 Examination Services/Internet Based Test/InternetBasedTest"
  )
);
const LanBasedTest = lazy(() =>
  import("./Services/360 Examination Services/Lan Based Test/LanBasedTest")
);
const TabBasedTest = lazy(() =>
  import("./Services/360 Examination Services/Tab Based Test/TabBasedTest")
);
const PaperBasedTest = lazy(() =>
  import("./Services/360 Examination Services/Paper Based Test/PaperBasedTest")
);

const RoutingSwitchingNetworking = lazy(() =>
  import(
    "./Services/Digital Infrastructure/Routing Switching Networking/RoutingSwitchingNetworking"
  )
);
const WifiSolution = lazy(() =>
  import("./Services/Digital Infrastructure/Wifi Solution/WifiSolution")
);
const CCTVInstallationInCampus = lazy(() =>
  import("./Services/Digital Infrastructure/CCTV/CCTVInstallationInCampus")
);
const DataStorage = lazy(() =>
  import("./Services/Digital Infrastructure/Data Storage/DataStorage")
);
const DataCenter = lazy(() =>
  import("./Services/Digital Infrastructure/Data Center/DataCenter")
);
const CyberSecurity_Hardware_Software = lazy(() =>
  import(
    "./Services/Digital Infrastructure/Cybersecurity - Hardware & Software/CyberSecurity_Hardware_Software"
  )
);

const Web_and_Software_Development_Services = lazy(() =>
  import(
    "./Services/Web and Software Development Services/Web_and_Software_Development_Services"
  )
);
const DigitalMarketingSolution = lazy(() =>
  import("./Services/Digital Marketing Solution/DigitalMarketingSolution")
);
const AboutUs = lazy(() => import("./About Us/AboutUs"));
const ContactUs = lazy(() => import("./Contact Us/ContactUs"));
const CampusAutomation = lazy(() =>
  import("./Services/Campus Automation/CampusAutomation")
);

// Main Code Starts from here

function App() {
  return (
    <div className="App">
      {/* <Header /> */}

      <Suspense fallback={<Loader />}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Homepage />}></Route>
          <Route path="/about-us" element={<AboutUs />}></Route>
          <Route path="/contact-us" element={<ContactUs />}></Route>
          <Route
            path="/services/online-registration-portal"
            element={<OnlineRegistrationPortal />}
          ></Route>
          <Route
            path="/services/internet-based-test"
            element={<InternetBasedTest />}
          ></Route>
          <Route
            path="/services/lan-based-test"
            element={<LanBasedTest />}
          ></Route>
          <Route
            path="/services/tab-based-test"
            element={<TabBasedTest />}
          ></Route>
          <Route
            path="/services/paper-based-test"
            element={<PaperBasedTest />}
          ></Route>
          <Route
            path="/services/routing-switching-networking"
            element={<RoutingSwitchingNetworking />}
          ></Route>
          <Route
            path="/services/wifi-solution"
            element={<WifiSolution />}
          ></Route>
          <Route
            path="/services/cctv-installation-in-campus"
            element={<CCTVInstallationInCampus />}
          ></Route>
          <Route
            path="/services/data-storage"
            element={<DataStorage />}
          ></Route>
          <Route path="/services/data-center" element={<DataCenter />}></Route>
          <Route
            path="/services/cybersecurity-hardware-and-software"
            element={<CyberSecurity_Hardware_Software />}
          ></Route>
          <Route
            path="/services/Web-and-software-development-services"
            element={<Web_and_Software_Development_Services />}
          ></Route>
          <Route
            path="/services/digital-marketing-solution"
            element={<DigitalMarketingSolution />}
          ></Route>
          <Route
            path="/services/campus-automation"
            element={<CampusAutomation />}
          ></Route>
        </Routes>
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;
