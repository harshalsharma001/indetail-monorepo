import React, { useState } from 'react';

import { images } from '../utils/Images';
import Image from 'next/image';

const AddTaskModal = ({ onClose }) => {
  const [selectedMembers, setSelectedMembers] = useState([]);
  const hourlyRateOptions = [
    { _id: '1', value: '1' },
    { _id: '2', value: '2' },
    { _id: '3', value: '3' },
    { _id: '4', value: '4' },
    { _id: '5', value: '5' },
    { _id: '6', value: '6' },
  ];
  const [hours, setHours] = useState('');
  const teamMembers = [
    { memberId: '1', firstName: 'Alice', surname: 'Johnson' },
    { memberId: '2', firstName: 'Bob', surname: 'Smith' },
    { memberId: '3', firstName: 'Charlie', surname: 'Lee' },
    { memberId: '4', firstName: 'Charlie', surname: 'Lee' },
  ];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-lg shadow-lg w-[400px] p-5 relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#217093] font-bold text-[16px] font-Figtree">
            ADD TASK
          </h2>
          <div className="flex justify-between">
            <div className="text-[#217093] font-Regular text-[16px] font-Figtree">
              T00034
            </div>
            <Image
              onClick={onClose}
              src={images.iconModalCancel}
              alt="cancel icon"
              width={12}
              height={12}
              className="ml-3 object-contain"
            />
          </div>
        </div>

        {/* Description */}
        <div className="mt-4">
          <label
            htmlFor="notes"
            className="font-Medium text-[13px] text-[#000000] font-Figtree "
          >
            Description
          </label>
          <textarea
            id="notes"
            rows={4}
            placeholder="Add description"
            // {...register('notes', sanitizeHtmlTags())}
            className="w-full border border-white rounded px-4 py-2 text-[13px] text-black bg-[#F3F3F3] font-normal font-Figtree focus:outline-none"
          />
          {/* {errors.notes && (
            <p className="text-red-600 text-[12px]">{errors.notes.message}</p>
          )} */}
        </div>
        <div className="text-[11px] text-[#217093] font-Figtree font-medium  flex justify-between">
          <span>Max 1000 characters</span>
          <span>Count 0</span>
        </div>
        {/* Billable Hours */}
        <div className="mt-2">
          <label
            htmlFor="hourlyRate"
            className="font-Medium text-[13px] text-[#000000] font-Figtree "
          >
            Billable Hours
          </label>
          <div className="relative">
            <select
              id="hourlyRate"
              // {...register('hourlyRate', ValidationSchema.hourlyRate)}
              value={hours}
              onChange={(e) => {
                setHours(e.target.value);
                // setValue('hourlyRate', e.target.value);
              }}
              className="appearance-none mt-1 w-full rounded px-3 py-2 focus:outline-none text-[13px] bg-[#F3F3F3] text-black font-Figtree font-normal cursor-pointer"
              style={{
                fontSize: '13px',
                fontWeight: 400,
                fontFamily:
                  'Figtree, -apple-system, Roboto, Helvetica, sans-serif',
              }}
            >
              <option value="">Select Hours</option>
              {/* <option value="100">100</option>
                             <option value="500">500</option>
                             <option value="1000">1000</option> */}

              {hourlyRateOptions.map((val) => {
                return (
                  <option key={val?._id} value={val?.value}>
                    {val?.value}
                  </option>
                );
              })}
            </select>

            {/* Custom Arrow */}
            <div className="absolute right-3 top-5 transform -translate-y-1/2 pointer-events-none">
              <Image
                src={images.iconhourdropdown}
                alt="cancel icon"
                width={11}
                height={9}
                className="ml-3 object-contain"
              />
            </div>
          </div>

          {/* {errors.hourlyRate && (
            <p className="text-red-600 text-[12px]">
              {errors.hourlyRate.message}
            </p>
          )} */}
        </div>
        {/* Assign To */}
        <div className="mb-4 mt-2">
          <label className="font-Medium text-[13px] text-[#000000] font-Figtree ">
            Assign to
          </label>
          <div className="grid grid-cols-2 gap-3">
            {teamMembers.map((member, i) => {
              const isChecked = selectedMembers.includes(member.memberId); // use unique id

              return (
                <div
                  key={member.memberId}
                  className="flex items-center gap-2 bg-[#F3F3F3] rounded px-3 py-2"
                >
                  <input
                    type="checkbox"
                    id={`person${i}`}
                    checked={isChecked}
                    onChange={() => {
                      setSelectedMembers(
                        (prev) =>
                          isChecked
                            ? prev.filter((id) => id !== member.memberId) // uncheck
                            : [...prev, member.memberId] // check
                      );
                    }}
                  />
                  <label
                    htmlFor={`person${i}`}
                    className="font-medium text-[13px] text-[#000000] font-Figtree cursor-pointer"
                  >
                    {member.firstName} {member.surname}
                  </label>
                </div>
              );
            })}
          </div>
          {teamMembers.length === 0 && (
            <p className="text-[13px] text-gray-500">
              No team members available, please add some.
            </p>
          )}
        </div>

        <div className="my-4 bg-[#217093] W-[400px] h-[4px] rounded" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* APPROVAL */}
          <div>
            <label className="block text-[13px] font-medium text-[#000000] mb-2 font-figtree">
              APPROVAL
            </label>

            <input
              type="text"
              className="w-full h-[38px] bg-[#F3F3F3] rounded  px-3 font-normal text-[13px] text-black font-figtree"
              placeholder="00000"
              value="Internal"
            />
          </div>

          {/* ESTIMATE */}
          <div>
            <label className="block text-[13px] font-medium text-[#000000] mb-2 font-figtree">
              ESTIMATE
            </label>
            <div className="relative">
              <input
                type="text"
                className="w-full h-[38px] bg-[#F3F3F3] rounded  font-normal px-3 pl-9 text-[13px] text-black font-figtree"
                placeholder="00000"
                value="2450"
              />
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[13px] font-bold text-black font-figtree">
                CE
              </span>
            </div>
          </div>

          {/* INVOICE */}
          <div>
            <label className="block text-[13px] font-medium text-[#000000] mb-2 font-figtree">
              INVOICE
            </label>
            <div className="relative">
              <input
                type="text"
                className="w-full h-[38px] bg-[#F3F3F3] font-normal rounded  px-3 pl-8 text-[13px] text-black font-figtree"
                placeholder="00000"
                value="1800"
              />
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[13px] font-bold text-black font-figtree">
                IN
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md border border-gray-300 text-gray-700 text-sm"
          >
            CANCEL
          </button>
          <button className="px-4 py-2 rounded-md bg-blue-600 text-white text-sm">
            SAVE TASK
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddTaskModal;
