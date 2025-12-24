import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules"; // Add Autoplay
import "swiper/css/bundle";
import "./HomeSlider.css";

const HomeSlider = () => {
  const slides = [
    "/Slide1.png",
    "/Slide2.png",
    "/Slide3.jpg",
    "/Slide4.png",
    "/Slide5.png",
    "/Slide6.webp",
  ];

  return (
    <div className="max-w-[1200px] mx-auto bg-[#f3efe9] rounded-2xl ">
      <div className="grid grid-cols-1 md:grid-cols-[25%_70%] gap-10 items-center">
        {/* LEFT CONTENT */}
        <div className="ml-[20px]">
          <h2 className="text-[34px] leading-tight font-[500] text-[#3b2f2a] mb-4">
            Bangladeshi Handcrafted Fashion
          </h2>
          <p className="text-[15px] text-[#6b5f58] mb-5">
            Explore timeless sarees and artisan-made ethnic wear inspired by
            Bangladeshi heritage.
          </p>
          <button className="px-5 py-2.5 bg-[#7a3e2d] text-white rounded text-[13px] hover:bg-[#633226] transition">
            Shop Collection
          </button>
        </div>

        {/* RIGHT SLIDER */}
        <div className="p-3 border border-[#cbb8a0] rounded-xl bg-[#efe7dc] shadow-sm">
          <div className="p-2 border border-[#e1d2c0] rounded-lg bg-[#e1dcd3] HomeSwiper">
            <Swiper
              modules={[Navigation, Autoplay]} // Add Autoplay
              navigation
              autoplay={{
                delay: 3000, // 3 seconds
                disableOnInteraction: false, // continue autoplay after user interaction
              }}
              loop={true} // infinite loop
              spaceBetween={20}
              slidesPerView={1} // change as needed
              className="aspect-[16/9]"
            >
              {slides.map((img, index) => (
                <SwiperSlide
                  key={index}
                  className="flex items-center justify-center"
                >
                  <img
                    src={img}
                    alt="Banner"
                    className="w-full h-full object-contain"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeSlider;
