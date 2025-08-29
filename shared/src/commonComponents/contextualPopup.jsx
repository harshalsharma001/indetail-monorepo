'use client';

import dynamic from 'next/dynamic';
import React from 'react';

const Popup = dynamic(() => import('reactjs-popup'), { ssr: false });

function ContextualPopup({ triggerIcon, options = [] }) {
  return (
    <Popup
      trigger={<div className="cursor-pointer">{triggerIcon}</div>}
      position="left center"
      closeOnDocumentClick
      arrow={false}
    >
      {(close) => (
        // <div className="bg-yellow w-[132px] py-0.5 px-0.5">
        <div
          className={`bg-yellow w-[150px] px-0.5 transition-all overflow-hidden ${
            options.length === 0 ? 'py-0' : 'py-0.5 '
          }`}
        >
          {options.map((option, idx) => (
            <div
              key={idx}
              onClick={() => {
                option.onClick?.();
                close();
              }}
              className="flex items-center gap-2 py-[6px] rounded-[2px] m-1 px-[4px] cursor-pointer bg-[#E4EDB5] transition-colors"
            >
              {option.icon && (
                <div className="w-[14px] h-[14px]">{option.icon}</div>
              )}
              <p className="text-[13px] font-Figtree text-black font-semibold leading-[14px]">
                {option.label}
              </p>
            </div>
          ))}
        </div>
      )}
    </Popup>
  );
}

export default ContextualPopup;
export { ContextualPopup };
