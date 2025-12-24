import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

// Importing your ready components and data
import ProductItem from "../ProductItem/Index";
import { productData } from "../ProductData/index";
import ProductModal from "../ProductModal/index"; // We will create this next

const ProductsSlider = () => {
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [viewProduct, setViewProduct] = useState(null);

  // Function to open modal with specific product data
  const openProductDetailsModal = (product) => {
    setViewProduct(product);
    setIsOpenModal(true);
  };

  const closeProductDetailsModal = () => {
    setIsOpenModal(false);
  };

  return (
    <>
      <div className="ProductsSlider w-full max-w-[1440px] mx-auto px-4 my-4 relative">
        <Swiper
          slidesPerView={5}
          spaceBetween={15}
          navigation={true}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          modules={[Navigation, Autoplay]}
          className="custom-swiper-container"
          breakpoints={{
            320: { slidesPerView: 2, spaceBetween: 10 },
            768: { slidesPerView: 3, spaceBetween: 12 },
            1024: { slidesPerView: 5, spaceBetween: 15 },
          }}
        >
          {productData.map((item) => (
            <SwiperSlide key={item.id}>
              {/* Passing the handle function to the ProductItem */}
              <ProductItem
                item={item}
                onViewDetails={() => openProductDetailsModal(item)}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Product Quick View Modal */}
      {isOpenModal && (
        <ProductModal
          closeModal={closeProductDetailsModal}
          product={viewProduct}
        />
      )}
    </>
  );
};

export default ProductsSlider;
