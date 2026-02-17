// import React, { useState } from "react";
// import "./nav.css";
// import { NavLink } from "react-router-dom";

// function NavBarComponent() {
//   const [activeLink, setActiveLink] = useState(false);
//   const links = [
//     { name: "Home", route: "/" , activated : true },
//     { name: "GMB Framework", route: "/gmb-framework" , activated : false },
//     { name: "Web design ", route: "/web-design" , activated : false },
//     { name: "whatsapp marketing", route: "/wa-marketing" , activated : false },
//     { name: "Service Area", route: "/service-area" , activated : false },
//     { name: "Contact Us", route: "/contact-us" , activated : false },
//   ];
//   return (
//     <div>
//       <nav
//         className="navbar fixed-top navbar-section navbar-expand-lg"
//         data-bs-theme="dark"
//       >
//         <div className="container-fluid">
//           <div className="logo-section">
//             <img
//               src="https://horizons-cdn.hostinger.com/20d05c82-90d2-47d3-bd14-409ee5135b9d/1b680626744c7cb9599c7410ae9bdd50.jpg"
//               alt="Logo"
//               width="30"
//               height="24"
//             />
//           </div>
//           <button
//             className="navbar-toggler"
//             type="button"
//             data-bs-toggle="collapse"
//             data-bs-target="#navbarNavAltMarkup"
//             aria-controls="navbarNavAltMarkup"
//             aria-expanded="false"
//             aria-label="Toggle navigation"
//           >
//             <span className="navbar-toggler-icon"></span>
//           </button>

//           <div
//             className="collapse navbar-collapse"
//             id="navbarNavAltMarkup"
//           ></div>
//           <div
//             className="collapse navbar-collapse"
//             id="navbarNavAltMarkup"
//           ></div>

//           <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
//             <div className="navbar-nav">
//               {links.map((item, index) => (
//                 <NavLink
//                   className={`nav-link ${item.activated ? "activated-link" : null}`}
//                   to={item.route}
//                   onClick={() => setActiveLink(!activeLink)}
//                 >
//                   {item.name}
//                 </NavLink>
//               ))}
//             </div>
//           </div>

//
//         </div>
//       </nav>
//     </div>
//   );
// }

// export default NavBarComponent;

import React from "react";
import "./nav.css";
import { NavLink } from "react-router-dom";

function NavBarComponent() {
  const links = [
    { name: "Home", route: "/" },
    { name: "GMB Framework", route: "/gmb-framework" },
    { name: "Web design", route: "/web-design" },
    { name: "Whatsapp marketing", route: "/wa-marketing" },
    { name: "Service Area", route: "/service-area" },
    { name: "Contact Us", route: "/contact-us" },
  ];

  return (
    <nav className="navbar fixed-top navbar-section navbar-expand-lg navbar-dark ">
      <div className="container-fluid">
        <div className="logo-section">
          <img
            src="https://horizons-cdn.hostinger.com/20d05c82-90d2-47d3-bd14-409ee5135b9d/1b680626744c7cb9599c7410ae9bdd50.jpg"
            alt="Logo"
            width="70"
            height="64"
          />
        </div>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <div className="navbar-nav ms-auto">
            {links.map((item, index) => (
              <NavLink
                key={index}
                className={({ isActive }) =>
                  isActive ? "nav-link activated-link  dark:text-white" : "nav-link dark:text-white"
                }
                to={item.route}
              >
                {item.name}
              </NavLink>
            ))}
          </div>
        </div>
        <div className="collapse navbar-collapse" id="navbarNavAltMarkup" />
        <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div className="navbar-nav">
            <a className="nav-link active" aria-current="page" href="#">
              Home
            </a>
            <a className="nav-link" href="#">
              Features
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default NavBarComponent;
