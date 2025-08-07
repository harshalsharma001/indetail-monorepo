'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { images } from '../utils/Images';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { ValidationSchema } from '../utils/ValidationSchema';

const AddLogModal = ({ onClose }) => {
  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
    clearErrors,
    watch,
  } = useForm();
  const modalRef = useRef(null);
  const descriptionRegister = register(
    'description',
    ValidationSchema.description
  );
  const [descriptionCount, setDescriptionCount] = useState(0);
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [onClose]);
   useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);
  const hourlyRateOptions = [
    { _id: '1', value: '1' },
    { _id: '2', value: '2' },
    { _id: '3', value: '3' },
    { _id: '4', value: '4' },
    { _id: '5', value: '5' },
    { _id: '6', value: '6' },
  ];

  const onSubmit = (data) => {
    console.log('Submitted data:', data);
    onClose();
  };
  const saveLogTimeCall = useCallback(async (values) => {
    try {
      setIsLoading(true);

      const formData = new FormData();
      formData.append('description', values.description);
      formData.append('billableHours', values.billableHours);
      formData.append('assignees', values.teamMembers);
      formData.append('approvalTypeId', values.approvalTypeId);

      const response = await addNewTask(formData);

      if (response?.code === STATUS_CODES.SUCCESS) {
        toast.success('New task added successfully!');
      } else {
        response?.code && toast.error(STATUS_MSG[response.code]);
      }

      setIsLoading(false);
    } catch (error) {
      console.error('Error adding new task:', error);
      setIsLoading(false);
    }
  }, []);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <form
        ref={modalRef}
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white rounded-lg shadow-lg w-[400px] p-4 relative mx-2 sm:mx-4"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#217093] font-bold text-[16px] font-Figtree">
            LOG TIME
          </h2>
          <Image
            onClick={onClose}
            src={images.iconModalCancel}
            alt="cancel icon"
            width={12}
            height={12}
            className="ml-3 object-contain cursor-pointer"
          />
        </div>

        {/* Date Field */}
        <div>
          <label className="block text-[12px] text-black mb-2 font-figtree">
            Date
          </label>
          <input
            type="date"
            {...register('date', {
              required: 'Date is required',
            })}
            className="w-full h-[38px] bg-[#F3F3F3] rounded border-0 px-3 text-[13px] text-black font-helvetica cursor-pointer"
          />
          {errors.date && (
            <p className="text-red-500 text-xs mt-1">{errors.date.message}</p>
          )}
        </div>

        {/* Logged + Billable Hours */}
        <div className="flex gap-2">
          <div className="mt-2 flex-1">
            <label className="text-[13px] text-black font-Figtree">
              Logged Hours
            </label>
            <div className="relative">
              <select
                {...register('loggedHours', {
                  required: 'Logged hours is required',
                })}
                className="appearance-none mt-1 w-full rounded px-1 sm:px-3 py-2 text-[13px] bg-[#F3F3F3] text-black font-Figtree cursor-pointer"
              >
                <option value="">Select logged hours</option>
                {hourlyRateOptions.map((val) => (
                  <option key={val._id} value={val.value}>
                    {val.value}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-1 flex items-center justify-center top-5 ml-2 -translate-y-1/2 pointer-events-none">
                <Image
                  src={images.iconhourdropdown}
                  alt="arrow"
                  width={11}
                  height={9}
                  className="ml-3 object-contain"
                />
              </div>
            </div>
            {errors.loggedHours && (
              <p className="text-red-500 text-xs mt-1">
                {errors.loggedHours.message}
              </p>
            )}
          </div>

          <div className="mt-2 flex-1">
            <label className="text-[13px] text-black font-Figtree">
              Billable Hours
            </label>
            <div className="relative">
              <select
                {...register('billableHours', {
                  required: 'Billable hours is required',
                })}
                className="appearance-none mt-1 w-full rounded px-1 sm:px-3 py-2 text-[13px] bg-[#F3F3F3] text-black font-Figtree cursor-pointer"
              >
                <option value="">Select billable hours</option>
                {hourlyRateOptions.map((val) => (
                  <option key={val._id} value={val.value}>
                    {val.value}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-1 flex items-center justify-center top-5 ml-2 -translate-y-1/2 pointer-events-none">
                <Image
                  src={images.iconhourdropdown}
                  alt="arrow"
                  width={11}
                  height={9}
                  className="ml-3 object-contain"
                />
              </div>
            </div>
            {errors.billableHours && (
              <p className="text-red-500 text-xs mt-1">
                {errors.billableHours.message}
              </p>
            )}
          </div>
        </div>

        {/* Notes */}
        <div className="mt-2">
          <label
            htmlFor="notes"
            className="text-[13px] text-black font-Figtree"
          >
            Optional Note
          </label>
          <textarea
            id="notes"
            rows={4}
            {...descriptionRegister}
            onChange={(e) => {
              setDescriptionCount(e.target.value.length);
              setValue('description', e.target.value, { shouldValidate: true });
            }}
            placeholder="Add optional note"
            className="w-full border border-white rounded px-4 py-2 text-[13px] text-black bg-[#F3F3F3] font-Figtree focus:outline-none"
          />
        </div>

        <div className="text-[11px] text-[#217093] font-Figtree font-medium  flex justify-between">
          <span>Max 800 characters</span>
          <span>Count {descriptionCount}</span>
        </div>
        {/* Buttons */}
        <div className="flex justify-between items-center mt-3">
          <button
            type="button"
            className="w-[109px] h-[39px] bg-[#F3F3F3] rounded text-black text-[14px] font-semibold font-figtree"
            onClick={onClose}
          >
            CANCEL
          </button>
          <button
            type="submit" // 🔧 Changed to submit so handleSubmit triggers
            className="w-[109px] h-[39px] bg-[#217093] rounded text-white text-[14px] font-semibold font-figtree"
          >
            LOG TIME
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddLogModal;
