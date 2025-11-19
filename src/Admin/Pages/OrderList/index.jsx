import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { MdDelete, MdVisibility } from "react-icons/md";
import AdminSidebar from '../../components/AdminSidebar'
import AdminHeader from '../../components/AdminHeader'
import { useNavigate } from "react-router-dom";


const OrderList = ({ o }) => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([
    {
      id: "ORD-1001",
      date: "2025-01-10",
      customer: "Pooja Sharma",
      payment: "Online",
      total: 1299,
      delivery: "Pending",
      items: 3,
    },
    {
      id: "ORD-1002",
      date: "2025-01-11",
      customer: "John Doe",
      payment: "COD",
      total: 899,
      delivery: "Delivered",
      items: 1,
    },
    {
      id: "ORD-1003",
      date: "2025-01-12",
      customer: "Amit Verma",
      payment: "Online",
      total: 1999,
      delivery: "Shipped",
      items: 4,
    },
  ]);

  // Filters
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [paymentFilter, setPaymentFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  // Pagination
  const [page, setPage] = useState(1);
  const perPage = 5;

  // Reset Filters
  const resetFilters = () => {
    setSearch("");
    setStatusFilter("");
    setPaymentFilter("");
    setDateFilter("");
  };

  // Filtered orders
  const filtered = orders.filter((order) => {
    return (
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.toLowerCase().includes(search.toLowerCase())
    );
  })
    .filter((o) => (statusFilter ? o.delivery === statusFilter : true))
    .filter((o) => (paymentFilter ? o.payment === paymentFilter : true))
    .filter((o) => (dateFilter ? o.date === dateFilter : true));

  // Paginated Data
  const first = (page - 1) * perPage;
  const last = page * perPage;
  const currentData = filtered.slice(first, last);
  const totalPages = Math.ceil(filtered.length / perPage);

  // Status Badge Colors
  const badgeColors = {
    Pending: "bg-yellow-100 text-yellow-700",
    Shipped: "bg-blue-100 text-blue-700",
    Delivered: "bg-green-100 text-green-700",
    Cancelled: "bg-red-100 text-red-700",
  };

  return (
    <>
      <AdminSidebar />
      <AdminHeader />
      <div className="mt-16 bg-white p-4 shadow rounded">

        {/* FILTER BAR */}
        <div className=" flex flex-wrap items-center justify-between gap-3 mb-5">

          {/* SEARCH */}
          <div className="relative w-72">
            <FiSearch size={18} className="absolute right-2 top-2.5 text-gray-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by Order ID or Customer..."
              className="w-full pl-2 pr-3 py-2 border border-gray-300 outline-none rounded-md "
            />
          </div>

          <div className="flex items-center gap-3 flex-wrap">

            {/* STATUS FILTER */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border p-2 border-gray-300 rounded-md outline-none"
            >
              <option value="">Delivery Status</option>
              <option value="Pending">Pending</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>

            {/* PAYMENT FILTER */}
            <select
              value={paymentFilter}
              onChange={(e) => setPaymentFilter(e.target.value)}
              className="border p-2 border-gray-300 rounded-md outline-none"
            >
              <option value="">Payment</option>
              <option value="Online">Online</option>
              <option value="COD">Cash on Delivery</option>
            </select>

            {/* DATE FILTER */}
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="border p-2 border-gray-300 rounded-md outline-none"
            />

            {/* RESET */}
            <button
              onClick={resetFilters}
              className="px-4 py-2 bg-gray-600 text-white rounded-md"
            >
              Reset
            </button>
          </div>
        </div>

        {/* TABLE */}
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-[0.9rem]">
              <thead>
                <tr className="bg-teal-700 text-white text-left">
                  <th className="p-4 font-semibold whitespace-nowrap">Order ID</th>
                  <th className="p-4 font-semibold whitespace-nowrap">Date</th>
                  <th className="p-4 font-semibold whitespace-nowrap">Customer</th>
                  <th className="p-4 font-semibold whitespace-nowrap">Payment</th>
                  <th className="p-4 font-semibold whitespace-nowrap">Items</th>
                  <th className="p-4 font-semibold whitespace-nowrap">Total</th>
                  <th className="p-4 font-semibold whitespace-nowrap">Delivery</th>
                  <th className="p-4 font-semibold whitespace-nowrap text-center">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {currentData.map((o) => (
                  <tr
                    key={o.id}
                    className="border-b hover:bg-gray-50 transition-all"
                  >
                    <td className="p-4 align-middle font-medium text-gray-800">
                      {o.id}
                    </td>

                    <td className="p-4 align-middle text-gray-700">{o.date}</td>

                    <td className="p-4 align-middle text-gray-700">{o.customer}</td>

                    <td className="p-4 align-middle text-gray-700">{o.payment}</td>

                    <td className="p-4 align-middle text-gray-700">{o.items}</td>

                    <td className="p-4 align-middle font-semibold text-teal-700">
                      ₹{o.total}
                    </td>

                    <td className="p-4 align-middle">
                      <span
                        className={`px-3 py-1 text-xs rounded-full font-medium ${badgeColors[o.delivery]}`}
                      >
                        {o.delivery}
                      </span>
                    </td>

                    <td className="p-4 align-middle">
                      <div className="flex justify-center gap-4">
                         <button
          onClick={() => navigate(`/admin/ordersdetails/${o.id}`)}
          className="text-blue-600 hover:text-blue-800 transition"
        >
          <MdVisibility size={20} />
        </button>

                        <button className="text-red-600 hover:text-red-800 transition">
                          <MdDelete size={20} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filtered.length === 0 && (
                  <tr>
                    <td colSpan="8" className="text-center p-6 text-gray-500">
                      No orders found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
        {/* PAGINATION */}
        <div className="flex justify-between items-center mt-5">
          <p className="text-gray-700">
            Showing {first + 1} to {Math.min(last, filtered.length)} of{" "}
            {filtered.length} entries
          </p>

          <div className="flex gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="px-3 py-1 border border-gray-300 outline-none rounded"
            >
              Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`px-3 py-1 rounded ${page === i + 1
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
              className="px-3 py-1 border border-gray-300 rounded outline-none"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default OrderList;
