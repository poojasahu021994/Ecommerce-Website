import React, { useState } from "react";

const MediaModal = ({ onClose, onDone }) => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState([]); // stores only URLs

  const handleUploadFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);

    setTimeout(() => {
      const imgUrl = URL.createObjectURL(file);
      setFiles((prev) => [...prev, { url: imgUrl, name: file.name }]);
      setLoading(false);
    }, 800);
  };

  const toggleSelect = (url) => {
    setSelected((prev) =>
      prev.includes(url)
        ? prev.filter((item) => item !== url)
        : [...prev, url]
    );
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white w-[70%] h-[80%] p-5 rounded-lg shadow-lg relative">
        <h2 className="text-lg font-semibold mb-4">Select file</h2>

        {/* Search + Upload */}
        <div className="flex justify-between mb-4">
          <input
            type="text"
            placeholder="Search files"
            className="border px-3 py-2 rounded-md w-1/3 text-sm"
          />

          <label className="px-4 py-2 bg-gray-200 rounded-md cursor-pointer text-sm">
            Upload File
            <input type="file" className="hidden" onChange={handleUploadFile} />
          </label>
        </div>

        {/* Empty State */}
        {files.length === 0 && !loading && (
          <div className="w-full h-[60%] border rounded-md flex flex-col justify-center items-center">
            <p className="text-gray-500">No files yet</p>
            <label className="mt-4 px-4 py-2 bg-gray-100 rounded-md cursor-pointer">
              Upload file
              <input type="file" className="hidden" onChange={handleUploadFile} />
            </label>
          </div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-4 gap-4 mt-4 overflow-auto h-[55%]">
          {files.map((f, i) => (
            <div
              key={i}
              className={`border rounded-md p-2 cursor-pointer ${
                selected.includes(f.url)
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-300"
              }`}
              onClick={() => toggleSelect(f.url)}
            >
              <img
                src={f.url}
                className="w-full h-32 object-cover rounded-md"
              />
              <p className="text-xs mt-2 truncate">{f.name}</p>
            </div>
          ))}

          {loading && (
            <div className="border rounded-md p-2 flex flex-col items-center justify-center">
              <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
              <p className="text-xs mt-2">Processing...</p>
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="absolute bottom-5 right-5 flex gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 rounded-md text-sm"
          >
            Cancel
          </button>

          <button
            disabled={selected.length === 0}
            onClick={() => onDone(selected)}
            className={`px-4 py-2 rounded-md text-sm ${
              selected.length
                ? "bg-blue-600 text-white"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default MediaModal;
