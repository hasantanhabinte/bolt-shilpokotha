import React, { useState } from "react";
import CommonTable from "../Ui/CommonTable";
import {
  Upload,
  Link as LinkIcon,
  Eye,
  LayoutGrid,
  ArrowLeft,
  Image as ImageIcon,
} from "lucide-react";

const SliderManagement = () => {
  // view: 'selection' or 'manage'
  const [view, setView] = useState("selection");
  const [activeZone, setActiveZone] = useState(null);

  // Define your 4 Zones
  const zones = [
    {
      id: "home-main",
      title: "Home Main Slider",
      path: "src/client/components/HomeSlider",
      desc: "Top hero slider on homepage",
    },
    {
      id: "home-cat",
      title: "Home Category Slider",
      path: "src/client/components/Header/HomeCatSlider",
      desc: "Category icons/banners slider",
    },
    {
      id: "hero-banner",
      title: "Hero Banner",
      path: "src/client/components/HeroBanner",
      desc: "Static/Carousel promotional banners",
    },
    {
      id: "product-slider",
      title: "Product Slider",
      path: "src/client/components/ProductsSlider",
      desc: "Featured product carousel",
    },
  ];

  // Mock data - In a real app, you'd fetch this from your DB based on activeZone
  const [sliders, setSliders] = useState([
    {
      id: 1,
      zone: "home-main",
      title: "Winter Collection",
      img: "https://via.placeholder.com/600x200",
      link: "/shop/winter",
      status: "Active",
    },
  ]);

  const handleZoneClick = (zone) => {
    setActiveZone(zone);
    setView("manage");
  };

  const columns = [
    {
      header: "Preview",
      key: "img",
      render: (row) => (
        <div className="w-32 h-16 overflow-hidden rounded-md border border-gray-200">
          <img src={row.img} alt="" className="w-full h-full object-cover" />
        </div>
      ),
    },
    { header: "Banner Title", key: "title" },
    {
      header: "Link",
      key: "link",
      render: (row) => (
        <span className="text-blue-500 text-xs">{row.link}</span>
      ),
    },
    {
      header: "Status",
      key: "status",
      render: (row) => (
        <span
          className={`px-2 py-1 rounded-full text-[10px] font-bold ${
            row.status === "Active"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {row.status}
        </span>
      ),
    },
  ];

  // --- VIEW 1: SELECTION GRID ---
  if (view === "selection") {
    return (
      <div className="p-8">
        <h2 className="text-2xl font-black text-gray-800 mb-2">
          Slider Management
        </h2>
        <p className="text-gray-500 mb-8">
          Select which component's images you want to manage.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {zones.map((zone) => (
            <button
              key={zone.id}
              onClick={() => handleZoneClick(zone)}
              className="flex flex-col items-center p-8 bg-white border-2 border-dashed border-gray-200 rounded-3xl hover:border-[#800020] hover:bg-red-50/30 transition-all group"
            >
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-[#800020] group-hover:text-white transition-colors">
                <ImageIcon size={32} />
              </div>
              <h3 className="font-bold text-gray-800">{zone.title}</h3>
              <p className="text-xs text-gray-400 mt-2 text-center">
                {zone.desc}
              </p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // --- VIEW 2: MANAGEMENT TABLE ---
  return (
    <div className="p-8">
      <button
        onClick={() => setView("selection")}
        className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-[#800020] mb-4 transition-colors"
      >
        <ArrowLeft size={16} /> Back to Selection
      </button>

      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-2xl font-black text-gray-800">
            {activeZone.title}
          </h2>
          <code className="text-[10px] text-gray-400 bg-gray-100 px-2 py-1 rounded">
            {activeZone.path}
          </code>
        </div>
        <button className="bg-[#800020] text-white px-6 py-2 rounded-xl font-bold flex gap-2 items-center shadow-lg hover:bg-red-900 transition-all">
          <Upload size={18} /> Upload Image
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <CommonTable
          columns={columns}
          data={sliders.filter((s) => s.zone === activeZone.id)}
          onEdit={(r) => console.log("Edit", r)}
          onDelete={(r) => console.log("Delete", r)}
        />
      </div>
    </div>
  );
};

export default SliderManagement;
