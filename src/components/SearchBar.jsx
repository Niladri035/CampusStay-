import { useState } from "react";
import { locations, propertyTypes, priceRanges } from "../data/locations";

const SearchBar = () => {
  const [city, setCity] = useState("");
  const [street, setStreet] = useState("");
  const [type, setType] = useState("");
  const [price, setPrice] = useState("");

  const streets = city ? locations[city].streets : [];

  return (
    <div className="search-wrapper">
      <div className="search-bar">

        {/* CITY */}
        <div>
          <span>City</span><br />
          <select
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
              setStreet("");
            }}
          >
            <option value="">Select City</option><br />
            {Object.keys(locations).map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        {/* STREET */}
        <div>
          <span>Street</span><br />
          <select
            value={street}
            onChange={(e) => setStreet(e.target.value)}
            disabled={!city}
          >
            <option value="">Select Street</option>
            {streets.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* TYPOLOGY */}
        <div>
          <span>Typology</span><br />
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">Select Type</option>
            {propertyTypes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        {/* PRICE */}
        <div>
          <span>Price</span><br />
          <select value={price} onChange={(e) => setPrice(e.target.value)}>
            <option value="">Select Price</option>
            {priceRanges.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        <button className="search-btn">
          <i className="ri-search-line"></i> Book Now
        </button>

      </div>
    </div>
  );
};

export default SearchBar;
