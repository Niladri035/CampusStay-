const PropertyCard = ({ image, title, location, price }) => {
  return (
    <div className="property-card">
      <img src={image} alt={title} />
      <div className="property-info">
        <h3>{title}</h3>
        <p className="location">{location}</p>
        <p className="price">{price}</p>
      </div>
    </div>
  );
};

export default PropertyCard;
