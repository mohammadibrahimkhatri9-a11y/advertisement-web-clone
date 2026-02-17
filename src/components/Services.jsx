import React from 'react';
import "./Services.css";
import { CiCircleCheck } from "react-icons/ci";

function Services() {
    const services_list = [
        "GMB Creation",
        "GMB Top-3 Ranking (Local SEO)",
        "Phone Number Updates",
        "Google Ads for GMB",
        "Suspension Uplift",
        "Verification Pending Help",
    ];

  return (
    <div className='services-section'>
        <div className='services-header'>
            <h1 className='services-heading'>Google My Business Services</h1>
            <h4 className='services-subheading'>Comprehensive GMB solutions to dominate local search.</h4>
        </div>
<br />

        <div className='services-cards'>
            {services_list.map((item , index)=>(
                <div className='service-card'>
                    <p className='card-icon'><CiCircleCheck size={40} color='#dc2626' /></p>
                    <h4 className='card-text'>{item}</h4>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Services