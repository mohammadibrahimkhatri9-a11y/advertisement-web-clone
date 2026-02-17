import React from "react";
import { BsTelephone } from "react-icons/bs";
import HeroSection from "./HeroSection";
import Services from "./Services";
import GMBRankingPlan from "./GMBRankingPlan";
import GMBSEO from "./GMBSEO";
import DominationPlan from "./DominationPlan";
import WhyChooseUs from "./WhyChooseUs";
import FooterCompo from "./FooterCompo";

function Home() {
  return (
    <div>
      <br />
      <br />
      <br />
      <br />

      <div className="" style={{ backgroundColor: "#db0202e5" }}>
        <div className="container-fluid">
          <a
            href="tel:+919152083341"
            // class="flex items-center justify-center space-x-2 bg-red-600 text-black px-6 py-3 rounded-full font-bold text-lg hover:bg-red-500 transition-colors"
            style={{ textDecoration: "none" }}
          >
            <p className="text-black text-center fs-4 fw-bolder  p-3">
              
              <BsTelephone color="#000" /> +919152083341
            </p>
          </a>
        </div>
      </div>
      <HeroSection />
      <Services />
      <GMBRankingPlan />
      <GMBSEO />
      <DominationPlan />
      <br />
      <br />
      <br />
      <br />
      <WhyChooseUs />
      <FooterCompo />
    </div>
  );
}

export default Home;
