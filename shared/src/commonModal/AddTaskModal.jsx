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
import {
  addNewTask,
  fetchTaskDetails,
  updateAdminTask,
} from '../services/APIClient';
import { STATUS_CODES } from '../utils/statusCode';
import { STATUS_MSG } from '../utils/statusMsg';
import { UserContext } from '../Context/UserContext';
import { fetchSettings as fetchSettingsAPI } from '../services/APIClient';
import { toast } from 'react-toastify';
import Toster from '../utils/Toaster';

const AddTaskModal = ({
  onClose,
  teamMembers,
  projectId,
  estimate,
  invoice,
  approvalTypeId,
  onSuccess,
  selectedTask,
}) => {
  const { setIsLoading } = useContext(UserContext);
  const taskId = selectedTask?.taskId || null;
  // const [descriptionCount, setDescriptionCount] = useState(0);
  const [hours, setHours] = useState('');
  const [approvalId, setApprovalId] = useState('');
  const [approvalTypesList, setApprovalTypesList] = useState([]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    clearErrors,
    formState: { errors },
  } = useForm({
    defaultValues: {
      billableHours: '',
      teamMembers: [],
      description: '',
      estimate: '',
      invoice: '',
      taskStatus: '',
    },
  });

  const modalRef = useRef(null);
  const description = watch('description') || '';
  const [descriptionCount, setDescriptionCount] = useState(description.length);
  // const [descriptionCount, setDescriptionCount] = useState(0);

  useEffect(() => {
    setDescriptionCount(description.length);
  }, [description]);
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

  // function for handle add task api
  const onSubmit = async (data) => {
    try {
      setIsLoading(true);
      const formData = new FormData();

      // formData.append("",selectedTask?.taskId)
      formData.append('projectId', projectId);
      formData.append('description', data.description);
      formData.append('billableHours', data.billableHours);

      if (Array.isArray(data.teamMembers)) {
        const assigneesString = data.teamMembers.join(',');
        formData.append('assignees', assigneesString);
      }

      formData.append('approvalTypeId', data.approval);
      if (data?.estimate) {
        formData.append('estimate', data.estimate);
      }
      if (data?.invoice) {
        formData.append('invoice', data.invoice);
      }
      for (const [key, value] of formData.entries()) {
      }

      // const response = await addNewTask(formData);

      // if (response?.code === STATUS_CODES.SUCCESS) {
      //   Toster('New task added successfully!', 'success');
      //   onSuccess?.();
      //   onClose();
      // } else {
      //   response?.code && Toster(STATUS_MSG[response.code]);
      // }

      let response;

      if (selectedTask?.taskId) {
        response = await updateAdminTask(selectedTask?.taskId, formData);
      } else {
        response = await addNewTask(formData);
      }

      if (response?.code === STATUS_CODES.SUCCESS) {
        Toster(
          selectedTask?.taskId
            ? 'Task updated successfully!'
            : 'New task added successfully!',
          'success'
        );
        onSuccess?.();
        onClose();
      } else {
        response?.code && Toster(STATUS_MSG[response.code]);
      }
    } catch (error) {
      console.error('Error adding new task:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // const [selectedMembers, setSelectedMembers] = useState([]);
  const hourlyRateOptions = Array.from({ length: 150 }, (_, i) => ({
    _id: String(i + 1),
    value: String(i + 1),
  }));
  const billableHourOptions = hourlyRateOptions.map((val) => ({
    label: val?.value,
    value: val?.value,
  }));

  const descriptionRegister = register(
    'description',
    ValidationSchema.description
  );

  const fetchApprovalTypes = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await fetchSettingsAPI();
      const data = response?.data?.data;
      if (response?.data?.code === STATUS_CODES.SUCCESS) {
        setApprovalTypesList(data.approvalTypes);
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    } finally {
      setIsLoading(false);
    }
  }, [setIsLoading]);

  useEffect(() => {
    fetchApprovalTypes();
  }, [fetchApprovalTypes]);

  useEffect(() => {
    if (estimate) {
      setValue('estimate', estimate);
    }
    if (invoice) {
      setValue('invoice', invoice);
    }
  }, []);
  // function for show prefill these fields
  // useEffect(() => {
  //   if (estimate) {
  //     setValue('estimate', estimate);
  //   }
  //   if (invoice) {
  //     setValue('invoice', invoice);
  //   }
  // }, []);

  useEffect(() => {
    if (approvalTypesList.length && approvalTypeId) {
      // Prefill the default selected approval
      const found = approvalTypesList.find(
        (type) => type._id === approvalTypeId
      );

      if (found && !taskId) {
        setApprovalId(found._id);
        setValue('approval', found._id);
      }
    }
  }, [approvalTypesList]);

  // add task details api
  const fetchAdminTaskDetails = useCallback(async () => {
    if (!taskId) return;
    try {
      setIsLoading(true);
      const response = await fetchTaskDetails(taskId);
      if (response?.status === STATUS_CODES.SUCCESS) {
        const taskData = response?.data?.data;

        if (taskData) {
          setValue('description', taskData.description || '');
          setValue('estimate', taskData.estimate || '');
          setValue('invoice', taskData.invoice || '');
          setValue('taskStatus', taskData.taskStatus || '');
          setValue('billableHours', taskData.billableHours ?? '');
          setHours(taskData.billableHours ?? '');
          setValue('teamMembers', taskData.assignees || []);
          setValue('approval', taskData.approvalTypeId);
          setApprovalId(taskData.approvalTypeId);
        }
      } else {
        response?.code && toast.error(STATUS_MSG[response.code]);
      }
    } catch (error) {
      console.error('Error fetching task details', error);
    } finally {
      setIsLoading(false);
    }
  }, [taskId, setIsLoading]);

  useEffect(() => {
    if (taskId) {
      fetchAdminTaskDetails(taskId);
    }
  }, [taskId, approvalTypeId]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <form
        ref={modalRef}
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-md max-h-[90vh] overflow-y-auto mx-2 sm:mx-4 bg-white rounded-lg shadow-lg w-[400px] p-5 relative"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#217093] font-bold text-[16px] font-Figtree">
            {selectedTask?.taskId ? 'EDIT TASK' : 'ADD TASK'}
          </h2>

          <div className="flex justify-between">
            <div className="text-[#217093] font-Regular text-[16px] font-Figtree">
              {selectedTask?.taskNumber}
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
            id="description"
            rows={4}
            maxLength={1000}
            placeholder="Add description"
            {...descriptionRegister}
            // onChange={(e) => {
            //   setDescriptionCount(e.target.value.length);
            //   setValue('description', e.target.value, { shouldValidate: true });
            // }}

            onChange={(e) => {
              const value = e.target.value.replace(/^\s+/, ''); // Remove leading spaces
              setDescriptionCount(value.length);
              setValue('description', value, { shouldValidate: true });
            }}
            className="w-full border border-white rounded px-4 py-2 text-[13px] text-black bg-[#F3F3F3] font-normal font-Figtree focus:outline-none"
          />
          {errors.description && (
            <p className="text-red-600 text-[12px]">
              {errors.description.message}
            </p>
          )}
        </div>
        <div className="text-[11px] text-[#217093] font-Figtree font-medium  flex justify-between">
          <span>Max 1000 characters</span>
          <span>Count {descriptionCount}</span>
        </div>

        {/* Billable Hours */}
        <div className="mt-2">
          <label
            htmlFor="billableHours"
            className="font-Medium text-[13px] text-[#000000] font-Figtree "
          >
            Billable Hours
          </label>

          {/* <input
            type="number"
            id="billableHours"
            {...register('billableHours', ValidationSchema.billableHours)}
            className="w-full h-[38px] bg-[#F3F3F3] rounded px-2 font-normal text-[13px] text-black font-figtree focus:outline-none focus:ring-0"
            placeholder="Enter hours"
            value={hours}
            onChange={(e) => {
              setHours(e.target.value);
              setValue('billableHours', e.target.value, {
                shouldValidate: true,
              });
              clearErrors('billableHours');
            }}
          />
          {errors.billableHours && (
            <p className="text-red-600 text-[12px] mt-1">
              {errors.billableHours.message}
            </p>
          )} */}

          <div className="relative">
            <select
              id="billableHours"
              aria-label="Target Hours"
              className="w-full h-[38px] bg-[#F3F3F3] text-[13px] font-normal text-black rounded-[4px] px-[12px] appearance-none outline-none pr-8 cursor-pointer font-[HelveticaNeue, -apple-system, Roboto, Helvetica, sans-serif]"
              {...register('billableHours', {
                required: 'Target hours is required',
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
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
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
        {/* Assign To */}
        <div className="mt-2">
          <label className="font-Medium text-[13px] text-[#000000] font-Figtree ">
            Assign to
          </label>
          <div className="grid grid-cols-2 gap-3">
            {teamMembers && teamMembers.length > 0 ? (
              teamMembers.map((member, i) => {
                const isChecked = watch('teamMembers')?.includes(
                  member.memberId
                );
                return (
                  <div
                    key={member.memberId}
                    className="flex items-center space-x-3 bg-[#F3F3F3] rounded px-3 py-2 mb-2 cursor-pointer"
                    onClick={() => {
                      let newValue = watch('teamMembers') || [];
                      if (isChecked) {
                        newValue = newValue.filter(
                          (v) => v !== member.memberId
                        );
                      } else {
                        newValue = [...newValue, member.memberId];
                      }
                      setValue('teamMembers', newValue, {
                        shouldValidate: true,
                      });
                      clearErrors('teamMembers'); // Clear error when user interacts
                    }}
                  >
                    <input
                      type="checkbox"
                      value={member.memberId}
                      {...register('teamMembers', {
                        validate: (value) =>
                          (Array.isArray(value) ? value.length > 0 : !!value) ||
                          'At least one team member is required',
                      })}
                      checked={isChecked}
                      onClick={(e) => e.stopPropagation()}
                      readOnly
                      className="cursor-pointer"
                    />
                    <span className="text-[13px] text-black font-figtree">
                      {member.name}
                    </span>
                  </div>
                );
              })
            ) : (
              <span className="text-gray-500 text-xs">
                No team members found.
              </span>
            )}
          </div>
        </div>
        {errors.teamMembers && (
          <p className="text-red-600 text-[12px]">
            {errors.teamMembers.message}
          </p>
        )}
        <div className="my-4 bg-[#217093] W-[400px] h-[4px] rounded" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* APPROVAL */}
          <div>
            <label className="block text-[13px] font-medium text-[#000000] mb-2 font-figtree">
              APPROVAL
            </label>
            <div className="relative">
              <select
                {...register('approval', ValidationSchema.approval)}
                className="w-full h-[38px] bg-[#F3F3F3] rounded px-2 font-normal text-[13px] text-black font-figtree focus:outline-none focus:ring-0"
                value={approvalId}
                onChange={(e) => {
                  setApprovalId(e.target.value);
                  setValue('approval', e.target.value);
                  clearErrors('approval');
                }}
              >
                <option value="">Select</option>
                {approvalTypesList?.map((val) => (
                  <option key={val._id} value={val._id}>
                    {val.value}
                  </option>
                ))}
              </select>
            </div>
            {errors.approval && (
              <p className="text-red-600 text-[12px] mt-1">
                {errors.approval.message}
              </p>
            )}
          </div>

          {/* ESTIMATE */}
          <div>
            <label className="block text-[13px] font-medium text-[#000000] mb-2 font-figtree">
              ESTIMATE
            </label>
            <div className="relative">
              <input
                type="text"
                maxLength={5}
                // defaultValue="2450"
                {...register('estimate', ValidationSchema.estimate)}
                onChange={(e) => {
                  setValue('estimate', e.target.value, {
                    shouldValidate: true,
                  });
                  clearErrors('estimate');
                }}
                className="w-full h-[38px] bg-[#F3F3F3] rounded font-normal px-3 pl-9 text-[13px] text-black font-figtree focus:outline-none focus:ring-0"
                placeholder="00000"
              />
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[13px] font-bold text-black font-figtree">
                CE
              </span>
            </div>
            {errors.estimate && (
              <p className="text-red-600 text-[12px] mt-1">
                {errors.estimate.message}
              </p>
            )}
          </div>

          {/* INVOICE */}
          <div>
            <label className="block text-[13px] font-medium text-[#000000] mb-2 font-figtree">
              INVOICE
            </label>
            <div className="relative">
              <input
                type="text"
                maxLength={5}
                // defaultValue="1800"
                {...register('invoice', ValidationSchema.invoice)}
                onChange={(e) => {
                  setValue('invoice', e.target.value, { shouldValidate: true });
                  clearErrors('invoice');
                }}
                className="w-full h-[38px] bg-[#F3F3F3] font-normal rounded px-3 pl-8 text-[13px] text-black font-figtree focus:outline-none focus:ring-0"
                placeholder="00000"
              />
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[13px] font-bold text-black font-figtree">
                IN
              </span>
            </div>
            {errors.invoice && (
              <p className="text-red-600 text-[12px] mt-1">
                {errors.invoice.message}
              </p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-between items-center ">
          <button
            type="button"
            className="w-[109px] h-[39px] bg-[#F3F3F3] rounded text-[#000000] text-[14px] font-semibold font-figtree"
            onClick={onClose}
          >
            CANCEL
          </button>

          <button
            type="submit"
            className="w-[109px] h-[39px] bg-[#217093] rounded text-[#FFFFFF] text-[14px] font-semibold font-figtree "
          >
            SAVE TASK
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTaskModal;
