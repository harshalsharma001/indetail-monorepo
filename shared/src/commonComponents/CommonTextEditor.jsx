'use client';
import { useState } from 'react';
import dynamic from 'next/dynamic';
// import correct CSS path for react-quill-new
import 'react-quill-new/dist/quill.snow.css';

const ReactQuill = dynamic(() => import('react-quill-new'), { ssr: false });

const CommonTextEditor = ({ onSave, onCancel, className = '' }) => {
  const [value, setValue] = useState('');

  const handleSave = () => {
    if (value.trim()) {
      onSave(value);
      setValue('');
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
        className="font-Figtree text-sm"
        theme="snow"
      />

      {/* Action Buttons */}
      <div className="flex justify-end gap-2">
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
  );
};

export default CommonTextEditor;
