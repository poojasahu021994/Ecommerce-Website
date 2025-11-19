import { useState } from "react";
import AddCoupon from "../AddCoupon";
import CouponList from "../CouponList";
import AdminSidebar from '../../components/AdminSidebar'
import AdminHeader from '../../components/AdminHeader'

const CouponsPage = () => {
  const [editingCoupon, setEditingCoupon] = useState(null);

  return (
    <>
      <AdminSidebar />
      <AdminHeader />
      <div className="mt-16">
        <AddCoupon editingCoupon={editingCoupon} setEditingCoupon={setEditingCoupon} />
        <CouponList setEditingCoupon={setEditingCoupon} />
      </div>
    </>
  );
};

export default CouponsPage;
