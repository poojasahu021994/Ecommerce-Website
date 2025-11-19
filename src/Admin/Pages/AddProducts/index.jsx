import React from 'react'
import AdminSidebar from '../../components/AdminSidebar'
import AdminHeader from '../../components/AdminHeader'
import ProductMediaSection from '../../components/ProductMediaSection'
import ProductVariants from '../../components/ProductVariants'

const AddProducts = () => {
  return (
    <div>
      <AdminSidebar/>
      <AdminHeader />

      <div className="mt-16 h-full">
      {/* TWO COLUMN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* LEFT SIDE (2/3) */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* TITLE SECTION */}
          <div className="bg-white p-5 rounded-lg shadow-sm border-gray-300">
            <label className="text-sm font-medium">Title</label>
            <input
              type="text"
              className="w-full mt-2 border border-gray-400 rounded-md px-3 py-2 text-sm"
              placeholder="Short sleeve t-shirt"
            />
          </div>
           <div className="bg-white p-5 rounded-lg shadow-sm border-gray-300">
           <label className="text-sm font-medium mt-4 block">Description</label>
            <textarea
              className="w-full mt-2 border border-gray-400 rounded-md px-3 py-2 h-32 text-sm"
              placeholder="Write product description"
            ></textarea>
            </div>

          {/* MEDIA SECTION */}
          <ProductMediaSection/>

          {/* PRICING */}
          <div className="bg-white p-5 rounded-lg shadow-sm border-gray-300 space-y-4">
            <h2 className="text-sm font-medium">Price</h2>

            <div>
              <input
                type="number"
                className="w-full border border-gray-400 rounded-md px-3 py-2 text-sm"
                placeholder="0.00"
              />
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" />
              <label className="text-sm">Charge tax on this product</label>
            </div>

            <div>
              <label className="text-sm">Compare at price</label>
              <input
                type="number"
                className="w-full mt-1 border border-gray-400 rounded-md px-3 py-2 text-sm"
                placeholder="0.00"
              />
            </div>
          </div>


          {/* VARIANTS */}
          <ProductVariants/>
        </div>

        {/* RIGHT SIDE (1/3) */}
        <div className="space-y-6">

          {/* STATUS */}
          <div className="bg-white p-5 rounded-lg shadow-sm border-gray-300">
            <h2 className="text-sm font-medium">Status</h2>
            <select className="w-full mt-2 border border-gray-400 rounded-md px-3 py-2 text-sm outline-none">
              <option>Active</option>
              <option>Draft</option>
            </select>
          </div>

          {/* SALES CHANNELS */}
          <div className="bg-white p-5 rounded-lg shadow-sm border-gray-300">
            <h2 className="text-sm font-medium">Publishing</h2>

            <div className="flex gap-3 mt-3">
              <button className="border border-gray-400 px-4 py-2 rounded-md text-sm outline-none">
                Online Store
              </button>
              <button className="border border-gray-400 px-4 py-2 rounded-md text-sm outline-none">
                POS
              </button>
            </div>
          </div>

          {/* ORGANIZATION */}
          <div className="bg-white p-5 rounded-lg shadow-sm border-gray-300 space-y-4 outline-none">
            <h2 className="text-sm font-medium">Product Organization</h2>

            <div>
              <label className="text-sm">Product Type</label>
              <input
                type="text"
                className="w-full mt-1 border border-gray-400 rounded-md px-3 py-2 text-sm outline-none"
              />
            </div>

            <div>
              <label className="text-sm">Vendor</label>
              <input
                type="text"
                className="w-full mt-1 border border-gray-400 rounded-md px-3 py-2 text-sm outline-none"
              />
            </div>

            <div>
              <label className="text-sm">Collections</label>
              <input
                type="text"
                className="w-full mt-1 border border-gray-400 rounded-md px-3 py-2 text-sm outline-none"
              />
            </div>

            <div>
              <label className="text-sm">Tags</label>
              <input
                type="text"
                className="w-full mt-1 border border-gray-400 rounded-md px-3 py-2 text-sm outline-none"
              />
            </div>
          </div>

        </div>
      </div>
      </div>
    </div>
  )
}

export default AddProducts;