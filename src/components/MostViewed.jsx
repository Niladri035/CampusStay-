import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import PropertyCard from "./PropertyCard";
import img1 from "../image/img1.png";
import img2 from "../image/img2.png";
import img3 from "../image/img3.png";
import WhyUse from "./WhyUse";
import Reviews from "./Review";


const data = [
  {
    image: img1,
    title: "Ocean Breeze Villa",
    location: "Near Campus",
    price: "₹10,000 / month",
  },
  {
    image: img2,
    title: "Jakson House",
    location: "City Center",
    price: "₹7,500 / month",
  },
  {
    image: img3,
    title: "Lakeside Cottage",
    location: "Peaceful Zone",
    price: "₹5,400 / month",
  },
  {
    image: img1,
    title: "Kolaghat Ram Villa",
    location: "Near Campus",
    price: "₹10,000 / month",
  },
  {
    image: img2,
    title: "Samsung House",
    location: "City Center",
    price: "₹7,500 / month",
  },
  {
    image: img3,
    title: "Apple Cottage",
    location: "Peaceful Zone",
    price: "₹5,400 / month",
  },
  {
    image: img1,
    title: "Microsoft Villa",
    location: "Near Campus",
    price: "₹10,000 / month",
  },
  {
    image: img2,
    title: "Google House",
    location: "City Center",
    price: "₹7,500 / month",
  },
  {
    image: img3,
    title: "Amazon Cottage",
    location: "Peaceful Zone",
    price: "₹5,400 / month",
  },
  {
    image: img1,
    title: "Jogonath Ram Villa",
    location: "Near Campus",
    price: "₹10,000 / month",
  },
  {
    image: img2,
    title: "Niladri House",
    location: "City Center",
    price: "₹7,500 / month",
  },
  {
    image: img3,
    title: "Santra Cottage",
    location: "Peaceful Zone",
    price: "₹5,400 / month",
  },
];

// 🔁 duplicate slides (IMPORTANT)
const slides = [...data, ...data, ...data];

const MostViewed = () => {
  return (
    <section className="most-viewed">
      <h1>Most Viewed</h1>
      <p className="subtitle">Popular stays near your campus</p>

      <Swiper
        modules={[Autoplay]}
        slidesPerView={3.7}
        spaceBetween={10}
        loop={true}
        loopAdditionalSlides={3.7}
        speed={1800}
        autoplay={{
          delay: 0,                 // continuous movement
          disableOnInteraction: false,
          pauseOnMouseEnter: false,
        }}
        allowTouchMove={false}     // remove if you want dragging
        breakpoints={{
          0: { slidesPerView: 1.5 },
          768: { slidesPerView: 2.5 },
          1024: { slidesPerView: 3.7 },

        }}
      >
        {slides.map((item, index) => (
          <SwiperSlide key={index}>
            <PropertyCard {...item} />
          </SwiperSlide>
        ))}
      </Swiper>

      <WhyUse/>

      <Reviews/>
      
    </section>
  );
};

export default MostViewed;
