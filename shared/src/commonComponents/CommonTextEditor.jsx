'use client';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import 'react-quill-new/dist/quill.snow.css';
import { IoAttach, IoClose } from 'react-icons/io5';
import CommonButton from './CommonButton';

const ReactQuill = dynamic(() => import('react-quill-new'), { ssr: false });

const CommonTextEditor = ({
  initialText = '',
  initialFiles = [],
  onChange,
  onSave,
  onCancel,
  className = '',
  showActions = true,
  showFileUpload = true,
}) => {
  const [value, setValue] = useState(initialText);
  const [files, setFiles] = useState(initialFiles);

  useEffect(() => {
    setValue(initialText);
  }, [initialText]);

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
      onSave?.(value, files);
      // Only clear if you want internal reset
      setValue('');
      setFiles([]);
    }
  };

  return (
    <div className={`bg-white border border-gray-300 rounded-lg p-3 flex flex-col gap-3 ${className}`}>
      <ReactQuill
        value={value}
        onChange={(val) => {
          setValue(val);
          onChange?.(val); // live update for form
        }}
        placeholder="Write your note here..."
        className="font-Figtree text-sm [&_.ql-editor]:min-h-[180px] [&_.ql-editor]:p-5"
        theme="snow"
        modules={{
          toolbar: [
            ['bold', 'italic', 'underline'],
            [{ color: [] }],
            [{ list: 'ordered' }, { list: 'bullet' }],
            ['clean'],
          ],
        }}
      />

      {showFileUpload && files.length > 0 && (
        <div className="flex flex-col gap-2">
          {files.map((file, index) => (
            <div key={index} className="flex items-center justify-between bg-gray-100 px-3 py-2 rounded">
              <span className="text-sm text-gray-700 truncate">{file.name}</span>
              <CommonButton
                label={<IoClose size={18} />}
                onClick={() => handleRemoveFile(index)}
                bgColor=""
                textColor="text-red-500"
                className="hover:text-red-700 p-0"
              />
            </div>
          ))}
        </div>
      )}

      {showActions && (
        <div className="flex justify-between items-center gap-2">
          {showFileUpload && (
            <div>
              <input
                id="file-input"
                type="file"
                multiple
                className="hidden"
                onChange={handleFileSelect}
              />
              <CommonButton
                label={
                  <div className="flex items-center justify-center gap-2">
                    <IoAttach className="text-black text-[16px]" />
                    Attach Files
                  </div>
                }
                onClick={() => document.getElementById('file-input').click()}
                bgColor="bg-[#E0F2F9]"
                className="rounded px-4 py-3 sm:py-2 sm:h-[39px] sm:w-[150px] hover:bg-[#D0E8F5] transition-colors"
              />
            </div>
          )}

          <div className="flex gap-2">
            {onCancel && (
              <CommonButton
                label="Cancel"
                onClick={onCancel}
                bgColor="bg-gray-200"
                textColor="text-gray-700"
                px="16px"
                py="8px"
                className="rounded-md text-sm font-medium hover:bg-gray-300 transition-colors"
              />
            )}
            {onSave && (
              <CommonButton
                label="Save Note"
                onClick={handleSave}
                bgColor="bg-[#217093]"
                textColor="text-white"
                px="16px"
                py="8px"
                className="rounded-md text-sm font-medium hover:bg-[#1a5a73] transition-colors"
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CommonTextEditor;
