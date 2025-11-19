import React, { useState, useEffect, useRef } from "react";
import { FiSearch, FiMoreVertical } from "react-icons/fi";
import { MdEdit, MdDelete } from "react-icons/md";
import AdminSidebar from "../../components/AdminSidebar";
import AdminHeader from "../../components/AdminHeader";

const ProductList = () => {
  const initialProducts = [
    {
      id: 1,
      title: "Smart Watch",
      category: "Electronics",
      price: 1999,
      stock: 12,
      status: "Active",
      date: "2025-01-10",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNvSQoYMBfYjjrxkAUORfM4F5EPCUUPncgWQ&s",
    },
    {
      id: 2,
      title: "Bluetooth Earbuds",
      category: "Audio",
      price: 999,
      stock: 34,
      status: "Inactive",
      date: "2025-02-12",
      image: "https://elver.in/cdn/shop/files/2_3d1c932d-efd6-4acf-917d-6964dbb34eb3.png?v=1763025248",
    },
    {
      id: 3,
      title: "Smart Watch",
      category: "Electronics",
      price: 1999,
      stock: 12,
      status: "Active",
      date: "2025-01-10",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNvSQoYMBfYjjrxkAUORfM4F5EPCUUPncgWQ&s",
    }, {
      id: 4,
      title: "Smart Watch",
      category: "Electronics",
      price: 1999,
      stock: 12,
      status: "Active",
      date: "2025-01-10",
      image: "https://imoostore.in/cdn/shop/files/imoo_Z1_Kids_Smart_Watch_-_Bamboo_Green.webp?v=1762514348&width=600",
    }, {
      id: 5,
      title: "Smart Watch",
      category: "Electronics",
      price: 1999,
      stock: 12,
      status: "Active",
      date: "2025-01-10",
      image: "https://imoostore.in/cdn/shop/files/imoo_Z1_Kids_Smart_Watch_-_Bamboo_Green.webp?v=1762514348&width=600",
    },
  ];

  const categories = ["Electronics", "Audio", "Fashion", "Mobile"];

  const [products, setProducts] = useState(initialProducts);
  const [filtered, setFiltered] = useState(initialProducts);

  // filters
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  // pagination
  const [page, setPage] = useState(1);
  const perPage = 5;

  // dropdown open/close
  const [openMenu, setOpenMenu] = useState(null);
  const dropdownRef = useRef();

  // Close action dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // filtering logic
  useEffect(() => {
    let data = [...products];

    if (search) {
      data = data.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (categoryFilter) {
      data = data.filter((p) => p.category === categoryFilter);
    }

    if (statusFilter) {
      data = data.filter((p) => p.status === statusFilter);
    }

    if (dateFilter) {
      data = data.filter((p) => p.date === dateFilter);
    }

    setFiltered(data);
    setPage(1);
  }, [search, categoryFilter, statusFilter, dateFilter, products]);

  // status change
  const toggleStatus = (id, newStatus) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: newStatus } : p))
    );
  };

  // reset filters
  const resetFilters = () => {
    setSearch("");
    setCategoryFilter("");
    setStatusFilter("");
    setDateFilter("");
  };

  // paginated data
  const first = (page - 1) * perPage;
  const last = page * perPage;
  const currentData = filtered.slice(first, last);
  const totalPages = Math.ceil(filtered.length / perPage);

  return (
    <>
      <AdminSidebar />
      <AdminHeader />

      <div className="mt-16 bg-white p-4 rounded shadow">

        {/* FILTER BAR */}
        <div className="flex items-center justify-between mb-5">

          {/* LEFT — SEARCH BAR */}
          <div className="relative w-72">

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-5 pr-3 py-2 border border-gray-300 rounded-md outline-none"
            />
            <FiSearch
              size={18}
              className="absolute right-5 top-2.5 text-gray-500"
            />
          </div>

          {/* RIGHT — FILTERS */}
          <div className="flex gap-3 items-center">

            {/* CATEGORY FILTER */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="border border-gray-300 p-2 rounded-md outline-none"
            >
              <option value="">Category</option>
              {categories.map((c, i) => (
                <option key={i} value={c}>
                  {c}
                </option>
              ))}
            </select>

            {/* STATUS FILTER */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-gray-300 p-2 rounded-md outline-none"
            >
              <option value="">Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            {/* DATE FILTER */}
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="border border-gray-300 p-2 rounded-md outline-none"
            />

            {/* RESET BUTTON */}
            <button
              onClick={resetFilters}
              className="px-4 py-2 bg-teal-700 text-white rounded-md outline-none"
            >
              Reset
            </button>
          </div>
        </div>
        {/* TABLE */}
        <div className="overflow-x-auto bg-white shadow-lg rounded-xl">
          <table className="min-w-full text-[0.9rem]">
            <thead>
              <tr className="bg-teal-700 text-white text-left">
                <th className="p-4 w-20">Image</th>
                <th className="p-4">Product Name</th>
                <th className="p-4">Category</th>
                <th className="p-4 text-center">Stock</th>
                <th className="p-4 text-center">Price</th>
                <th className="p-4 text-center">Status</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {currentData.map((p) => (
                <tr
                  key={p.id}
                  className=" border-b border-b-gray-300 hover:bg-gray-50 transition-all"
                >
                  {/* IMAGE */}
                  <td className="p-4">
                    <img
                      src={p.image}
                      alt=""
                      className="w-14 h-14 rounded-lg object-cover shadow-sm border border-gray-300"
                    />
                  </td>

                  {/* NAME */}
                  <td className="p-4 font-semibold text-gray-800">
                    {p.title}
                  </td>

                  {/* CATEGORY */}
                  <td className="p-4 text-gray-600">
                    {p.category}
                  </td>

                  {/* STOCK */}
                  <td className="p-4 text-center text-gray-700">
                    {p.stock}
                  </td>

                  {/* PRICE */}
                  <td className="p-4 text-center font-bold text-teal-700">
                    ₹{p.price}
                  </td>

                  {/* STATUS */}
                  <td className="p-4 text-center">
                    <select
                      value={p.status}
                      onChange={(e) => toggleStatus(p.id, e.target.value)}
                      className={`px-2 py-1 rounded-md text-sm font-medium outline-none
                ${p.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                        }`}>
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </td>

                  {/* ACTIONS */}
                  <td className="p-4 text-center relative" ref={dropdownRef}>
                    <button
                      onClick={() =>
                        setOpenMenu(openMenu === p.id ? null : p.id)
                      }
                      className="p-2 hover:bg-gray-200 rounded-full"
                    >
                      <FiMoreVertical size={20} />
                    </button>

                    {openMenu === p.id && (
                      <div className="absolute right-5 top-10 bg-white border border-gray-300 shadow-lg rounded-md w-35 z-20 p-2">
                        <button className="flex items-center p-2 w-full hover:bg-gray-100">
                          <MdEdit className="mr-2 text-blue-600" /> Edit
                        </button>
                        <button className="flex items-center p-2 w-full hover:bg-gray-100">
                          <MdDelete className="mr-2 text-red-600" /> Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="flex justify-between items-center mt-5">
          <p className="text-gray-600">
            Showing {first + 1} to {Math.min(last, filtered.length)} of{" "}
            {filtered.length} entries
          </p>

          <div className="flex space-x-2">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="px-3 py-1 border rounded-md hover:bg-gray-200"
            >
              Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`px-3 py-1 rounded-md ${page === i + 1
                    ? "bg-teal-600 text-white"
                    : "border hover:bg-gray-200"
                  }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
              className="px-3 py-1 border rounded-md hover:bg-gray-200"
            >
              Next
            </button>
          </div>
        </div>

      </div>
    </>
  );
};

export default ProductList;
