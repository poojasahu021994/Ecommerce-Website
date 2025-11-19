import { useState, useEffect } from "react";
import { getCoupons, saveCoupons } from "../../../assets/js/couponStorage";

const AddCoupon = ({ editingCoupon, setEditingCoupon }) => {
  const [form, setForm] = useState({
    code: "",
    type: "percentage",
    value: "",
    minOrder: "",
    expiry: "",
    status: "active",
  });

  // For Editing
  // useEffect(() => {
  //   if (editingCoupon) setForm(editingCoupon);
  // }, [editingCoupon]);

  

  // Save Coupon
  useEffect(() => {
  if (editingCoupon) {
    setForm({
      code: editingCoupon.code,
      type: editingCoupon.type,
      value: editingCoupon.value.toString(),
      minOrder: editingCoupon.minOrder.toString(),
      expiry: editingCoupon.expiry, // yyyy-mm-dd
      status: editingCoupon.status,
      id: editingCoupon.id,
    });
  }
}, [editingCoupon]);

// Input Change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  
const handleSubmit = (e) => {
  e.preventDefault();

  const coupons = getCoupons();

  const formattedCoupon = {
    ...form,
    value: Number(form.value),
    minOrder: Number(form.minOrder),
    expiry: form.expiry,
  };

  if (editingCoupon) {
    const updated = coupons.map((c) =>
      c.id === editingCoupon.id ? formattedCoupon : c
    );
    saveCoupons(updated);
    setEditingCoupon(null);
  } else {
    saveCoupons([...coupons, { ...formattedCoupon, id: Date.now() }]);
  }

  alert("Coupon Saved Successfully!");

  setForm({
    code: "",
    type: "percentage",
    value: "",
    minOrder: "",
    expiry: "",
    status: "active",
  });
};


  return (
    <div className="bg-white shadow p-5 rounded">
      <h2 className="text-xl font-semibold mb-4">
        {editingCoupon ? "Edit Coupon" : "Add Coupon"}
      </h2>

     <form onSubmit={handleSubmit} className="space-y-6">

  {/* Grid wrapper */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

    {/* Coupon Code */}
    <div>
      <label>Coupon Code</label>
      <input
        type="text"
        name="code"
        value={form.code}
        onChange={handleChange}
        className="w-full border border-gray-300 p-2 rounded outline-none"
        required
      />
    </div>

    {/* Type */}
    <div>
      <label>Discount Type</label>
      <select
        name="type"
        value={form.type}
        onChange={handleChange}
        className="w-full border border-gray-300 p-2 rounded outline-none"
      >
        <option value="percentage">Percentage (%)</option>
        <option value="amount">Amount (₹)</option>
      </select>
    </div>

    {/* Value */}
    <div>
      <label>Discount Value</label>
      <input
        type="number"
        name="value"
        value={form.value}
        onChange={handleChange}
        className="w-full border border-gray-300 p-2 rounded outline-none"
        required
      />
    </div>

    {/* Min Order */}
    <div>
      <label>Minimum Order Amount</label>
      <input
        type="number"
        name="minOrder"
        value={form.minOrder}
        onChange={handleChange}
        className="w-full border border-gray-300 p-2 rounded outline-none"
        required
      />
    </div>

    {/* Expiry */}
    <div>
      <label>Expiry Date</label>
      <input
        type="date"
        name="expiry"
        value={form.expiry}
        onChange={handleChange}
        className="w-full border border-gray-300 p-2 rounded outline-none"
        required
      />
    </div>

    {/* Status */}
    <div>
      <label>Status</label>
      <select
        name="status"
        value={form.status}
        onChange={handleChange}
        className="w-full border border-gray-300 p-2 rounded outline-none"
      >
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>
    </div>
  </div>

  {/* Submit Button (full width bottom) */}
  <button type="submit" className="bg-teal-700 text-white px-4 py-2 rounded">
    {editingCoupon ? "Update Coupon" : "Add Coupon"}
  </button>

</form>

    </div>
  );
};

export default AddCoupon;
