import React from 'react';
import "./WhyChooseUs.css"

function WhyChooseUs() {
    const why = [
        {text : "500+ Google My Business Profiles in the Top-3" ,  icon : "12"},
        {text : "1000+ GMB Profiles Created" ,  icon : "12"},
        {text : "500+ Websites Developed" ,  icon : "12"},
        {text : "25+ SMM Clients" ,  icon : "12"}
    ]
  return (
    <div className='WhyChooseUs-section'>
        <h1>Why Choose Us?</h1>
        <h3>90-Day GMB Top-3 Ranking OR 100% Money-Back Guarantee</h3>
        <div className='why-cards'>
            {why.map((item , index)=>(
                <div className='why-card'>
                    <span>{item.icon}</span>
                    <h5>{item.text}</h5>
                </div>
            ))}
        </div>
    </div>
  )
}

export default WhyChooseUs