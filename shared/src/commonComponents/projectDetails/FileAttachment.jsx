"use client";
import { IoDownload, IoClose } from "react-icons/io5";

const FileAttachment = ({
  name,
  size,
  className = "",
  onRemove,
  onDownload,
}) => {
  return (
    <div
      className={`w-full min-h-[36px] sm:h-8 bg-[#E0F2F9] rounded flex items-center justify-between px-2 sm:px-3 py-2 sm:py-0 ${className}`}
    >
   
      <span className="text-black text-[11px] sm:text-xs font-Figtree font-semibold break-all leading-tight">
        {name} ({size})
      </span>

  
      <div className="flex items-center gap-1 sm:gap-2">
        <button
          onClick={onDownload}
          className="hover:bg-gray-200 rounded p-1 transition-colors flex-shrink-0"
        >
          <IoDownload className="text-black text-[14px] sm:text-[15px]" />
        </button>
        <button
          onClick={onRemove}
          className="hover:bg-gray-200 rounded p-1 transition-colors flex-shrink-0"
        >
          <IoClose className="text-black text-[12px] sm:text-[13px]" />
        </button>
      </div>
    </div>
  );
};

export default FileAttachment;
