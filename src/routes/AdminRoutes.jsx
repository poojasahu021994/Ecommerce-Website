import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "../Admin/layout/AdminLayout/index.jsx";
import Dashboard from "../Admin/Pages/Dashboard/index.jsx";
import Login from "../Admin/Pages/Login/index.jsx";
import ForgotPassword from "../Admin/components/ForgotPassword/index.jsx";
import AddProducts from "../Admin/Pages/AddProducts/index.jsx";
import Settings from "../Admin/Pages/Settings/index.jsx";
import UserManagement from "../Admin/Pages/UserManagement/index.jsx";
import CouponsPage from "../Admin/Pages/CouponsPage/index.jsx";
import ChangePassword from "../Admin/components/ChangePassword/index.jsx";
import WebsiteSettings from "../Admin/components/WebsiteSettings/index.jsx";
import ProductList from "../Admin/Pages/ProductList/index.jsx";
import FileManagement from "../Admin/Pages/FileManagement/index.jsx";
import OrderList from "../Admin/Pages/OrderList/index.jsx";
import OrderDetails from "../Admin/components/OrderDetalis/index.jsx";

const AdminRoutes = () => {
  const isLoggedIn = localStorage.getItem("adminToken");

  return (
    <BrowserRouter>
      <Routes>

        {/* Default redirect */}
        <Route path="/" element={<Navigate to="/admin/login" />} />

        {/* Public Route */}
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/forgot-password" element={<ForgotPassword />} />

        {/* Protected Routes */}
        <Route
          path="/admin"
          element={isLoggedIn ? <AdminLayout /> : <Navigate to="/admin/login" />}
        >

          {/* Default page: dashboard */}
          <Route index element={<Dashboard />} />

          {/* No need to write "/admin" again here */}
          <Route path="addproduct" element={<AddProducts />} />
          <Route path="settings" element={<Settings />} />
          <Route path="usermanagement" element={<UserManagement />} />
          <Route path="coupon" element={<CouponsPage />} />
          <Route path="settings/password" element={<ChangePassword />} />
          <Route path="settings/website" element={<WebsiteSettings />} />
          <Route path="productlist" element={<ProductList />} />
          <Route path="filemanager" element={<FileManagement />} />
          <Route path="orders" element={<OrderList/>} />
          <Route path="ordersdetails/:id" element={<OrderDetails />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
};

export default AdminRoutes;
