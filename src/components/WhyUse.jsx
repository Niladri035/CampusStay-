import React from "react";


const WhyUse = () => {
  return (
    <section className="whyuse">
      <h1>
        Why Choose <span>CampusStay</span>?
      </h1>

      <p className="subtitle">
        Because we made renting as easy as it should be. No endless paperwork,
        no uncertainty, and with the support of a team that's with you every
        step of the way.
      </p>

      <div className="whyuse-cards">
        {/* Card 1 */}
        <div className="why-card light">
          <span className="pill dark">COMFORT</span>

          <div className="card-content">
            <h2>Everything In One Place</h2>
          </div>

          <img
            src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg"
            alt="comfort"
          />
        </div>

        {/* Card 2 */}
        <div className="why-card image">
          <span className="pill white">Trust</span>

          <img
            src="https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg"
            alt="trust"
          />

          <div className="overlay">
            <h2>We’re With You Every Step of the Way</h2>
          </div>
        </div>

        {/* Card 3 */}
        <div className="why-card dark">
          <span className="pill white">SIMPLICITY</span>

          <h2>Stress-Free Renting, Made Simple</h2>
        </div>
      </div>
    </section>
  );
};

export default WhyUse;
