import express from "express";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import Product from "../models/product.js";

import { deleteItem, getById } from "./generic.js";
import fs from "fs";

const router = express.Router();

// Configure Multer for temporary local storage
const upload = multer({ dest: "uploads/" });

// Cloudinary Configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// --- 1. STATIC/SPECIFIC ROUTES FIRST ---
// These must come before /:id so Express doesn't confuse words like "add" for an ID.

// GET all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST (Add) new product
router.post("/add", upload.single("image"), async (req, res) => {
  try {
    let imageURL = "";
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "shilpokotha_products",
      });
      imageURL = result.secure_url;
      // Remove temp file from local 'uploads' folder
      if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
    }

    const newProduct = new Product({
      name: req.body.name,
      category: req.body.category,
      price: Number(req.body.price),
      stock: Number(req.body.stock),
      size: req.body.size || "", // Handled as optional
      description: req.body.description || "Handcrafted item.",
      imageURL: imageURL,
    });

    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (err) {
    console.error("Add Product Error:", err);
    res.status(400).json({ message: err.message });
  }
});

// PUT (Update/Edit) product
router.put("/update/:id", upload.single("image"), async (req, res) => {
  try {
    const updateData = {
      name: req.body.name,
      category: req.body.category,
      price: Number(req.body.price),
      stock: Number(req.body.stock),
      size: req.body.size || "", // Handled as optional
      description: req.body.description,
    };

    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "shilpokotha_products",
      });
      updateData.imageURL = result.secure_url;
      if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true } // Returns the updated document instead of the old one
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(updatedProduct);
  } catch (err) {
    console.error("Update Product Error:", err);
    res.status(400).json({ message: err.message });
  }
});

// --- 2. DYNAMIC ID ROUTES LAST ---

// Combined GET (View) and DELETE for the same ID pattern
router
  .route("/:id")
  .get((req, res) => {
    // Uses generic handler to fetch by ID
    getById(Product, req.params.id, res);
  })
  .delete((req, res) => {
    // Log to verify the request reaches the server
    console.log(`DELETE request received for ID: ${req.params.id}`);
    // Uses generic handler to delete by ID
    deleteItem(Product, req.params.id, res);
  });

export default router;
