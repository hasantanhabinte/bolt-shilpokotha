import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const HeroBanner = () => {
  const slides = [
    { id: 1, image: "/bannerimg.png", title: "Welcome to Our Store" },
    { id: 2, image: "/Bannerimg2.png", title: "New Arrivals" },
    { id: 3, image: "/Bannerimg3.jpg", title: "Summer Collection" },
    { id: 4, image: "/Bannerimg4.png", title: "Big Discounts" },
  ];

  return (
    <div className="hero-banner-wrapper">
      <Swiper
        spaceBetween={10} // Added a small space between slides
        centeredSlides={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            {/* Added rounded-2xl and overflow-hidden here */}
            <div className="relative h-[400px] md:h-[500px] w-full rounded-2x1 overflow-hidden">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover rounded-2xl"
              />
              {/* The overlay also respects the rounded corners now */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <h2 className="text-white text-4xl font-bold">{slide.title}</h2>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroBanner;
