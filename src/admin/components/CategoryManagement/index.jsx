import React, { useState, useEffect } from "react";
import axios from "axios";
import CommonTable from "../Ui/CommonTable";
import { PlusCircle, X, LayoutGrid, Eye } from "lucide-react";

const CategoryManagement = () => {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    parent: "None",
    icon: "📦",
    description: "",
  });

  const fetchCategories = async () => {
    try {
      setIsLoading(true);
      const res = await axios.get("http://localhost:5000/api/categories");
      const finalData = Array.isArray(res.data)
        ? res.data
        : res.data.categories || [];
      setCategories(finalData);
    } catch (err) {
      console.error("Fetch Error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleOpenAdd = () => {
    setIsEditing(false);
    setSelectedCategory(null);
    setFormData({ name: "", parent: "None", icon: "📦", description: "" });
    setIsModalOpen(true);
  };

  const handleEdit = (category) => {
    setIsEditing(true);
    setSelectedCategory(category);
    setFormData({
      name: category.name,
      parent: category.parent || "None",
      icon: category.icon || "📦",
      description: category.description || "",
    });
    setIsModalOpen(true);
  };

  const handleView = (category) => {
    setSelectedCategory(category);
    setIsViewModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing && selectedCategory?._id) {
        // UPDATED URL: /api/categories/:id
        await axios.put(
          `http://localhost:5000/api/categories/${selectedCategory._id}`,
          formData
        );
        alert("✅ Category updated!");
      } else {
        await axios.post("http://localhost:5000/api/categories/add", formData);
        alert("✅ Category saved!");
      }
      setIsModalOpen(false);
      fetchCategories();
    } catch (err) {
      console.error("Submit Error:", err.response?.data);
      alert("❌ Error: " + (err.response?.data?.message || "Server Error"));
    }
  };

  const handleDelete = async (row) => {
    const id = row._id || row.id;
    if (window.confirm(`Delete ${row.name}?`)) {
      try {
        await axios.delete(`http://localhost:5000/api/categories/${id}`);
        fetchCategories();
      } catch (err) {
        alert("Could not delete item.");
      }
    }
  };

  const columns = [
    {
      header: "Category Name",
      key: "name",
      render: (row) => (
        <div className="flex items-center gap-3">
          <span className="text-2xl">{row.icon || "📦"}</span>
          <span className="font-bold text-gray-800">{row.name}</span>
        </div>
      ),
    },
    {
      header: "Type",
      key: "parent",
      render: (row) => (
        <span
          className={`px-3 py-1 rounded-full text-[10px] font-bold ${
            row.parent === "None"
              ? "bg-indigo-50 text-indigo-700"
              : "bg-amber-50 text-amber-700"
          }`}
        >
          {row.parent === "None" ? "Main" : `Sub of ${row.parent}`}
        </span>
      ),
    },
    {
      header: "Actions",
      key: "actions",
      render: (row) => (
        <button
          onClick={() => handleView(row)}
          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
        >
          <Eye size={18} />
        </button>
      ),
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-black text-gray-800 flex items-center gap-2">
          <LayoutGrid className="text-[#800020]" /> Categories
        </h2>
        <button
          onClick={handleOpenAdd}
          className="bg-[#800020] text-white px-6 py-2.5 rounded-xl font-bold flex gap-2 hover:bg-red-900 transition-colors"
        >
          <PlusCircle size={18} /> Add New
        </button>
      </div>

      <CommonTable
        columns={columns}
        data={categories}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-black">
                {isEditing ? "Edit Category" : "New Category"}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-[#800020] outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">
                  Parent Category
                </label>
                <select
                  value={formData.parent}
                  onChange={(e) =>
                    setFormData({ ...formData, parent: e.target.value })
                  }
                  className="w-full p-3 border rounded-xl"
                >
                  <option value="None">None (Main)</option>
                  {categories
                    .filter(
                      (c) =>
                        c.parent === "None" && c._id !== selectedCategory?._id
                    )
                    .map((cat) => (
                      <option key={cat._id} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase mb-1">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full p-3 border rounded-xl"
                  rows="3"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 p-3 border rounded-xl font-bold hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 p-3 bg-[#800020] text-white rounded-xl font-bold hover:bg-red-900 transition-colors"
                >
                  {isEditing ? "Update Category" : "Save Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryManagement;
