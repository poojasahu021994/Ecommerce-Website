import { useState } from "react";
import AdminSidebar from '../../components/AdminSidebar'
import AdminHeader from '../../components/AdminHeader'

const ChangePassword = () => {
  const [form, setForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const adminPassword = localStorage.getItem("adminPassword") || "admin123";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.oldPassword !== adminPassword) {
      alert("Old password incorrect!");
      return;
    }

    if (form.newPassword !== form.confirmPassword) {
      alert("New passwords do not match");
      return;
    }

    localStorage.setItem("adminPassword", form.newPassword);
    alert("Password updated successfully");

    setForm({
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  return (
    <>
      <AdminSidebar />
      <AdminHeader />

      <div className="mt-16 bg-white p-6 shadow rounded">

        <h2 className="text-xl font-semibold mb-4">Change Password</h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label>Old Password</label>
            <input
              type="password"
              name="oldPassword"
              value={form.oldPassword}
              onChange={handleChange}
              className="w-full border border-gray-300 outline-none p-2 rounded"
              required
            />
          </div>

          <div>
            <label>New Password</label>
            <input
              type="password"
              name="newPassword"
              value={form.newPassword}
              onChange={handleChange}
              className="w-full border border-gray-300 outline-none p-2 rounded"
              required
            />
          </div>

          <div>
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              className="w-full border border-gray-300 outline-none p-2 rounded"
              required
            />
          </div>

          <button className="bg-teal-700 text-white px-4 py-2 rounded">
            Update Password
          </button>
        </form>
      </div>
    </>
  );
};

export default ChangePassword;
