import "./Testimonials.css";
import Title from "../title/Title";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import Stars from "../Stars/Stars";
import Qoute from "../../assets/quote.svg";
import { testimonialItem } from "../../Data";

import "swiper/css";
import "swiper/css/pagination";

const Testimonials = () => {
  return (
    <section className="testimonials section">
      <Title
        subtitle="Testimonials"
        title={
          <>
            What Our Awesome <span>Clients Say</span> About Us
          </>
        }
      />
      <Swiper
        slidesPerView={1}
        loop={true}
        grabCursor={true}
        spaceBetween={30}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        breakpoints={{
          576: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
        }}
        className="container"
      >
        {testimonialItem.map(({ img, name, description, stars }, index) => (
          <SwiperSlide className="testimonials-item" key={index}>
            <div className="testimonials-bg">
              <img src={Qoute} alt="" className="testimonials-quote" />
              <div className="testimonials-data">
                <img src={img} alt="" className="testimonials-img" />
                <div>
                  <h3 className="testimonials-name">{name}</h3>
                  <p className="testimonials-profile">Customer</p>
                </div>
              </div>
              <p className="testimonials-description">{description}</p>
              <Stars stars={stars} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Testimonials;
