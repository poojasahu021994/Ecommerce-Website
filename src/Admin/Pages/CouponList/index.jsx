import { getCoupons, saveCoupons } from "../../../assets/js/couponStorage";
import { MdEdit, MdDelete } from "react-icons/md";

const CouponList = ({ setEditingCoupon }) => {
  const coupons = getCoupons();

  const deleteCoupon = (id) => {
    if (window.confirm("Delete this coupon?")) {
      const updated = coupons.filter((c) => c.id !== id);
      saveCoupons(updated);
      window.location.reload(); // refresh table
    }
  };

  return (
    <div className="bg-white shadow p-5 rounded mt-6">
      <h2 className="text-xl font-semibold mb-4">Coupons List</h2>

      <table className="w-full border border-gray-300 ">
        <thead>
          <tr className="bg-teal-700 text-white">
            <th className="p-2">Code</th>
            <th className="p-2">Type</th>
            <th className="p-2">Value</th>
            <th className="p-2">Min Order</th>
            <th className="p-2">Expiry</th>
            <th className="p-2">Status</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {coupons.map((c) => (
            <tr key={c.id} className="text-center border-b border-b-gray-300">
              <td className="p-2">{c.code}</td>
              <td className="p-2">{c.type}</td>
              <td className="p-2">
                {c.type === "percentage" ? `${c.value}%` : `₹${c.value}`}
              </td>
              <td className="p-2">₹{c.minOrder}</td>
              <td className="p-2">{c.expiry}</td>
              <td className="p-2">{c.status}</td>

              <td className="p-2">
                <div className="flex justify-center gap-4">

                  {/* EDIT BUTTON */}
                  <button
                    onClick={() => setEditingCoupon(c)}
                    className="text-blue-600 hover:text-blue-800 transition"
                    title="Edit"
                  >
                    <MdEdit size={18} />
                  </button>

                  {/* DELETE BUTTON */}
                  <button
                    onClick={() => deleteCoupon(c.id)}
                    className="text-red-600 hover:text-red-800 transition"
                    title="Delete"
                  >
                    <MdDelete size={18} />
                  </button>

                </div>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
};

export default CouponList;
