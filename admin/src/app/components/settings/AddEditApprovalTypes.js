'use client';

import React from 'react';
import { cleanInputSpaces } from '../../../../../shared/src/utils/ValidationSchema';

const AddEditApprovalTypes = ({ open, onClose, editType, selectedApprovalType, setSelectedApprovalType, onSave }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/30 bg-opacity-40 flex items-center justify-center">
      <div className="bg-nuteralGrey p-5 rounded-lg w-full max-w-md mx-auto">
        <div className="flex justify-between items-center mb-4">
          <div className="text-[16px] font-Figtree font-semibold text-black">
            {editType === 'rate' ? 'Edit Rate' : 'Edit Approval Type'}
          </div>
          <button
            onClick={onClose}
            className="text-xl font-bold text-gray-700 cursor-pointer"
          >
            ×
          </button>
        </div>
        <div className="w-full flex flex-col justify-between items-center gap-4">
          <input
            type="text"
            value={selectedApprovalType?.value || ''}
            onChange={(e) => {
              const val = e.target.value;
              if (editType === 'approval') {
                setSelectedApprovalType({
                  ...selectedApprovalType,
                  value: val,
                });
              }
            }}
            onInput={cleanInputSpaces}
            placeholder={editType === 'rate' ? 'Input Rate (number only)' : 'Input Type'}
            className="text-black text-[12.5px] font-Figtree font-normal outline-none px-3 py-2 rounded w-full bg-white border border-gray-300"
          />
          <button
            onClick={() => {
              if (editType === 'approval' && selectedApprovalType?.value?.trim()) {
                onSave(selectedApprovalType.value.trim(), selectedApprovalType._id);
              }
            }}
            className="bg-blueShade transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded text-[14px] font-Figtree text-white font-semibold cursor-pointer"
          >
            {editType === 'rate' ? 'UPDATE RATE' : 'UPDATE TYPE'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddEditApprovalTypes;
