import React, { useState, useEffect } from "react";
import { Dialog, IconButton, Rating, Button, Divider } from "@mui/material";
import { MdClose, MdOutlineShoppingCart } from "react-icons/md";
import {
  FavoriteBorder,
  Add,
  Remove,
  CompareArrows,
} from "@mui/icons-material";

// IMPORTANT: Use your existing working Zoom component
import ProductZoom from "../ProductZoom";

const ProductModal = ({ closeModal, product }) => {
  const [quantity, setQuantity] = useState(1);
  const [activeSize, setActiveSize] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");

  useEffect(() => {
    if (product) {
      setSelectedImage(`/Product${product.id}.webp`);
    }
  }, [product]);

  const sizes = ["S", "M", "L", "XL"];

  if (!product) return null;

  return (
    <Dialog
      open={true}
      onClose={closeModal}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: { borderRadius: "10px", overflow: "hidden" },
      }}
    >
      <div className="relative bg-white p-8">
        {/* Close Button */}
        <IconButton
          onClick={closeModal}
          className="!absolute top-2 right-2 z-50 hover:bg-gray-100"
        >
          <MdClose className="text-gray-600" />
        </IconButton>

        <div className="flex flex-col md:flex-row gap-10">
          {/* LEFT: Image Section */}
          <div className="md:w-[45%] flex gap-4">
            {/* Thumbnails */}
            <div className="flex flex-col gap-3">
              {[1, 2, 3].map((img) => (
                <div
                  key={img}
                  onClick={() => setSelectedImage(`/Product${product.id}.webp`)}
                  className={`w-16 h-20 border rounded overflow-hidden cursor-pointer transition-all ${
                    selectedImage.includes(`Product${product.id}`)
                      ? "border-[#891b1b]"
                      : "border-gray-200"
                  }`}
                >
                  <img
                    src={`/Product${product.id}.webp`}
                    className="w-full h-full object-cover"
                    alt="thumb"
                  />
                </div>
              ))}
            </div>

            {/* Main Zoom Image */}
            <div className="flex-1 border border-gray-100 rounded-lg overflow-hidden bg-[#f9f9f9] flex items-center justify-center min-h-[400px]">
              {/* This uses your ProductZoom component from the other file */}
              <ProductZoom image={selectedImage} />
            </div>
          </div>

          {/* RIGHT: Details Section */}
          <div className="md:w-[55%] flex flex-col gap-4">
            <header>
              <h2 className="text-2xl font-bold text-gray-800 leading-tight">
                {product.name}
              </h2>
              <div className="flex items-center gap-3 mt-3">
                <span className="text-sm text-gray-400">
                  Brands:{" "}
                  <span className="text-gray-700 font-medium">
                    {product.brand || "Heritage"}
                  </span>
                </span>
                <Rating value={product.rating || 4} readOnly size="small" />
              </div>
            </header>

            <div className="flex items-center gap-4 border-t border-b py-3">
              <span className="text-2xl font-bold text-[#891b1b]">
                ৳{product.price}
              </span>
              <span className="ml-auto text-sm font-bold text-[#00a651] bg-[#e6f6ee] px-2 py-1 rounded">
                In Stock
              </span>
            </div>

            {/* Size Box */}
            <div className="size-selection">
              <h4 className="text-sm font-bold text-gray-700 mb-3 uppercase">
                Select Size:
              </h4>
              <div className="flex gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setActiveSize(size)}
                    className={`w-10 h-10 border rounded flex items-center justify-center font-bold transition-all ${
                      activeSize === size
                        ? "bg-[#891b1b] border-[#891b1b] text-white"
                        : "border-gray-200 text-gray-600 hover:border-[#891b1b]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity and Cart */}
            <div className="flex items-center gap-4 mt-2">
              <div className="flex items-center border border-gray-300 rounded h-12 bg-white">
                <IconButton
                  onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                  className="!rounded-none px-3"
                >
                  <Remove fontSize="small" />
                </IconButton>
                <span className="px-5 font-bold text-gray-800">{quantity}</span>
                <IconButton
                  onClick={() => setQuantity(quantity + 1)}
                  className="!rounded-none px-3"
                >
                  <Add fontSize="small" />
                </IconButton>
              </div>

              <Button
                variant="contained"
                fullWidth
                startIcon={<MdOutlineShoppingCart />}
                sx={{
                  backgroundColor: "#891b1b",
                  height: "48px",
                  fontWeight: "bold",
                  textTransform: "uppercase",
                  "&:hover": { backgroundColor: "#691414" },
                }}
              >
                Add to Cart
              </Button>
            </div>

            <div className="flex items-center gap-6 mt-2 text-sm font-medium text-gray-600">
              <button className="flex items-center gap-2 hover:text-[#891b1b]">
                <FavoriteBorder fontSize="small" /> Add to Wishlist
              </button>
              <button className="flex items-center gap-2 hover:text-[#891b1b]">
                <CompareArrows fontSize="small" /> Add to Compare
              </button>
            </div>
          </div>
        </div>
      </div>
    </Dialog>
  );
};

export default ProductModal;
