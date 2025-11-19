import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaBox,
  FaList,
  FaFolder,
  FaTags,
  FaCog,
} from "react-icons/fa";
import { IoIosArrowDown, IoIosArrowForward } from "react-icons/io";

const AdminSidebar = () => {
  const [settingsOpen, setSettingsOpen] = useState(false);

  const menuItems = [
    { title: "Dashboard", path: "/admin", icon: <FaHome /> },
     { title: "Orders", path: "/admin/orders", icon: <FaList /> },
    { title: "Add Product", path: "/admin/addproduct", icon: <FaBox /> },
    { title: "Product List", path: "/admin/productlist", icon: <FaList /> },
    { title: "File Management", path: "/admin/filemanager", icon: <FaFolder /> },
    { title: "User Management", path: "/admin/usermanagement", icon: <FaUsers /> },
    { title: "Coupon Code", path: "/admin/coupon", icon: <FaTags /> },
  ];

  return (
    <div className="w-52 bg-gray-800 h-screen shadow fixed left-0 top-0 py-4 px-3">

      <h1 className="text-[1.3rem] font-bold text-center text-white mb-6">Admin Panel</h1>

      <ul className="space-y-2">

        {/* Normal Menu Items */}
        {menuItems.map((item, index) => (
          <li key={index}>
            <NavLink
              to={item.path}
              end={item.path === "/admin"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2 rounded-md text-[15px] font-medium
                  ${
                    isActive
                      ? "bg-teal-700 text-white shadow"
                      : "text-white hover:bg-teal-700"
                  }`
              }
            >
              <span className="text-[1rem]">{item.icon}</span>
              <span className="text-[0.9rem]">{item.title}</span>
            </NavLink>
          </li>
        ))}

        {/* SETTINGS MENU */}
        <li>
          <button
            onClick={() => setSettingsOpen(!settingsOpen)}
            className="flex items-center justify-between w-full px-4 py-2 rounded-md text-[15px] text-white hover:bg-teal-700"
          >
            <span className="flex items-center gap-3">
              <FaCog className="text-lg" /> Settings
            </span>

            {settingsOpen ? (
              <IoIosArrowDown size={18} />
            ) : (
              <IoIosArrowForward size={18} />
            )}
          </button>

          {/* Submenu */}
          {settingsOpen && (
            <ul className="pl-10 mt-2 space-y-2">

              <li>
                <NavLink
                  to="/admin/settings/password"
                  className={({ isActive }) =>
                    `block px-2 py-1 rounded text-sm
                      ${
                        isActive
                          ? "bg-teal-700 text-white"
                          : "text-gray-300 hover:text-white hover:bg-teal-700"
                      }`
                  }
                >
                  Change Password
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/admin/settings/website"
                  className={({ isActive }) =>
                    `block px-2 py-1 rounded text-sm
                      ${
                        isActive
                          ? "bg-teal-700 text-white"
                          : "text-gray-300 hover:text-white hover:bg-teal-700"
                      }`
                  }
                >
                  Website Settings
                </NavLink>
              </li>

            </ul>
          )}
        </li>

      </ul>

    </div>
  );
};

export default AdminSidebar;
