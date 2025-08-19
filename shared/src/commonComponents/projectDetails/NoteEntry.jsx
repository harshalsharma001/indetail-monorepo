'use client';
import { IoEllipsisHorizontal, IoDownload, IoClose } from 'react-icons/io5';

const NoteEntry = ({
  content,
  author,
  date,
  attachments = [],
  hasMenuButton = true,
  backgroundColor = '#E7E7E7',
  onRemoveAttachment,
}) => {
  return (
    <div
      className="w-full rounded-md p-3 sm:p-4 relative"
      style={{ backgroundColor }}
    >
      {hasMenuButton && (
        <button className="absolute top-2 sm:top-3 right-2 sm:right-3 p-1 hover:bg-black/10 rounded transition-colors">
          <IoEllipsisHorizontal
            className={`text-[20px] sm:text-[24px] ${
              backgroundColor === '#FFF' ? 'text-white' : 'text-black'
            }`}
          />
        </button>
      )}

      <div className="text-black text-[13px] sm:text-sm font-Figtree leading-5 sm:leading-6 mb-3 sm:mb-4 pr-8 sm:pr-10 break-words">
        {content.split('\n').map((paragraph, index) => (
          <span key={index}>
            {paragraph}
            {index < content.split('\n').length - 1 && <br />}
          </span>
        ))}
      </div>

      <div className="text-[#2381A9] text-[12px] sm:text-[13px] font-Figtree font-semibold leading-5 mb-3 sm:mb-2 break-words">
        <span className="block sm:inline">{author}</span>
        <span className="hidden sm:inline"> | </span>
        <span className="block sm:inline text-[11px] sm:text-[13px]">
          {date}
        </span>
      </div>

      {attachments.length > 0 && (
        <div className="space-y-2">
          {attachments.map((attachment, index) => (
            <div
              key={index}
              className="w-full min-h-[32px] sm:h-8 bg-[#E0F2F9] rounded flex items-center px-2 sm:px-3 py-1 sm:py-0 relative"
            >
              <span className="text-black text-[11px] sm:text-xs font-Figtree font-semibold pr-8 break-all">
                {attachment.name} ({attachment.size})
              </span>
              {attachment.showDownload && (
                <button
                  onClick={() => {
                    console.log('Download file:', attachment.name);
                  }}
                  className="absolute right-2 hover:bg-gray-200 rounded p-1 transition-colors flex-shrink-0"
                >
                  <IoDownload className="text-black text-[14px] sm:text-[15px]" />
                </button>
              )}
              {attachment.showClose && (
                <button
                  onClick={() =>
                    onRemoveAttachment && onRemoveAttachment(index)
                  }
                  className="absolute right-2 hover:bg-gray-200 rounded p-1 transition-colors flex-shrink-0"
                >
                  <IoClose className="text-black text-[12px] sm:text-[10px]" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NoteEntry;
