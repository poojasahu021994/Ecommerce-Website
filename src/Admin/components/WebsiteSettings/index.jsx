import { useState, useEffect } from "react";
import { getWebsiteSettings, saveWebsiteSettings,} from "../../../assets/js/websiteStorage";
import AdminSidebar from '../../components/AdminSidebar'
import AdminHeader from '../../components/AdminHeader'

const WebsiteSettings = () => {
  const [settings, setSettings] = useState({
    logo: "",
    websiteName: "",
    email: "",
    phone: "",
    address: "",
    footerText: "",
    facebook: "",
    instagram: "",
    twitter: "",
  });

  useEffect(() => {
    const saved = getWebsiteSettings();
    if (saved) setSettings(saved);
  }, []);

  const handleChange = (e) => {
    setSettings({ ...settings, [e.target.name]: e.target.value });
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      setSettings({ ...settings, logo: reader.result });
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveWebsiteSettings(settings);
    alert("Website Settings Updated!");
  };

  return (
     <>
    <AdminSidebar/>
      <AdminHeader />
    
    <div className="mt-16 bg-white p-6 shadow rounded">

      <h2 className="text-xl font-semibold mb-4">Website Settings</h2>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Logo Upload */}
        <div>
          <label className="text-[0.9rem]">Website Logo</label>
          <input type="file" accept="image/*" onChange={handleLogoUpload} className="w-full border border-gray-300 outline-none p-2 rounded" />
          
          {settings.logo && (
            <img src={settings.logo} alt="logo" className="w-24 mt-3 border border-gray-300 outline-none rounded" />
          )}
        </div>

        {/* Two Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div>
            <label className="text-[0.9rem]">Website Name</label>
            <input type="text" name="websiteName" value={settings.websiteName} onChange={handleChange} className="w-full border border-gray-300 outline-none p-2 rounded" />
          </div>

          <div>
            <label className="text-[0.9rem]">Email</label>
            <input type="email" name="email" value={settings.email} onChange={handleChange} className="w-full border border-gray-300 outline-none p-2 rounded" />
          </div>

          <div>
            <label className="text-[0.9rem]">Phone</label>
            <input type="text" name="phone" value={settings.phone} onChange={handleChange} className="w-full border  border-gray-300 outline-nonep-2 rounded" />
          </div>

          <div>
            <label className="text-[0.9rem]"> Address</label>
            <input type="text" name="address" value={settings.address} onChange={handleChange} className="w-full border border-gray-300 outline-none p-2 rounded" />
          </div>

        </div>

        {/* Footer & Social */}
        <div>
          <label className="text-[0.9rem]">Footer Text</label>
          <input type="text" name="footerText" value={settings.footerText} onChange={handleChange} className="w-full border border-gray-300 outline-none p-2 rounded" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-[0.9rem]">Facebook</label>
            <input type="text" name="facebook" value={settings.facebook} onChange={handleChange} className="w-full border border-gray-300 outline-none p-2 rounded" />
          </div>

          <div>
            <label className="text-[0.9rem]">Instagram</label>
            <input type="text" name="instagram" value={settings.instagram} onChange={handleChange} className="w-full border border-gray-300 outline-none p-2 rounded" />
          </div>

          <div>
            <label className="text-[0.9rem]">Twitter</label>
            <input type="text" name="twitter" value={settings.twitter} onChange={handleChange} className="w-full border border-gray-300 outline-none p-2 rounded" />
          </div>
        </div>

        <button className="bg-teal-700 text-white px-4 py-2 rounded">Save Settings</button>

      </form>
    </div>
    </>
  );
};

export default WebsiteSettings;
