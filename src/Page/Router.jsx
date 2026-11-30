import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import About from "./About";
import Contact from "./Contact";
import Home from "./Home";
import GetQouto from "./GetQouto";
import Services from "./Services";
import Projects from "./Project";
import StielsBase from "./StielsBase";
import ComercialVecal from "./ComercialVecal";
import VecalRepining from "./VecalRepining";
import Greasmarking from "./Greasmarking";
import BAringServices from "./BAringServices";
import CabinateManiFcreing from "./CabinateManiFcreing";
import MarineServices from "./MarineServices";
import HydraulicServices from "./HydraulicServices";
import Careers from "./Careers";

import Gallery from "./Gallery";
import OurStory from "./OurStory";
import ServicesPage from "./StielsBase";
import CommercialVehicleBodiesPage from "./ComercialVecal";
import VehicleEngineRepairPage from "./VecalEngingRepainrg";
import GearsMakingMillingPage from "./Greasmarking";
import BearingsRemovalFittingPage from "./BAringServices";
import VehicleWheelsRepairPage from "./VecalRepining";
import CabinetsManufacturingPage from "./CabinateManiFcreing";

import LaserCutting from "./LaserCutting";
import GalleryPage from "./Gallery";
import OurStoryPage from "./OurStory";
import GetQuotePage from "./GetQouto";
import ServiceDetail from "./ServiceDetail";
import ScrollToTop from "../Component/ScrollToTop";
import SEOManager from "../Component/SEOManager";
import Blog from "./Blog";
import BlogDetail from "./BlogDetail";

function Router() {
  return (
    <>
      <ScrollToTop />
      <SEOManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:serviceId" element={<ServiceDetail />} />
        <Route path="/project" element={<Projects />} />
        <Route path="/projects" element={<Navigate to="/project" replace />} />
        <Route path="/get-quote" element={<GetQuotePage />} />
        <Route path="/get-qouto" element={<Navigate to="/get-quote" replace />} />
        <Route path="/services/steel-fabrication" element={<ServicesPage />} />
        <Route
          path="/services/vehicle-bodies"
          element={<CommercialVehicleBodiesPage />}
        />
        <Route
          path="/services/engine-repair"
          element={<VehicleEngineRepairPage />}
        />
        <Route
          path="/services/gears-milling"
          element={<GearsMakingMillingPage />}
        />

        <Route
          path="/services/bearings"
          element={<BearingsRemovalFittingPage />}
        />

        <Route
          path="/services/wheels-repair"
          element={<VehicleWheelsRepairPage />}
        />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/our-story" element={<OurStoryPage />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/career" element={<Navigate to="/careers" replace />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetail />} />

        <Route
          path="/services/cabinets"
          element={<CabinetsManufacturingPage />}
        />
        <Route
          path="/services/marine-services"
          element={<MarineServices />}
        />
        <Route
          path="/services/hydraulic-services"
          element={<HydraulicServices />}
        />
        <Route
          path="/services/laser-cutting"
          element={<LaserCutting />}
        />
        {/* <Route path="/contact" element={<Contact />} /> */}
      </Routes>
    </>
  );
}

export default Router;
