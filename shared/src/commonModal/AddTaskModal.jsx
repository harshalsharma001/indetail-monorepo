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
import { Controller } from 'react-hook-form';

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
import FormDropdown from './FormDropdown';

const AddTaskModal = ({
  onClose,
  teamMembers,
  projectId,
  estimate,
  invoice,
  approvalTypeId,
  onSuccess,
  selectedTask,
  isMember,
  tasks,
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
    control,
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

      let response;

      if (selectedTask?.taskId) {
        response = await updateAdminTask(
          selectedTask?.taskId,
          formData,
          isMember
        );
      } else {
        response = await addNewTask(formData, isMember);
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
      console.log('Error adding new task:', error);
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
      const response = await fetchSettingsAPI(false);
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

  // useEffect(() => {
  //   if (estimate) {
  //     setValue('estimate', estimate);
  //   }
  //   if (invoice) {
  //     setValue('invoice', invoice);
  //   }
  // }, []);

  // add task details api
  const fetchAdminTaskDetails = useCallback(async () => {
    if (!taskId) return;
    try {
      setIsLoading(true);
      const response = await fetchTaskDetails(taskId, isMember);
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

  const generateHoursOptions = () => {
    const options = [];
    for (let h = 0; h < 40; h++) {
      for (let m of [0, 15, 30, 45]) {
        // skip 00:00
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
              className="ml-3 object-contain cursor-pointer"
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
        <div className="w-full">
          <Controller
            name="billableHours"
            control={control}
            rules={{ required: 'Billable hours is required' }}
            render={({ field }) => (
              <FormDropdown
                label="Billable Hours"
                placeholder="Select Hours"
                options={generateHoursOptions()}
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
        {/* Assign To */}
        <div className="mt-2">
          <label className="font-Medium text-[13px] text-[#000000] font-Figtree ">
            Assign to
          </label>
          <div className="grid grid-cols-2 gap-3">
            {teamMembers && teamMembers.length > 0 ? (
              teamMembers.map((member) => {
                if (!taskId && member.isDeleted) {
                  return null;
                }

                let memberName = member.name;

                if (taskId && member.isDeleted) {
                  const assignedMembers = watch('teamMembers') || [];
                  if (assignedMembers.includes(member.memberId)) {
                    memberName = '--';
                  } else {
                    return null;
                  }
                }

                const isChecked = watch('teamMembers')?.includes(
                  member.memberId
                );

                const toggleMember = () => {
                  let current = watch('teamMembers') || [];
                  let updated = isChecked
                    ? current.filter((v) => v !== member.memberId)
                    : [...current, member.memberId];

                  setValue('teamMembers', updated, { shouldValidate: true });
                  clearErrors('teamMembers');
                };

                return (
                  <div
                    key={member.memberId}
                    className="flex items-center space-x-3 bg-[#F3F3F3] rounded px-3 py-2 mb-2 cursor-pointer"
                    onClick={toggleMember}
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
                      {memberName}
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
          <div className="w-full mt-[-8px]">
            <Controller
              name="approval"
              control={control}
              rules={ValidationSchema.approval}
              render={({ field }) => (
                <FormDropdown
                  label="APPROVAL"
                  placeholder="Select"
                  options={approvalTypesList.map((val) => ({
                    value: val._id,
                    label: val.value,
                  }))}
                  error={errors.approval?.message}
                  {...field}
                  mb="mb-[8px]"
                />
              )}
            />

            {/* {errors.approval && (
              <p className="text-red-600 text-[12px] mt-1">
                {errors.approval.message}
              </p>
            )} */}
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
                readOnly={
                  !selectedTask?.taskId ||
                  (selectedTask?.taskId &&
                    selectedTask?.taskStatus !== 'completed' &&
                    selectedTask?.taskStatus !== 'closed')
                }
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
