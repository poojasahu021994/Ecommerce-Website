import { FaUserCircle } from "react-icons/fa";
import { useLocation } from "react-router-dom";

const AdminHeader = () => {
  const location = useLocation();

  // Route → Title mapping (MATCHING YOUR SIDEBAR)
  const pageTitles = {
    "/admin": "Dashboard",
    "/admin/addproduct": "Add Product",
    "/admin/productlist": "Product List",
    "/admin/filemanager": "File Management",
    "/admin/usermanagement": "User Management",
    "/admin/coupon": "Coupon Code",
    "/admin/settings/password": "Settings",
    "/admin/settings/website": "Settings"
  };

  const currentTitle = pageTitles[location.pathname] || "Dashboard";

  return (
    <div className="h-16 bg-white shadow flex justify-between items-center px-6 fixed top-0 right-0 left-52 z-10">
      
      <h2 className="text-xl font-semibold text-teal-700">{currentTitle}</h2>

      <div className="flex items-center gap-3">
        <FaUserCircle size={30} className="text-gray-700" />
        <span className="font-semibold">Admin</span>
      </div>

    </div>
  );
};

export default AdminHeader;
