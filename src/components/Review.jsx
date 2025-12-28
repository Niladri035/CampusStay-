import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";


const reviews = [
  {
    name: "Sarah Johnson",
    role: "First-time Renter",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    title: "Found my dream home in just 2 weeks.",
    text: "CampusStay made finding my apartment incredibly easy. The entire process was smooth, from browsing to signing the lease.",
    rating: 5,
  },
  {
    name: "Amit Verma",
    role: "Working Professional",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    title: "The most stress-free renting experience.",
    text: "No paperwork headaches, great support, and verified listings. Highly recommended.",
    rating: 5,
  },
  {
    name: "Riya Sharma",
    role: "Student",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
    title: "Safe, affordable, and reliable homes.",
    text: "CampusStay helped me find a perfect PG near my college with full security.",
    rating: 4,
  },
];

const Reviews = () => {
  return (
    <section className="reviews">
      <h1>
        Hear From Our <span>Happy Customers</span>
      </h1>

      <p className="reviews-subtitle">
        Thousands of satisfied renters have found their perfect homes through
        CampusStay. Read their inspiring stories and discover why they trust us.
      </p>

      <div className="reviews-wrapper">
        <div className="review-card">
          <Swiper
            modules={[Autoplay]}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            loop={true}
            className="review-swiper"
          >
            {reviews.map((review, index) => (
              <SwiperSlide key={index}>
                <div className="review-content">
                  <div className="review-top">
                    <span className="index">0{index + 1}</span>
                    <div className="stars">{"★".repeat(review.rating)}</div>
                  </div>

                  <p className="review-text">{review.text}</p>

                  <span className="label">/TESTIMONIAL</span>

                  <h2>{review.title}</h2>

                  <div className="review-user">
                    <img src={review.avatar} alt={review.name} className="avatar" />
                    <div>
                      <strong>{review.name}</strong>
                      <p>{review.role}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="review-image">
          <img
            src="https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg"
            alt="home"
          />
          <div className="verified">
            ✔ Verified Review
            <span>100% authentic feedback</span>
          </div>
        </div>
      </div>
      
    </section>
  );
};

export default Reviews;
