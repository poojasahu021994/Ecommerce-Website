import React from "react";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div className="h-full flex">
      
      {/* Sidebar */}
      <div className="w-52 bg-gray-800 text-white p-4">
        <h2 className="text-xl font-bold">Admin Panel</h2>
      </div>

      {/* Page Content */}
      <div className="flex-1 p-4 bg-gray-100">
        <Outlet />
      </div>

    </div>
  );
};

export default AdminLayout;
