import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import CommonTable from "../Ui/CommonTable";
import {
  PlusCircle,
  Package,
  X,
  Search,
  Check,
  UploadCloud,
  Ruler, // Added icon for Size
} from "lucide-react";

const ProductManagement = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // States for Searchable Category
  const [categorySearch, setCategorySearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    size: "", // New Optional Field
    description: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  // --- 1. FETCH FUNCTIONS ---
  const fetchProducts = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/products");
      const data = Array.isArray(response.data)
        ? response.data
        : response.data.products || [];
      setProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          axios.get("http://localhost:5000/api/products"),
          axios.get("http://localhost:5000/api/categories"),
        ]);
        setProducts(
          Array.isArray(prodRes.data)
            ? prodRes.data
            : prodRes.data.products || []
        );
        setCategories(
          Array.isArray(catRes.data)
            ? catRes.data
            : catRes.data.categories || []
        );
      } catch (err) {
        console.error("Fetch Error:", err);
      }
    };
    fetchInitialData();

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // --- 2. TABLE ACTIONS ---
  const handleView = (product) => {
    alert(
      `Product: ${product.name}\nSize: ${product.size || "N/A"}\nStock: ${
        product.stock
      }`
    );
  };

  const handleEdit = (product) => {
    setEditingId(product._id);
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      stock: product.stock,
      size: product.size || "", // Load existing size or empty
      description: product.description || "",
    });
    setCategorySearch(product.category);
    setImagePreview(product.image);
    setIsModalOpen(true);
  };

  const handleDelete = async (product) => {
    if (window.confirm(`Delete ${product.name}?`)) {
      try {
        await axios.delete(`http://localhost:5000/api/products/${product._id}`);
        fetchProducts();
      } catch (err) {
        alert("Delete failed. Ensure backend route exists.");
      }
    }
  };

  // --- 3. FORM LOGIC ---
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setImageFile(null);
    setImagePreview(null);
    setCategorySearch("");
    setFormData({
      name: "",
      category: "",
      price: "",
      stock: "",
      size: "",
      description: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();

    // Append all fields, including the optional 'size'
    Object.keys(formData).forEach((key) => {
      if (formData[key]) data.append(key, formData[key]);
    });

    if (imageFile) data.append("image", imageFile);

    try {
      const url = editingId
        ? `http://localhost:5000/api/products/update/${editingId}`
        : "http://localhost:5000/api/products/add";

      const method = editingId ? "put" : "post";

      await axios[method](url, data, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });

      alert("Success!");
      setIsModalOpen(false);
      resetForm();
      fetchProducts();
    } catch (err) {
      alert("Error saving product. Check backend connection.");
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-black text-gray-800 flex items-center gap-2">
          <Package className="text-[#800020]" /> Product Inventory
        </h2>
        <button
          onClick={() => {
            resetForm();
            setIsModalOpen(true);
          }}
          className="bg-[#800020] text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-lg"
        >
          <PlusCircle size={18} /> Add Product
        </button>
      </div>

      <CommonTable
        columns={[
          { header: "Product", key: "name" },
          { header: "Category", key: "category" },
          {
            header: "Size",
            key: "size",
            render: (row) =>
              row.size || <span className="text-gray-300">—</span>,
          },
          { header: "Price", key: "price" },
          { header: "Stock", key: "stock" },
        ]}
        data={products}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onView={handleView}
      />

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-xl p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-black text-gray-800">
                {editingId ? "Edit Product" : "New Product Details"}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <X />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Image Upload */}
              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase">
                  Product Image
                </label>
                {!imagePreview ? (
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-2xl cursor-pointer">
                    <UploadCloud className="w-8 h-8 text-gray-400" />
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={handleImageChange}
                    />
                  </label>
                ) : (
                  <div className="relative w-full h-32">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-full object-cover rounded-2xl"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setImageFile(null);
                        setImagePreview(null);
                      }}
                      className="absolute -top-2 -right-2 bg-red-500 text-white p-1 rounded-full"
                    >
                      <X size={16} />
                    </button>
                  </div>
                )}
              </div>

              {/* Category Search */}
              <div className="relative" ref={dropdownRef}>
                <label className="text-[10px] font-black text-gray-400 uppercase">
                  Category
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    className="w-full p-3 pl-10 border-2 rounded-xl outline-none"
                    placeholder="Search category..."
                    value={categorySearch}
                    onChange={(e) => {
                      setCategorySearch(e.target.value);
                      setFormData({ ...formData, category: e.target.value });
                      setShowDropdown(true);
                    }}
                    onFocus={() => setShowDropdown(true)}
                  />
                  <Search
                    className="absolute left-3 top-3.5 text-gray-400"
                    size={18}
                  />
                </div>
                {showDropdown && (
                  <div className="absolute w-full mt-2 bg-white border rounded-xl shadow-2xl z-[110] max-h-40 overflow-y-auto">
                    {categories
                      .filter((c) =>
                        c.name
                          .toLowerCase()
                          .includes(categorySearch.toLowerCase())
                      )
                      .map((cat) => (
                        <div
                          key={cat._id}
                          className="p-3 hover:bg-gray-50 cursor-pointer flex justify-between"
                          onClick={() => {
                            setFormData({ ...formData, category: cat.name });
                            setCategorySearch(cat.name);
                            setShowDropdown(false);
                          }}
                        >
                          <span>{cat.name}</span>
                          {formData.category === cat.name && (
                            <Check size={16} className="text-[#800020]" />
                          )}
                        </div>
                      ))}
                  </div>
                )}
              </div>

              {/* Product Name */}
              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase">
                  Product Name
                </label>
                <input
                  required
                  className="w-full p-3 border-2 rounded-xl"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>

              {/* Optional Size Input */}
              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase flex items-center gap-1">
                  Size{" "}
                  <span className="text-gray-300 font-normal">(Optional)</span>
                </label>
                <div className="relative">
                  <input
                    placeholder="e.g. XL, 12-inch, 30x40"
                    className="w-full p-3 pl-10 border-2 rounded-xl outline-none focus:border-[#800020]"
                    value={formData.size}
                    onChange={(e) =>
                      setFormData({ ...formData, size: e.target.value })
                    }
                  />
                  <Ruler
                    className="absolute left-3 top-3.5 text-gray-400"
                    size={18}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-gray-400 uppercase">
                    Price
                  </label>
                  <input
                    type="number"
                    required
                    className="w-full p-3 border-2 rounded-xl"
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({ ...formData, price: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-gray-400 uppercase">
                    Stock
                  </label>
                  <input
                    type="number"
                    required
                    className="w-full p-3 border-2 rounded-xl"
                    value={formData.stock}
                    onChange={(e) =>
                      setFormData({ ...formData, stock: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 p-3 text-gray-400 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-[2] p-3 bg-[#800020] text-white rounded-xl font-black shadow-lg"
                >
                  {editingId ? "Update Product" : "Create Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManagement;
