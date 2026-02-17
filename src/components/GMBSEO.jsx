import React from "react";
import "./GMBSEO.css"

function GMBSEO() {
  const GmbSeo = [
    { icon: "05", heading: "Keyword Research", text: "Identifying high-value search terms your customers use." },
    { icon: "05", heading: "Competitor Analysis", text: "Analyzing top competitors to uncover ranking strategies." },
    { icon: "05", heading: "Content Creation", text: "Crafting compelling posts and descriptions." },
    { icon: "05", heading: "Graphic Designing", text: "Creating visually appealing graphics for posts and profile." },
    { icon: "05", heading: "Landing Page Optimization", text: "Ensuring your website converts GMB traffic effectively." },
    { icon: "05", heading: "Reviews Management", text: "Generating and responding to reviews to build trust." },
    { icon: "05", heading: "Regular Posts", text: "Keeping your profile fresh with consistent updates." },
  ];
  return (
    <div className="mainDiv">
    <div className="GMBSEO-section">
      <h1>What We Do for GMB SEO</h1>
      <div className="seo-cards">
        {GmbSeo.map((item , index)=>(
            <div className="seo-card">
                <div className="seo-icon">
                    <span>{item.icon}</span>
                </div>
                <div className="seo-detail">
                    <h3>{item.heading}</h3>
                    <p>{item.text}</p>
                </div>
            </div>
        ))}
      </div>
    </div>
    </div>
  );
}

export default GMBSEO;
