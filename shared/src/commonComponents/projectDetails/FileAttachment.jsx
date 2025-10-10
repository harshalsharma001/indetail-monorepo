'use client';
import { IoDownload, IoClose } from 'react-icons/io5';
import CommonButton from '../CommonButton';

const FileAttachment = ({
  name,
  size,
  className = '',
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
        <CommonButton
          label={
            <IoDownload className="text-black text-[14px] sm:text-[15px]" />
          }
          onClick={onDownload}
          bgColor=""
          className="hover:bg-gray-200 rounded p-1 transition-colors flex-shrink-0"
        />

        <CommonButton
          label={<IoClose className="text-black text-[12px] sm:text-[13px]" />}
          onClick={onRemove}
          bgColor=""
          className="hover:bg-gray-200 rounded p-1 transition-colors flex-shrink-0"
        />
      </div>
    </div>
  );
};

export default FileAttachment;
