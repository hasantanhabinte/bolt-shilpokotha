import React, { useState } from "react";
import SideBar from "../SideBar/Index";
import ProductItem from "../ProductItem/Index";
// 1. IMPORT DATA AT THE VERY TOP
import { productData } from "../ProductData";

import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import { IoGrid } from "react-icons/io5";
import { MdOutlineFormatListBulleted } from "react-icons/md";
import { FaAngleDown } from "react-icons/fa6";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";

const ProductListing = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [view, setView] = useState("grid");
  const productsPerPage = 8;

  // 2. Logic now works because productData is imported above
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

  const currentProducts = productData.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="py-8 px-3 bg-[#d1c9bd]">
      <div className="container mx-auto flex gap-4 items-start">
        {/* Sidebar */}
        <div className="sidebarWrapper hidden lg:block w-[20%] sticky top-4 self-start rounded-xl overflow-hidden shadow-sm">
          <SideBar />
        </div>

        {/* Right Content */}
        <div className="rightcontent w-full lg:w-[80%]">
          <div className="productHeader relative z-30 flex items-center justify-between bg-white/40 backdrop-blur-md p-3 rounded-xl mb-6 border border-white/20 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setView("grid")}
                  className={`w-10 h-10 flex items-center justify-center rounded-full shadow-sm transition-all border 
                  ${
                    view === "grid"
                      ? "bg-white text-[#891b1b] border-gray-100"
                      : "text-gray-400"
                  }`}
                >
                  <IoGrid size={18} />
                </button>

                <button
                  onClick={() => setView("list")}
                  className={`w-10 h-10 flex items-center justify-center rounded-full shadow-sm transition-all border 
                  ${
                    view === "list"
                      ? "bg-white text-[#891b1b] border-gray-100"
                      : "text-gray-400"
                  }`}
                >
                  <MdOutlineFormatListBulleted size={22} />
                </button>
              </div>
              <span className="text-gray-700 text-sm font-medium tracking-wide">
                Showing{" "}
                <span className="text-black font-bold">
                  {productData.length}
                </span>{" "}
                artisanal products
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-gray-600 text-sm font-semibold">
                Sort By:
              </span>
              <div className="relative group">
                <button className="bg-white/80 border border-gray-200 px-4 py-2 rounded-lg shadow-sm flex items-center gap-8 text-[13px] font-bold uppercase tracking-wider min-w-[160px] justify-between">
                  Name, A to Z
                  <FaAngleDown className="text-gray-400" />
                </button>
                <div className="absolute right-0 top-[110%] w-[200px] bg-white shadow-2xl border border-gray-100 rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-[999] transform origin-top">
                  {[
                    "Name, A to Z",
                    "Name, Z to A",
                    "Price, Low to High",
                    "Price, High to Low",
                  ].map((option) => (
                    <button
                      key={option}
                      className="w-full text-left px-5 py-2.5 hover:bg-[#891b1b] hover:text-white text-[13px] font-medium transition-colors"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 3. IMPORTANT: Use 'currentProducts' here instead of 'productData' to make pagination work */}
          <div
            className={
              view === "grid"
                ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
                : "flex flex-col gap-4"
            }
          >
            {currentProducts.map((product) => (
              <ProductItem key={product.id} item={product} view={view} />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-12 py-6 bg-white/30 rounded-xl border border-white/20">
            <Stack spacing={2}>
              <Pagination
                count={Math.ceil(productData.length / productsPerPage)}
                page={currentPage}
                onChange={handlePageChange}
                variant="outlined"
                shape="rounded"
                sx={{
                  "& .MuiPaginationItem-root": {
                    color: "#891b1b",
                    borderColor: "#891b1b",
                    fontWeight: "bold",
                  },
                  "& .Mui-selected": {
                    backgroundColor: "#891b1b !important",
                    color: "#fff !important",
                  },
                }}
              />
            </Stack>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductListing;
