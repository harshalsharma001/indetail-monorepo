import React from 'react';

const ColoursTab = ({ colors, onColorChange, onSave, onCancel }) => {
  return (
    <div className="bg-nuteralGrey rounded-md mt-3 grid grid-cols-12">
      <div className="col-span-12 lg:col-span-5 md:col-span-12">
        {colors?.map((colours, idx) => (
          <div
            key={idx}
            className="w-full p-3 my-1.5 justify-between items-center flex"
          >
            <div className="text-black text-[16px] font-Figtree font-normal">
              {colours.title}
            </div>
            <div className="flex items-center justify-center ml-3">
              <input
                type="color"
                value={colours.color}
                onChange={(e) => onColorChange(colours.key, e.target.value)}
                className="h-10 w-10 cursor-pointer rounded-md border-0 p-0 appearance-none bg-transparent [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:border-0 [&::-webkit-color-swatch]:rounded-md [&::-moz-color-swatch]:border-0 [&::-moz-color-swatch]:rounded-md"
              />
              <input
                type="text"
                onChange={(e) => {
                  if (/^#[0-9A-Fa-f]{0,6}$/.test(e.target.value)) {
                    onColorChange(colours.key, e.target.value);
                  }
                }}
                value={colours.color}
                className="w-[148px] text-black ml-3 bg-white text-[12.5px] font-Figtree font-normal px-2 py-3 rounded"
              />
            </div>
          </div>
        ))}
        <div className="w-full max-w-sm p-3 my-1.5 flex justify-between items-center">
          <button
            className="bg-softGray transform transition-transform duration-300  px-8 py-2 rounded text-[14px] font-Figtree text-black font-semibold cursor-pointer"
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            className="bg-blueShade transform transition-transform duration-300  px-6 py-2 rounded text-[14px] font-Figtree text-white font-semibold cursor-pointer"
            onClick={onSave}
            type="button"
          >
            Save Colours
          </button>
        </div>
      </div>
      <div />
    </div>
  );
};

export default ColoursTab;
