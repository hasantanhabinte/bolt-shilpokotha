import React from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
  Navigate,
} from "react-router-dom";

// Styles
import "./App.css";

// Client Components & Pages
import Header from "./client/components/Header";
import Home from "./client/Pages/Home";
import ProductListing from "./client/components/ProductListing";
import Footer from "./client/components/Footer";
import IconSection from "./client/components/IconSection";
import ProductDetails from "./client/Pages/ProductDetails";
import Login from "./client/Pages/Singin";
import CartPage from "./client/Pages/CartPage";
import WishPage from "./client/Pages/WishPage";
import CheckOut from "./client/Pages/CheckOut";
import MyAccount from "./client/Pages/MyAccount";
import MyOrders from "./client/Pages/MyOder";

// Admin Components & Pages
import AdminDashboard from "./admin/components/AdminDashboard";
import AdminLogin from "./admin/components/AdminLogin";

// --- 1. ADMIN ROUTE (PROTECTED ROUTE) ---
// This acts as the security gate for admin pages
const AdminRoute = ({ children }) => {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  // Check if user is logged in AND is an admin
  if (!userInfo || userInfo.role !== "admin") {
    return <Navigate to="/adminlogin" replace />;
  }

  return children;
};

// --- 2. CONTENT WRAPPER ---
// Handles conditional layout (hiding Header/Footer for admin)
const ContentWrapper = ({ children }) => {
  const location = useLocation();
  const path = location.pathname.toLowerCase();

  // If the URL contains "admin", we apply admin styles and hide client components
  const isAdminPage = path.includes("admin");

  return (
    <>
      {!isAdminPage && <Header />}

      <main className={isAdminPage ? "admin-layout" : "min-h-screen"}>
        {children}
      </main>

      {!isAdminPage && (
        <>
          <IconSection />
          <Footer />
        </>
      )}
    </>
  );
};

// --- 3. MAIN APP ---
function App() {
  return (
    <BrowserRouter>
      <ContentWrapper>
        <Routes>
          {/* Public Client Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/productlisting" element={<ProductListing />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/products/:category" element={<ProductListing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/wishlist" element={<WishPage />} />
          <Route path="/checkout" element={<CheckOut />} />
          <Route path="/myaccount" element={<MyAccount />} />
          <Route path="/myoder" element={<MyOrders />} />

          {/* Admin Login (Publicly accessible) */}
          <Route path="/adminlogin" element={<AdminLogin />} />

          <Route
            path="/admindashboard/*"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ContentWrapper>
    </BrowserRouter>
  );
}

export default App;
