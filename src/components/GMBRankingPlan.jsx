import React from "react";
import "./GMBRankingPlan.css";

function GMBRankingPlan() {
  const plans = [
    {
      heading: "Profile Optimization",
      subheading: "Keyword-Focused Optimization",
      paga: "We optimize your profile with relevant keywords, ensuring NAP consistency, and refining descriptions, categories, and services to attract the right customers.",
      icon: "",
    },
    {
      heading: "Profile Activity",
      subheading: "Daily/Regular Updates",
      paga: "Regular posts, updates, and photos keep your profile active and engaging, signaling relevance to Google's algorithm and keeping your audience informed.",
      icon: "",
    },
    {
      heading: "Customer Activity",
      subheading: "Reviews, Clicks & Searches",
      paga: "We focus on generating reviews, increasing profile clicks, and boosting brand searches to enhance your GMB profile's authority and ranking.",
      icon: "",
    },
  ];
  return (
    <div className="GMBRankingPlan">
      <div className="GMBRankingPlan-header">
        <h1>90-Day GMB Ranking Plan</h1>
        <h4>Our Flagship Program with a 100% Money-Back Guarantee 🏆</h4>
        <span>
          A comprehensive, results-driven strategy to elevate your business to
          the top of local search results within 90 days.
        </span>
      </div>

      <div className="GMBRankingPlan-cards">
        {plans.map((item , index)=>(
            <div className="plan-card">
                <div className="card-heading">
                    <span className="icon">OO</span>
                    <h2>{item.heading}</h2>
                </div>
                <h4>{item.subheading}</h4>
                <p>{item.paga}</p>
            </div>
        ))}
      </div>
    </div>
  );
}

export default GMBRankingPlan;
