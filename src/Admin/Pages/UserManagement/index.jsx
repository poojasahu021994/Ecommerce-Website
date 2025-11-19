import React, { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import AdminSidebar from "../../components/AdminSidebar";
import AdminHeader from "../../components/AdminHeader";

const UserManagement = () => {
  const [users, setUsers] = useState([
    { id: 1, username: "John", email: "john@gmail.com", contact: "9876543210" },
    { id: 2, username: "Pooja", email: "pooja@gmail.com", contact: "9988776655" },
  ]);

  const [search, setSearch] = useState("");

  const [editForm, setEditForm] = useState({
    username: "",
    email: "",
    contact: "",
  });

  const [editId, setEditId] = useState(null);

  // pagination
  const [page, setPage] = useState(1);
  const perPage = 5;

  // FILTER LOGIC (array of object me hi)
  const filtered = users.filter((u) =>
    Object.values(u)
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // PAGINATION LOGIC
  const first = (page - 1) * perPage;
  const last = page * perPage;
  const currentData = filtered.slice(first, last);
  const totalPages = Math.ceil(filtered.length / perPage);

  const handleChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const editUser = (user) => {
    setEditId(user.id);
    setEditForm({
      username: user.username,
      email: user.email,
      contact: user.contact,
    });
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    const updatedUsers = users.map((u) =>
      u.id === editId ? { ...u, ...editForm } : u
    );

    setUsers(updatedUsers);
    setEditId(null);
    setEditForm({ username: "", email: "", contact: "" });
  };

  const deleteUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <>
      <AdminSidebar />
      <AdminHeader />

      <div className="mt-16 bg-white p-4 rounded shadow">

        {/* Search + Reset */}
        <div className="flex items-center gap-3 mb-5">
          <input
            type="text"
            placeholder="Search user..."
            className="border border-gray-300 p-2 rounded w-64 outline-none"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />

          <button
            onClick={() => {
              setSearch("");
              setPage(1);
            }}
            className="bg-teal-700 text-white px-4 py-2 rounded hover:bg-teal-600"
          >
            Reset
          </button>
        </div>

        {/* ---------- EDIT FORM ---------- */}
        {editId && (
          <div className="bg-white p-6 shadow-lg rounded-lg mb-8">
            <h3 className="text-xl font-semibold mb-4 text-teal-700">
              Edit User
            </h3>

            <form
              onSubmit={handleUpdate}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <input
                type="text"
                name="username"
                placeholder="Username"
                className="border border-gray-300 p-2 rounded outline-none"
                value={editForm.username}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                className="border border-gray-300 p-2 rounded outline-none"
                value={editForm.email}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="contact"
                placeholder="Contact"
                className="border border-gray-300 p-2 rounded outline-none"
                value={editForm.contact}
                onChange={handleChange}
                required
              />

              <button
                type="submit"
                className="col-span-1 md:col-span-2 bg-teal-700 text-white py-2 rounded hover:bg-teal-800"
              >
                Update User
              </button>
            </form>
          </div>
        )}

        {/* ---------- USER LIST TABLE ---------- */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-teal-700 text-white">
                  <th className="p-3">#</th>
                  <th className="p-3">Username</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Contact</th>
                  <th className="p-3 text-center">Action</th>
                </tr>
              </thead>

              <tbody>
                {currentData.map((user, i) => (
                  <tr
                    key={user.id}
                    className="border-b hover:bg-gray-100 transition"
                  >
                    <td className="p-3">{first + i + 1}</td>
                    <td className="p-3 font-medium">{user.username}</td>
                    <td className="p-3">{user.email}</td>
                    <td className="p-3">{user.contact}</td>

                    <td className="p-3 text-center flex justify-center gap-4">
                      <button
                        onClick={() => editUser(user)}
                        className="text-blue-600 hover:text-blue-800 text-lg"
                      >
                        <FaEdit />
                      </button>

                      <button
                        onClick={() => deleteUser(user.id)}
                        className="text-red-600 hover:text-red-800 text-lg"
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))}

                {filtered.length === 0 && (
                  <tr>
                    <td colSpan="5" className="text-center p-4 text-gray-500">
                      No users found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* PAGINATION */}
        {filtered.length > 0 && (
          <div className="flex justify-between items-center mt-5">
            <p className="text-gray-600">
              Showing {first + 1} to {Math.min(last, filtered.length)} of{" "}
              {filtered.length} entries
            </p>

            <div className="flex space-x-2">

              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className="px-2 py-1 border border-gray-300 rounded-md hover:bg-gray-200"
              >
                Prev
              </button>

              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`px-3 py-1 rounded-md ${
                    page === i + 1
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
                className="px-2 py-1 border border-gray-300 rounded-md hover:bg-gray-200"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default UserManagement;
