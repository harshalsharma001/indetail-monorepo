import { CommonButton } from '@in-detail/shared';
import React from 'react';

const ColoursTab = ({ colors, onColorChange, onSave, onCancel }) => {
  const colorCount = colors?.length || 0;
  return (
    <div className="bg-nuteralGrey rounded-md mt-3 grid grid-cols-12">
      {colorCount > 0 ? (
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
            <CommonButton
              label="Cancel"
              bgColor="bg-softGray"
              textColor="text-black"
              px="32px"
              py="8px"
              onClick={onCancel}
            />

            <CommonButton
              label="Save Colours"
              bgColor="bg-blueShade"
              textColor="text-white"
              px="24px"
              py="8px"
              onClick={onSave}
            />
          </div>
        </div>
      ) : (
        <div className="col-span-12 p-5 flex justify-center text-black font-Figtree font-normal">
          No Colors found
        </div>
      )}
      <div />
    </div>
  );
};

export default ColoursTab;
