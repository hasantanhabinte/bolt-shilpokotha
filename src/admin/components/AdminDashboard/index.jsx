import React, { useState } from "react";
import {
  Users,
  Package,
  Layers,
  ShoppingCart,
  BarChart3,
  Image as ImageIcon,
  Ticket,
  BellRing,
  ChevronRight,
  LayoutDashboard,
} from "lucide-react";

// --- IMPORT YOUR COMPONENTS ---
import UserManagement from "../UserManagement";
import ProductManagement from "../ProductManagement";
import CategoryManagement from "../CategoryManagement";
import OrderManagement from "../OderMamagement"; // Note: Matching your folder typo 'OderMamagement'
import SliderManagement from "../SliderManagement";

const AdminDashboard = () => {
  const [userRole] = useState("super_admin");

  // State to track which page is active
  const [currentView, setCurrentView] = useState("Dashboard");

  // Navigation Items linked to specific views
  const menuItems = [
    {
      name: "Dashboard",
      icon: <LayoutDashboard size={20} />,
      roles: ["super_admin", "support", "marketing"],
    },
    {
      name: "User Management",
      icon: <Users size={20} />,
      roles: ["super_admin"],
    },
    {
      name: "Product Management",
      icon: <Package size={20} />,
      roles: ["super_admin", "marketing"],
    },
    {
      name: "Category Management",
      icon: <Layers size={20} />,
      roles: ["super_admin"],
    },
    {
      name: "Slider Management",
      icon: <ImageIcon size={20} />,
      roles: ["super_admin", "marketing"],
    },
    {
      name: "Order Management",
      icon: <ShoppingCart size={20} />,
      roles: ["super_admin", "support"],
    },
    {
      name: "Analytics",
      icon: <BarChart3 size={20} />,
      roles: ["super_admin"],
    },
    {
      name: "Coupons & Promos",
      icon: <Ticket size={20} />,
      roles: ["super_admin", "marketing"],
    },
    {
      name: "Support Tickets",
      icon: <BellRing size={20} />,
      roles: ["super_admin", "support"],
    },
  ];

  // Logic to render the correct component based on state
  const renderContent = () => {
    switch (currentView) {
      case "User Management":
        return <UserManagement />;
      case "Product Management":
        return <ProductManagement />;
      case "Category Management":
        return <CategoryManagement />;
      case "Order Management":
        return <OrderManagement />;
      case "Slider Management":
        return <SliderManagement />;
      case "Dashboard":
        return <DashboardHome />; // Defined below
      default:
        return (
          <div className="flex items-center justify-center h-full text-gray-400 italic">
            {currentView} Component coming soon...
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      {/* Sidebar Section */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col shrink-0">
        <div className="p-6 border-b border-gray-100">
          <h1 className="text-xl font-bold text-[#800020] uppercase tracking-tight"></h1>
          <p className="text-xs text-gray-400 tracking-widest">
            <img src="/logo.png" alt="logo" />
          </p>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-3">
            {menuItems.map(
              (item, index) =>
                item.roles.includes(userRole) && (
                  <li key={index}>
                    <button
                      onClick={() => setCurrentView(item.name)}
                      className={`w-full flex items-center justify-between p-3 rounded-lg transition-all group ${
                        currentView === item.name
                          ? "bg-[#800020] text-white shadow-md"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {item.icon}
                        <span className="text-sm font-medium">{item.name}</span>
                      </div>
                      <ChevronRight
                        size={14}
                        className={`${
                          currentView === item.name
                            ? "opacity-100"
                            : "opacity-0 group-hover:opacity-100"
                        }`}
                      />
                    </button>
                  </li>
                )
            )}
          </ul>
        </nav>

        {/* Admin Profile Section */}
        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center gap-3 p-2 bg-gray-50 rounded-xl">
            <div className="h-10 w-10 bg-[#800020] text-white rounded-full flex items-center justify-center font-bold">
              SA
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-gray-700 truncate">
                TanhaB Binta Hasan
              </p>
              <p className="text-[10px] text-gray-400 uppercase tracking-tighter">
                {userRole.replace("_", " ")}
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">{renderContent()}</main>
    </div>
  );
};

// --- INTERNAL DASHBOARD HOME COMPONENT ---
const DashboardHome = () => {
  const stats = [
    {
      label: "Total Sales",
      value: "৳45,280",
      trend: "+12%",
      color: "text-green-600",
    },
    {
      label: "Active Orders",
      value: "124",
      trend: "12 Pending",
      color: "text-blue-600",
    },
    {
      label: "Low Stock",
      value: "8 SKUs",
      trend: "Urgent",
      color: "text-red-600",
    },
    { label: "Vendors", value: "42", trend: "3 New", color: "text-purple-600" },
  ];

  return (
    <div className="p-8">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 tracking-tight">
            Dashboard Overview
          </h2>
          <p className="text-gray-500 text-sm">
            Welcome to Shilpo Kotha Administration.
          </p>
        </div>
        <button className="bg-[#800020] text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm hover:bg-[#600018] transition-all">
          Generate Monthly Report
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
          >
            <p className="text-sm text-gray-400 font-medium mb-1">
              {stat.label}
            </p>
            <div className="flex items-end justify-between">
              <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
              <span
                className={`text-xs font-bold px-2 py-1 bg-opacity-10 rounded-full ${stat.color} bg-current`}
              >
                {stat.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 min-h-[300px]">
          <h4 className="font-bold text-gray-700 mb-4">Recent Transactions</h4>
          <div className="flex items-center justify-center h-full text-gray-300 border-2 border-dashed border-gray-50 rounded-xl italic">
            Real-time feed will appear here after DB connection
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h4 className="font-bold text-gray-700 mb-4">Live Traffic Map</h4>
          <div className="flex items-center justify-center h-48 bg-gray-50 rounded-xl text-gray-400 italic text-center p-4">
            Heatmap data: <br />
            Dhaka (65%) | Chittagong (20%)
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
