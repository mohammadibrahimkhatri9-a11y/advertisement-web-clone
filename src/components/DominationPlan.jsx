import React from "react";
import "./DominationPlan.css";
import { CiCircleCheck } from "react-icons/ci";

function DominationPlan() {
  const Deliverables = [
    "GMB Top-3 Ranking",
    "White Label Service",
    "Google Sponsored Ads Campaign Support",
    "Initial GMB Audit & Initial Ranking Report",
    "Customer Activity & Reviews Support (25 Reviews Per Month)",
    "Competitor Profile Analysis",
    "100% Money Refund Applicable",
    "Content Writing & Creation",
    "Profile Completion & Optimization",
    "Keyword Optimization",
    "Landing Page Optimization",
    "Daily Content Posting & Updates",
    "Location-Based Keyword Optimization with Graphics",
    "Keyword Tracking",
    "Weekly Report",
    "Daily Creative Graphic Design Post on the Profile (26 per Month)",
    "Daily Work Updates in the WhatsApp Group with Complete Transparency",
  ];
  return (
    <div className="DominationPlan-section">
      <div className="DominationPlan-header">
        <h1>Google Maps Domination Plan</h1>
        <h4>The Ultimate Strategy for Local Market Leadership</h4>
      </div>

      <div className="Deliverables">
        <h2>Here's What You Get (17 Deliverables):</h2>
        <div className="cards">
          {Deliverables.map((item, index) => (
            <div className="deliverable">
              <span>
                <CiCircleCheck />
              </span>

              <p>{item}</p>
            </div>
          ))}
        </div>

        <div class="getQuote-section">
          <a
            href="https://wa.me/918976403018?text=I%20am%20interested%20in%20the%20Google%20Maps%20Domination%20Plan.%20Please%20send%20me%20a%20customised%20quote."
            target="_blank"
            rel="noopener noreferrer"
            // class="inline-flex items-center justify-center space-x-3 bg-[#25D366] hover:bg-[#20b858] text-white px-8 py-5 rounded-full font-bold text-xl transition-all transform hover:scale-105 border-2 border-[#25D366]"
             className="wa-Quote-btn"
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
              class="w-7 h-7"
            >
              <path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"></path>
            </svg>
            <span>Get A Customised Quote</span>
          </a>
          <p class="text-gray-500 mt-4 text-sm">
            Fast response • Custom Strategy • No Hidden Fees
          </p>
        </div>
      </div>
    </div>
  );
}

export default DominationPlan;
