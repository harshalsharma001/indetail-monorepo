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
import { fetchTaskMembers, saveLogTime } from '../services/APIClient';
import { STATUS_CODES } from '../utils/statusCode';
import { STATUS_MSG } from '../utils/statusMsg';
import Toster from '../utils/Toaster';
import { Controller } from 'react-hook-form';
import FormDropdown from './FormDropdown';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import CommonButton from '../commonComponents/CommonButton';
import AntDatePicker from '../commonComponents/AntDatePicker';
import dayjs from 'dayjs';

const AddLogModal = ({
  onClose,
  projectId,
  selectedTask,
  onSuccess,
  logDefaultData,
  memberId,
  isMember,
  isShowMemberLog,
}) => {
  const [taskMembersList, setTaskMembersList] = useState([]);

  const {
    register,
    setValue,
    handleSubmit,
    control,
    formState: { errors },
    watch,
  } = useForm({
    defaultValues: {
      date: new Date(),
      MembersList: '',
    },
  });

  // useEffect(() => {
  //   if (taskMembersList?.length > 0) {
  //     setValue('MembersList', taskMembersList[0]._id);
  //   }
  // }, [taskMembersList, setValue]);

  useEffect(() => {
    if (taskMembersList?.length > 0) {
      // Only set default for ADD mode, not EDIT mode
      if (!logDefaultData?._id) {
        setValue('MembersList', taskMembersList[0]._id);
      }
    }
  }, [taskMembersList, setValue, logDefaultData]);

  const modalRef = useRef(null);
  const descriptionRegister = register(
    'description',
    ValidationSchema.descriptionLog
  );
  const taskId = selectedTask?.taskId || null;

  const [descriptionCount, setDescriptionCount] = useState(0);

  const description = watch('description') || '';

  const [selectedDate, setSelectedDate] = useState(new Date());

  const handleChange = (date) => {
    setSelectedDate(date);
    setValue('date', date); // store in react-hook-form
  };

  useEffect(() => {
    setDescriptionCount(description?.length);
  }, [description]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      const clickedInsideModal =
        modalRef.current && modalRef.current.contains(event.target);

      const clickedInsideDatePicker = event.target.closest(
        '.ant-picker-dropdown'
      );

      if (!clickedInsideModal && !clickedInsideDatePicker) {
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

  const { setIsLoading } = useContext(UserContext);

  const callFetchTaskMembers = useCallback(
    async (taskId) => {
      try {
        setIsLoading(true);
        const response = await fetchTaskMembers(taskId);
        const data = response?.data;
        if (response?.code === STATUS_CODES.SUCCESS) {
          setTaskMembersList(data.taskMembersList);
        }
      } catch (error) {
        console.error('Error fetching members:', error);
      } finally {
        setIsLoading(false);
      }
    },
    [setIsLoading]
  );
  useEffect(() => {
    if (isShowMemberLog && taskId) {
      callFetchTaskMembers(taskId);
    }
  }, [callFetchTaskMembers]);

  const onSubmit = async (data) => {
    try {
      setIsLoading(true);

      const formData = new FormData();
      if (logDefaultData?._id) {
        formData.append('logId', logDefaultData?._id);
      }
      formData.append('projectId', projectId);
      formData.append('taskId', taskId);

      const formattedDate = data.date
        ? new Date(data.date).toISOString().split('T')[0]
        : new Date().toISOString().split('T')[0];

      formData.append('date', formattedDate);

      // formData.append('date', data.date);
      formData.append('actualHours', data.loggedHours);
      formData.append('billableHours', data.billableHours);
      formData.append('note', data.description || '');
      if (!isMember) {
        if (isShowMemberLog) {
          formData.append('memberId', data.MembersList);
        } else {
          formData.append('memberId', memberId || '');
        }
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
    setValue('loggedHours', logDefaultData?.actualHours?.toString());
    setValue('billableHours', logDefaultData?.billableHours?.toString());
    setValue('description', logDefaultData?.note);

    if (logDefaultData?.date) {
      const savedDate = new Date(logDefaultData.date);
      setSelectedDate(savedDate);
      setValue('date', savedDate);
    }

    if (isShowMemberLog) {
      setValue('MembersList', logDefaultData?.creatorId);
    }
  }, []);

  const generateHoursOptionsForLog = () => {
    const options = [];
    for (let h = 0; h < 40; h++) {
      for (let m of [0, 15, 30, 45]) {
        if (h === 0 && m === 0) continue;

        const hour = h.toString().padStart(2, '0');
        const minute = m.toString().padStart(2, '0');

        options.push({
          value: `${hour}:${minute}`,
          label: `${hour}:${minute}`,
        });
      }
    }

    // Add the explicit last time value of '40:00'
    options.push({
      value: '40:00',
      label: '40:00',
    });
    return options;
  };

  const sumBillableHours = (timeLogs) => {
    // convert HH:MM → total minutes
    const toMinutes = (timeStr) => {
      const [h, m] = timeStr?.split(':')?.map(Number);
      return h * 60 + m;
    };

    // convert minutes → HH:MM
    const toHHMM = (minutes) => {
      const h = Math?.floor(minutes / 60)
        ?.toString()
        ?.padStart(2, '0');
      const m = (minutes % 60)?.toString()?.padStart(2, '0');
      return `${h}:${m}`;
    };

    const totalMinutes = timeLogs?.reduce(
      (sum, log) => sum + toMinutes(log?.billableHours),
      0
    );

    return toHHMM(totalMinutes);
  };

  const subtractHHMM = (time1, time2) => {
    const toMinutes = (timeStr) => {
      const [h, m] = timeStr?.split(':')?.map(Number);
      return h * 60 + m;
    };

    const toHHMM = (minutes) => {
      const h = Math?.floor(minutes / 60)
        ?.toString()
        ?.padStart(2, '0');
      const m = (minutes % 60)?.toString()?.padStart(2, '0');
      return `${h}:${m}`;
    };

    const diff = toMinutes(time1) - toMinutes(time2);

    return diff > 0 ? toHHMM(diff) : '00:00';
  };

  const billHrsIntask = selectedTask?.taskBillable;

  const totalBillHrsInLog = sumBillableHours(selectedTask?.timeLogs);

  const remaining = subtractHHMM(billHrsIntask, totalBillHrsInLog);

  const addHHMM = (time1, time2) => {
    const toMinutes = (timeStr) => {
      const [h, m] = timeStr?.split(':')?.map(Number);
      return h * 60 + m;
    };

    const toHHMM = (minutes) => {
      const h = Math.floor(minutes / 60)
        .toString()
        .padStart(2, '0');
      const m = (minutes % 60).toString().padStart(2, '0');
      return `${h}:${m}`;
    };

    const total = toMinutes(time1) + toMinutes(time2);
    return toHHMM(total);
  };

  const sumOfTotalTimePresentInEditCase = logDefaultData?.billableHours
    ? addHHMM(remaining, logDefaultData?.billableHours)
    : '';

  const generateHoursOptionsForBill = () => {
    const options = [];

    const timeUpto = logDefaultData?.billableHours
      ? sumOfTotalTimePresentInEditCase
      : remaining;

    const [rh, rm] = timeUpto?.split(':')?.map(Number);
    const remainingMinutes = rh * 60 + rm;

    // calculate max hours needed (round up to next full hour)
    const maxHours = Math.ceil(remainingMinutes / 60);

    for (let h = 0; h <= maxHours; h++) {
      for (let m of [0, 15, 30, 45]) {
        if (h === 0 && m === 0) continue; // skip 00:00

        const currentMinutes = h * 60 + m;

        // stop if current > timeUpto
        if (currentMinutes > remainingMinutes) return options;

        const hour = h.toString().padStart(2, '0');
        const minute = m.toString().padStart(2, '0');

        options.push({
          value: `${hour}:${minute}`,
          label: `${hour}:${minute}`,
        });
      }
    }

    return options;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <form
        ref={modalRef}
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white rounded-lg shadow-lg w-[400px] p-4 relative mx-2 sm:mx-4"
      >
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

        <div>
          <label className="block text-[12px] text-black mb-2 font-figtree">
            Date
          </label>
          <div className="w-full">
            {/* <DatePicker
              selected={selectedDate}
              onChange={handleChange}
              dateFormat="dd MMM yyyy"
              className="w-full h-[38px] bg-[#F3F3F3] rounded border-0 px-3 text-[13px] text-black font-helvetica cursor-pointer"
            /> */}

            <AntDatePicker
              picker="date"
              value={selectedDate ? dayjs(selectedDate) : null}
              onChange={(date) => {
                const jsDate = date ? new Date(date) : null;
                setSelectedDate(jsDate);
                setValue('date', jsDate);
              }}
              format="DD MMM YYYY"
              placeholder="Select Date"
              allowClear={false}
              unstyled
              className="custom-ant-picker w-full h-[38px] rounded border-0  text-[13px] text-black font-helvetica cursor-pointer"
            />
          </div>

          {errors.date && (
            <p className="text-red-500 text-xs mt-1">{errors.date.message}</p>
          )}
        </div>

        <div className="flex gap-2">
          <div className="w-full">
            <Controller
              name="loggedHours"
              control={control}
              rules={{ required: 'Logged hours is required' }}
              render={({ field }) => (
                <FormDropdown
                  label="Logged Hours"
                  placeholder="Select Hours"
                  options={generateHoursOptionsForLog()}
                  {...field}
                />
              )}
            />

            {errors.loggedHours && (
              <p className="text-red-500 text-xs mt-1">
                {errors.loggedHours.message}
              </p>
            )}
          </div>

          <div className="w-full">
            <Controller
              name="billableHours"
              control={control}
              rules={{ required: 'Billable hours is required' }}
              render={({ field }) => (
                <FormDropdown
                  label="Billable Hours"
                  placeholder="Select Hours"
                  options={generateHoursOptionsForBill()}
                  {...field}
                />
              )}
            />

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

        {isShowMemberLog && (
          <div className="w-full">
            <Controller
              name="MembersList"
              control={control}
              rules={{ required: 'Member is required' }}
              render={({ field }) => (
                <FormDropdown
                  label="Logged By"
                  // placeholder="Select Member"
                  // options={taskMembersList.map((val) => ({
                  //   value: val._id,
                  //   label: `${val.firstName} ${val.surname}`,
                  // }))}

                  options={taskMembersList.map((val) => ({
                    value: val._id,
                    label: `${val.firstName} ${val.surname}`,
                  }))}
                  value={field.value}
                  onChange={field.onChange}
                  {...field}
                />
              )}
            />

            {errors.MembersList && (
              <p className="text-red-500 text-xs mt-1">
                {errors.MembersList.message}
              </p>
            )}
          </div>
        )}

        {/* Buttons */}
        <div className="flex justify-between items-center mt-3">
          <CommonButton
            label="CANCEL"
            onClick={onClose}
            bgColor="bg-[#F3F3F3]"
            textColor="text-black"
            width="109px"
            height="39px"
          />

          <CommonButton
            label="LOG TIME"
            type="submit"
            bgColor="bg-[#217093]"
            textColor="text-white"
            width="109px"
            height="39px"
          />
        </div>
      </form>
    </div>
  );
};

export default AddLogModal;
