"use client";
import { IoDownload, IoClose } from "react-icons/io5";

const FileAttachment = ({
  name,
  size,
  showDownload = false,
  showClose = false,
  className = "",
  onRemove,
}) => {
  return (
    <div
      className={`w-full min-h-[36px] sm:h-8 bg-[#E0F2F9] rounded flex items-center px-2 sm:px-3 py-2 sm:py-0 relative ${className}`}
    >
      <span className="text-black text-[11px] sm:text-xs font-Figtree font-semibold pr-8 break-all leading-tight">
        {name} ({size})
      </span>
      {showDownload && (
        <button className="absolute right-2 hover:bg-gray-200 rounded p-1 transition-colors flex-shrink-0">
          <IoDownload className="text-black text-[14px] sm:text-[15px]" />
        </button>
      )}
      {showClose && (
        <button
          onClick={onRemove}
          className="absolute right-2 hover:bg-gray-200 rounded p-1 transition-colors flex-shrink-0"
        >
          <IoClose className="text-black text-[12px] sm:text-[10px]" />
        </button>
      )}
    </div>
  );
};

export default FileAttachment;
