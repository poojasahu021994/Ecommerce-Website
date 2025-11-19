export const getCoupons = () => {
  return JSON.parse(localStorage.getItem("coupons")) || [];
};

export const saveCoupons = (data) => {
  localStorage.setItem("coupons", JSON.stringify(data));
};
