import React from "react";
import "./heroSection.css";

function HeroSection() {
  return (
    <div className="hero-section">
      <div className="hero-sec-left">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          <span className="text-red-600 tag-heading">Be Found.</span>
          <br />

          <span className="text-red-600 tag-heading">Be Called.</span>
          <br />
          <span className="text-red-600 tag-heading">Be #1 on Google.</span>
        </h1>
        <p className="text-xl text-gray-300 mb-8 heading-paga">
          We are a Mumbai-based Digital Marketing Agency serving customers
          across India and abroad. We specialize in Google My Business
          Optimization services.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 hero-btns">
          <a
            href="tel:+919152083341"
            className="tel-btn"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="w-5 h-5"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            <span>+919152083341</span>
          </a>


          <a
            href="https://wa.me/919152083341"
            target="_blank"
            rel="noopener noreferrer"
            className="wa-btn"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              className="w-5 h-5"
            >
              <path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"></path>
            </svg>
            
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>

      <div className="hero-sec-right">
        <img
          src="https://horizons-cdn.hostinger.com/20d05c82-90d2-47d3-bd14-409ee5135b9d/ecfb796c-39da-4802-9330-01102d2f0ab7_original-P2YFH.jpg"
          width={"92%"}
          style={{ borderRadius: "15px" }}
        />
      </div>
    </div>
  );
}

export default HeroSection;
