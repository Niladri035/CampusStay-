import React from "react";


const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-left">
          <h2>Every Home Has A Story.<br/>We Help You Write Yours.</h2>
        </div>
        <div className="footer-links">
          <div>
            <h4>Browse CampusStay</h4>
            <ul>
              <li>List for rent</li>
              <li>Publish to sell</li>
              <li>Invest</li>
            </ul>
          </div>
          <div>
            <h4>Work At CampusStay</h4>
            <ul>
              <li>Become a real House Seller</li>
              <li>Be a CampusStay Photographer</li>
            </ul>
          </div>
          <div>
            <h4>About CampusStay</h4>
            <ul>
              <li>Frequently Asked Questions</li>
              <li>Privacy Policy</li>
            </ul>
          </div>
        </div>
        <div className="footer-contact">
          <p><strong>Email</strong><br/>info@campusstay.com</p>
          <p><strong>Phone</strong><br/>+1-800-555-5555</p>
          <div className="footer-social">
            <span>Follow Us</span>
            <div className="social-icons">
              <button>f</button>
              <button>X</button>
              <button>in</button>
              <button>▶</button>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="footer-background-text">CampusStay</span>
        <span className="footer-credit">Design Concept By CampusStay®️</span>
      </div>
    </footer>
  );
};

export default Footer;
