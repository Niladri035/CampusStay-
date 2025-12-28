import img3 from "../image/img3.png";
import SearchBar from "./SearchBar";
import MostViewed from "./MostViewed";
import Footer from "./Footer";

const MainBody = () => {
  return (
    <>
      <section className="hero">
        <img src={img3} alt="Campus" />

        <div className="hero-text">
          <h1>
            Find Your Perfect <br /> Campus Stay Is Simple
          </h1>
          <p>Comfortable • Affordable • Secure</p>
          <button>
            Search <i className="ri-arrow-right-long-line"></i>
          </button>
        </div>

        
        <SearchBar />
      </section>


      <MostViewed />
      
      <Footer />
    </>
  );
};

export default MainBody;
