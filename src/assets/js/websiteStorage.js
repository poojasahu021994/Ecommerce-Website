export const getWebsiteSettings = () => {
  const data = localStorage.getItem("websiteSettings");
  return data ? JSON.parse(data) : {};
};

export const saveWebsiteSettings = (data) => {
  localStorage.setItem("websiteSettings", JSON.stringify(data));
};
