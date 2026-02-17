import React from "react";
import "./footer.css";

import { PiInstagramLogoFill } from "react-icons/pi";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

function FooterCompo() {
  return (
    <footer>
      <div className="main-footer">
        <div className="footer-about-sec">
          <img
            src="https://horizons-cdn.hostinger.com/20d05c82-90d2-47d3-bd14-409ee5135b9d/1b680626744c7cb9599c7410ae9bdd50.jpg"
            width={50}
            height={50}
          />
          <p></p>
          <p></p>
          <p>
            At AD Marketing, we specialize in building and growing your online
            presence. With 500+ GMB profiles ranked in the top 3 across India
            and 50+ Social Media accounts actively managed, we deliver results
            that matter. Our services include GMB Creation, GMB Top-3 Ranking,
            GMB Sponsored Ads, Profile Verification, Suspension Recovery, Phone
            Number Updates, as well as complete Social Media Management & Web
            Design services.
          </p>
        </div>

        <div className="footer-contact-info">
          <h2>Contact Us</h2>
          <div className="links">
            <div className="d-flex gap-3">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                //   viewBox=""
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                className="ext-white"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              <div>
                <a
                  href="tel:+919152083341"
                  className="phone-link"
                >
                  +919152083341
                </a>
              </div>
            </div>
            <br />
            <a
              href="https://wa.me/919152083341"
              target="_blank"
              rel="noopener noreferrer"
              className="d-flex gap-3"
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
                className="w-4 h-4 mt-1 flex-shrink-0 text-[#25D366]"
              >
                <path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"></path>
              </svg>
              <span>+919152083341</span>
            </a>
            <br />

            <a href="mailto:info@admarketingind.in" className="d-flex gap-3">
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
                className="w-4 h-4 mt-1 flex-shrink-0"
              >
                <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
              </svg>
              <span>info@admarketingind.in</span>
            </a>
            <br />

            <div className="flex items-start space-x-2 text-gray-400 text-sm">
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
                className="w-4 h-4 mt-1 flex-shrink-0"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span>
                R-09, BD-26, MHADA Colony Road no-02, Akurli Yash CHS LTD, near
                Gulab Computer, Lokhandwala Twp, Kandivali [E], Mumbai,
                Maharashtra 400101
              </span>
            </div>
          </div>
        </div>

        <div className="footer-social">
          <h2>Follow Us</h2>
          <div className="social-profiles">
            <a href="" target="_blank">
              <span className="">
                <PiInstagramLogoFill />
              </span>
            </a>
            <a href="" target="_blank">
              <span className="">
                <FaFacebook />
              </span>
            </a>
            <a href="" target="_blank">
              <span className="">
                <FaTwitter />
              </span>
            </a>
            <a href="" target="_blank">
              <span className="">
                <FaLinkedin />
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className="copyright-footer">
        <span>© 2026 AD Marketing. All rights reserved.</span>
      </div>
    </footer>
  );
}

export default FooterCompo;
