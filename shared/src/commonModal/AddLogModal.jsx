'use client';

import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { images } from '../utils/Images';
import Image from 'next/image';
import { useForm } from 'react-hook-form';
import { ValidationSchema } from '../utils/ValidationSchema';
import { UserContext } from '../Context/UserContext';
import { saveLogTime } from '../services/APIClient';
import { STATUS_CODES } from '../utils/statusCode';
import { STATUS_MSG } from '../utils/statusMsg';
import Toster from '../utils/Toaster';
import { formatToYYYYMMDD } from '../commonFunction/CommonFunction';

const AddLogModal = ({
  onClose,
  projectId,
  selectedTask,
  onSuccess,
  logDefaultData,
  memberId,
  isMember,
}) => {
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
    ValidationSchema.descriptionLog
  );
  const taskId = selectedTask?.taskId || null;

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

  const [isBillableHours, setIsBillableHours] = useState('');
  const [isLoggedHours, setIsLoggedHours] = useState('');

  const { setIsLoading } = useContext(UserContext);

  const onSubmit = async (data) => {
    try {
      setIsLoading(true);

      const formData = new FormData();
      if (logDefaultData?._id) {
        formData.append('logId', logDefaultData?._id);
      }
      formData.append('projectId', projectId);
      formData.append('taskId', taskId);
      formData.append('date', data.date);
      formData.append('actualHours', data.loggedHours);
      formData.append('billableHours', data.billableHours);
      formData.append('note', data.description || '');
      if (!isMember) {
        formData.append('memberId', memberId || '');
      }

      const response = await saveLogTime(formData, isMember);

      if (response?.code === STATUS_CODES.SUCCESS) {
        if (logDefaultData?._id) {
          Toster('Log time updated successfully!', 'success');
        } else {
          Toster('Log time added successfully!', 'success');
        }

        onSuccess?.();
        onClose();
      } else {
        response?.code && Toster(STATUS_MSG[response.code]);
      }

      setIsLoading(false);
    } catch (error) {
      console.error('Error adding log Time:', error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setValue('loggedHours', logDefaultData?.actualHours);
    setValue('billableHours', logDefaultData?.billableHours);
    setValue('description', logDefaultData?.note);
    setValue('date', formatToYYYYMMDD(logDefaultData?.date));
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
            onClick={(e) => e.target.showPicker && e.target.showPicker()}
            className="w-full h-[38px] bg-[#F3F3F3] rounded border-0 px-3 text-[13px] text-black font-helvetica cursor-pointer"
          />
          {errors.date && (
            <p className="text-red-500 text-xs mt-1">{errors.date.message}</p>
          )}
        </div>

        {/* Logged + Billable Hours */}
        <div className="flex gap-2">
          <div className="mt-2 w-full">
            <label
              htmlFor="billableHours"
              className="font-Medium text-[13px] text-[#000000] font-Figtree "
            >
              Logged Hours
            </label>

            <div className="relative">
              <select
                id="loggedHours"
                aria-label="Target Hours"
                className="w-full h-[38px] bg-[#F3F3F3] rounded px-2 font-normal text-[13px] text-black font-figtree focus:outline-none focus:ring-0"
                {...register('loggedHours', {
                  required: 'Logged hours is required',
                })}
              >
                <option value="">Select Hours</option>
                {Array.from({ length: 150 }, (_, i) => i + 1).map((hour) => (
                  <option key={hour} value={hour}>
                    {hour} {hour > 1 ? 'hours' : 'hour'}
                  </option>
                ))}
              </select>
              {/* Custom Arrow */}
              <div className="absolute w-[29px] bg-[#F3F3F3] right-[2px] top-1/2 transform -translate-y-1/2 pointer-events-none">
                <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M5.25 9L0 0L10.5 0L5.25 9Z"
                    fill="#D1D1D1"
                  />
                </svg>
              </div>
            </div>

            {errors.loggedHours && (
              <p className="text-red-500 text-xs mt-1">
                {errors.loggedHours.message}
              </p>
            )}
          </div>
          <div className="mt-2 w-full">
            <label
              htmlFor="billableHours"
              className="font-Medium text-[13px] text-[#000000] font-Figtree "
            >
              Billable Hours
            </label>

            <div className="relative">
              <select
                id="billableHours"
                aria-label="Target Hours"
                className="w-full h-[38px] bg-[#F3F3F3] rounded px-2 font-normal text-[13px] text-black font-figtree focus:outline-none focus:ring-0"
                {...register('billableHours', {
                  required: 'Billable hours is required',
                })}
              >
                <option value="">Select Hours</option>
                {Array.from({ length: 150 }, (_, i) => i + 1).map((hour) => (
                  <option key={hour} value={hour}>
                    {hour} {hour > 1 ? 'hours' : 'hour'}
                  </option>
                ))}
              </select>
              {/* Custom Arrow */}
              <div className="absolute w-[29px] bg-[#F3F3F3] right-[2px] top-1/2 transform -translate-y-1/2 pointer-events-none">
                <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M5.25 9L0 0L10.5 0L5.25 9Z"
                    fill="#D1D1D1"
                  />
                </svg>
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
        {errors.description && (
          <p className="text-red-600 text-[12px]">
            {errors.description.message}
          </p>
        )}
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
