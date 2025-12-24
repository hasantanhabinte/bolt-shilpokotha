import React from "react";
import HomeSlider from "../../components/HomeSlider";
import HomeCatSlider from "../../components/Header/HomeCatSlider";
import { LiaShippingFastSolid } from "react-icons/lia";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import ProductsSlider from "../../components/ProductsSlider/Index";
import SecondBanner from "../../components/SecondBanner";
import BlogItem from "../../components/BlogItem";

import HeroBanner from "../../components/HeroBanner";

const Home = () => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <div className="HomeSlider-Wrapper pt-[30px] md:pt-[50px]">
        <HomeSlider />
      </div>

      <section className="pt-8">
        <div className="container mx-auto px-4">
          {/* Your new HeroBanner replaces HomeSlider */}
          <HeroBanner />
        </div>
      </section>

      <HomeCatSlider />

      <section className="py-8">
        <div className="container">
          <div className="flex items-center justify-between">
            <div className="leftsec w-[40%] pl-[30px]">
              <h2 className="text-[22px] font-[600]">Popular Product</h2>
              <p className="text-[14px] font-[400]">
                Do Not Miss The Current Product Until The End Of December
              </p>
            </div>
            <div className="rightsection w-[60%]">
              <Box className="w-[90%] bg-[#B89B7A]">
                <Tabs
                  value={value}
                  onChange={handleChange}
                  variant="scrollable"
                  scrollButtons="auto"
                  aria-label="scrollable auto tabs example"
                >
                  <Tab label="Fashion" />
                  <Tab label="Bags" />
                  <Tab label="Footwere" />
                  <Tab label="Beauty" />
                  <Tab label="Jewellery" />
                  <Tab label="Wellness" />
                  <Tab label="Home Decor" />
                </Tabs>
              </Box>
            </div>
          </div>
          <ProductsSlider items={5} />
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container">
          <div className="FreeShipping w-[100%] p-4 border border-[#7a3e2d] flex items-center rounded-md">
            <div className="col1 flex items-center gap-4 w-[30%] text-right ">
              <LiaShippingFastSolid className="text-[35px]" />
              <span className="font-[18px] font-[600] uppercase">
                Free Shipping
              </span>
            </div>

            <div className="col2 w-[40%] text-left mb-0 font-[500]">
              <p>Free Shipping On Your First Order and over $200</p>
            </div>

            <div className="col3 w-[30%]">
              <p className="font-bold text-[25px]">-Only $200*</p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full max-w-[1000px] mx-auto px-1 py-8">
        <div className="border-[2px] border-[#b8860b] rounded-sm p-0.5 shadow-lg ">
          <div className="border border-[#b8860b]/20">
            <img
              src="/banner.png"
              alt="ShilpoKotha Banner"
              className="w-full h-[200px] block"
            />
          </div>
        </div>
      </section>

      <section className="">
        <div className="container">
          <h2 className="text-[22px] font-[600] pb-[0px] pt-[10px]">
            Craft and Heritage
          </h2>
          <ProductsSlider items={5} />
        </div>
        <SecondBanner />
      </section>

      <section className="">
        <div className="container">
          <h2 className="text-[22px] font-[600] pb-[0px] pt-[10px]">
            Best Selling
          </h2>
          <ProductsSlider items={5} />
        </div>
      </section>
      <section>
        <div className="container mx-auto">
          <BlogItem />
        </div>
      </section>
    </>
  );
};

export default Home;
