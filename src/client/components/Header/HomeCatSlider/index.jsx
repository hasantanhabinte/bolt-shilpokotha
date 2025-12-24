import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { Link } from "react-router-dom";
import "swiper/css";
import "swiper/css/navigation";
import "./HomeCatSlider.css";

const categories = [
  { name: "Saree", image: "/Fashion.jpg", slug: "fashion" },
  { name: "Craft Bags", image: "/Craft Bag.webp", slug: "craft-bags" },
  { name: "Footwear", image: "/Footware.webp", slug: "footwear" },
  { name: "Skin Care", image: "/Beauty.webp", slug: "beauty" },
  { name: "Home Decor", image: "/Home Decor.webp", slug: "home-decor" },
  { name: "Jewellery", image: "/Jewellery.jpg", slug: "jewellery" },
  { name: "Wellness", image: "/Wellness.jpg", slug: "wellness" },
  { name: "Handloom", image: "/handloom.png", slug: "handloom" },
  { name: "Pottery", image: "/Pottery.webp", slug: "pottery" },
  { name: "Wood Craft", image: "/WoodCraft.jfif", slug: "wood-craft" },
];

const HomeCatSlider = () => {
  return (
    <div className="HomeCatSlider mt-[10px] px-4 pt-4">
      <div className="container mx-auto">
        <Swiper
          spaceBetween={20}
          navigation={true}
          loop={true}
          modules={[Navigation]}
          breakpoints={{
            320: { slidesPerView: 3, spaceBetween: 10 },
            640: { slidesPerView: 4 },
            768: { slidesPerView: 5 },
            1024: { slidesPerView: 7 },
            1280: { slidesPerView: 8 },
          }}
          className="mySwiper HomeCatSwiper"
        >
          {categories.map((cat, index) => (
            <SwiperSlide key={index}>
              <Link to={`/category/${cat.slug}`} className="block group">
                <div className="flex flex-col items-center">
                  {/* --- ROUNDED FRAME START --- */}
                  <div
                    className="w-[100px] h-[100px] md:w-[120px] md:h-[120px] 
                                  rounded-full overflow-hidden 
                                  border border-[#eaddca] bg-[#fdf7f0] 
                                  flex items-center justify-center 
                                  p-3 shadow-sm transition-all duration-300 
                                  group-hover:shadow-md group-hover:scale-105"
                  >
                    <img
                      src={cat.image}
                      alt={cat.name}
                      /* object-contain ensures NO cropping */
                      className="max-w-full max-height-full object-contain mix-blend-multiply"
                    />
                  </div>
                  {/* --- ROUNDED FRAME END --- */}

                  <h3 className="mt-3 text-[13px] md:text-[14px] font-[500] text-gray-800 group-hover:text-[#b58e58]">
                    {cat.name}
                  </h3>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default HomeCatSlider;
