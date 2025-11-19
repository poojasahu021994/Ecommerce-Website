import React, { useState } from "react";
import { FiX } from "react-icons/fi";

const ALL_VALUES = {
  Color: ["Black", "White", "Red", "Blue", "Green"],
  Size: ["S", "M", "L", "XL", "XXL"],
  Material: ["Cotton", "Polyester", "Silk"],
};

const OPTION_TYPES = ["Color", "Size", "Material"];

const ProductVariants = () => {
  const [options, setOptions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [values, setValues] = useState({});
  const [showSelector, setShowSelector] = useState(null);

  const [newValue, setNewValue] = useState(""); // Add New Size/Color

  // ADD OPTION COLOR/SIZE/MATERIAL
  const handleAddOption = (type) => {
    if (!options.includes(type)) {
      setOptions([...options, type]);
      setValues({ ...values, [type]: [] });
    }
    setShowDropdown(false);
  };

  // SELECT / UNSELECT
  const toggleValue = (option, val) => {
    const already = values[option] || [];
    if (already.includes(val)) {
      setValues({
        ...values,
        [option]: already.filter((v) => v !== val),
      });
    } else {
      setValues({
        ...values,
        [option]: [...already, val],
      });
    }
  };

  // ADD NEW VALUE INSIDE DROPDOWN
  const handleAddNew = (option) => {
    if (!newValue.trim()) return;

    if (!ALL_VALUES[option].includes(newValue)) {
      ALL_VALUES[option].push(newValue);
    }

    setNewValue("");
  };

  // DELETE ALL VALUES INSIDE OPTION
  const handleDeleteAll = (option) => {
    setValues({
      ...values,
      [option]: [],
    });
  };

  // VARIANT GENERATION
  const generateVariants = () => {
  const activeOptions = Object.values(values).filter(arr => arr.length > 0);
  if (!activeOptions.length) return [];

  let result = [[]];

  activeOptions.forEach(arr => {
    result = result.flatMap(r => arr.map(v => [...r, v]));
  });

  return result;
};
  const variants = generateVariants();

  return (
    <div className="bg-white p-5 rounded-lg shadow-sm border-gray-300 space-y-5">

      <h2 className="text-sm font-medium">Variants</h2>

      {/* Add Option Button */}
      <div>
        <button
          className="px-4 py-2 bg-gray-100 rounded text-sm"
          onClick={() => setShowDropdown(!showDropdown)}
        >
          Add option (Color, Size…)
        </button>

        {showDropdown && (
          <div className="bg-white border border-gray-400 rounded shadow w-48 mt-2 z-50">
            {OPTION_TYPES.map((opt) => (
              <p
                key={opt}
                onClick={() => handleAddOption(opt)}
                className="px-3 py-2 cursor-pointer hover:bg-gray-100 text-sm"
              >
                {opt}
              </p>
            ))}
          </div>
        )}
      </div>

      {/* Options List */}
      {options.map((opt) => (
        <div key={opt} className="border border-gray-400 p-3 rounded space-y-2">

          {/* HEADER */}
          <div className="flex justify-between items-center">
            <p className="font-medium text-sm">{opt}</p>

            <button
              className="px-3 py-1 text-xs bg-gray-200 rounded"
              onClick={() => setShowSelector(opt)}
            >
              Choose {opt}
            </button>
          </div>

          {/* SELECTED TAGS */}
          <div className="flex flex-wrap gap-2">
            {values[opt]?.map((v) => (
              <span
                key={v}
                className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs flex items-center"
              >
                {v}
                <FiX
                  className="ml-2 cursor-pointer"
                  onClick={() => toggleValue(opt, v)}
                />
              </span>
            ))}
          </div>

          {/* VALUE SELECT POPUP */}
          {showSelector === opt && (
            <div className="border border-gray-400 p-3 rounded mt-2 bg-gray-50">

              <p className="text-sm mb-2">Select {opt} options:</p>

              {/* CHECKBOX LIST */}
              {ALL_VALUES[opt].map((v) => (
                <label key={v} className="flex items-center gap-2 mb-1">
                  <input
                    type="checkbox"
                    checked={values[opt]?.includes(v)}
                    onChange={() => toggleValue(opt, v)}
                    className="outline-none"
                  />
                  <span className="text-sm">{v}</span>
                </label>
              ))}

              {/* ADD NEW VALUE */}
              <div className="flex gap-2 mt-2">
                <input
                  value={newValue}
                  onChange={(e) => setNewValue(e.target.value)}
                  placeholder={`Add new ${opt}`}
                  className="border border-gray-400 px-2 py-1 rounded text-xs w-full outline-none"
                />
                <button
                  onClick={() => handleAddNew(opt)}
                  className="px-3 py-1 bg-black text-white rounded text-xs outline-none"
                >
                  Add
                </button>
              </div>

              {/* DELETE ALL */}
              <button
                onClick={() => handleDeleteAll(opt)}
                className="text-red-600 text-xs underline mt-2 block"
              >
                Delete All {opt}
              </button>

              <button
                className="mt-3 px-3 py-1 bg-blue-600 text-white rounded text-xs"
                onClick={() => setShowSelector(null)}
              >
                Done
              </button>
            </div>
          )}
        </div>
      ))}

      {/* VARIANT TABLE */}
      {Object.values(values).some(arr => arr.length > 0) && (
        <div className="border border-gray-400 rounded">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="p-2 text-left">Variant</th>
                <th className="p-2 text-center">Price</th>
                <th className="p-2 text-center">Stock</th>
              </tr>
            </thead>

            <tbody>
              {variants.map((v, index) => (
                <tr key={index} className="border-b border-gray-400">
                  <td className="p-2">{v.join(" / ")}</td>

                  <td className="p-2 text-center">
                    <input
                      type="number"
                      className="border border-gray-400 w-24 px-2 py-1 rounded outline-none"
                      placeholder="₹ 0"
                    />
                  </td>

                  <td className="p-2 text-center">
                    <input
                      type="number"
                      className="border border-gray-400 w-16 px-2 py-1 rounded outline-none"
                      placeholder="0"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
};

export default ProductVariants;
