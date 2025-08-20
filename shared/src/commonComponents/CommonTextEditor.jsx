'use client';
import { useState } from 'react';
import dynamic from 'next/dynamic';
// import correct CSS path for react-quill-new
import 'react-quill-new/dist/quill.snow.css';
import { IoAttach, IoClose } from 'react-icons/io5';

const ReactQuill = dynamic(() => import('react-quill-new'), { ssr: false });

const CommonTextEditor = ({ onSave, onCancel, initialText = '', initialFiles = [], className = ''  }) => {
 const [value, setValue] = useState(initialText);
const [files, setFiles] = useState(initialFiles);


  const handleFileSelect = (event) => {
    const selected = Array.from(event.target.files);
    setFiles((prev) => [...prev, ...selected]);
    event.target.value = ''; 
  };

  const handleRemoveFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    if (value.trim() || files.length > 0) {
      onSave(value, files);
      setValue('');
      setFiles([]);
    }
  };

  return (
    <div
      className={`bg-white border border-gray-300 rounded-lg p-3 flex flex-col gap-3 ${className}`}
    >
      {/* Rich Text Editor */}
      <ReactQuill
        value={value}
        onChange={setValue}
        placeholder="Write your note here..."
        className="font-Figtree text-sm [&_.ql-editor]:min-h-[180px] [&_.ql-editor]:p-5"
        theme="snow"
      />

      {/* Attached Files Preview */}
      {files.length > 0 && (
        <div className="flex flex-col gap-2">
          {files.map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between bg-gray-100 px-3 py-2 rounded"
            >
              <span className="text-sm text-gray-700 truncate">
                {file.name}
              </span>
              <button
                onClick={() => handleRemoveFile(index)}
                className="text-red-500 hover:text-red-700"
              >
                <IoClose size={18} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-between items-center gap-2">
        <div>
          <input
            id="file-input"
            type="file"
            multiple
            className="hidden"
            onChange={handleFileSelect}
          />
          <button
            onClick={() => document.getElementById('file-input').click()}
            className="bg-[#E0F2F9] rounded px-4 py-3 sm:py-2 flex items-center justify-center gap-2 h-[44px] sm:h-[39px] sm:w-[150px] hover:bg-[#D0E8F5] transition-colors"

            // className="px-3 py-2 bg-[#E0F2F9] text-black rounded-md text-sm flex items-center gap-2 hover:bg-[#D0E8F5] transition-colors"
          >
            <IoAttach className="text-black text-[16px]" />
            Attach Files
          </button>
        </div>

        <div className="flex gap-2">
          <button
            onClick={onCancel}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-300 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-[#217093] text-white rounded-md text-sm font-medium hover:bg-[#1a5a73] transition-colors"
          >
            Save Note
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommonTextEditor;
