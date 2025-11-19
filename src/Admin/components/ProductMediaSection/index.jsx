import React, { useState } from "react";
import MediaModal from "../MediaModal";

const ProductMediaSection = () => {
  const [mediaList, setMediaList] = useState([]); 
  const [openModal, setOpenModal] = useState(false);

  return (
    <div className="bg-white p-5 rounded-lg shadow-sm border-gray-300">
      <h2 className="text-sm font-medium mb-3">Media</h2>

      {/* MEDIA SECTION DISPLAY */}
      {mediaList.length === 0 ? (
        <div
          className="border-dashed border-2 border-gray-300 rounded-md p-8 flex flex-col items-center justify-center cursor-pointer"
          onClick={() => setOpenModal(true)}
        >
          <p className="text-sm text-gray-500">Upload images or videos</p>
          <button className="mt-3 px-4 py-2 bg-gray-100 rounded-md text-sm">
            Upload Media
          </button>
        </div>
      ) : (
        <div
          className="grid grid-cols-4 gap-4 border border-gray-400 p-4 rounded-md cursor-pointer"
          onClick={() => setOpenModal(true)}
        >
          {mediaList.map((img, index) => (
            <img
              key={index}
              src={img}
              alt="product"
              className="w-full h-32 object-cover rounded-md"
            />
          ))}
        </div>
      )}

      {/* CATEGORY SECTION */}
      <div className="bg-white mt-5">
        <label className="text-sm font-medium">Category</label>
        <select className="w-full mt-2 border border-gray-400 rounded-md px-3 py-2 text-sm">
          <option>Select category</option>
        </select>
        <p className="text-sm mt-2 text-gray-500">
          Determines tax rates and improves search filters.
        </p>
      </div>

      {/* OPEN MODAL */}
      {openModal && (
        <MediaModal
          onClose={() => setOpenModal(false)}
          onDone={(imgs) => {
            setMediaList(imgs); // MULTIPLE IMAGES SAVE
            setOpenModal(false);
          }}
        />
      )}
    </div>
  );
};

export default ProductMediaSection;
