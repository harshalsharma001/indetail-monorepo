'use client';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useCallback, useContext, useEffect, useState } from 'react';
import {
  adminAddProject,
  deleteProject,
  fetchClientList,
  fetchMembersList,
  fetchProjectDetails,
  fetchSettings,
  updateProjectDetails,
  CommonLayout,
  DeleteConfirmationModal,
  cleanInputSpaces,
  STATUS_CODES,
  UserContext,
  Toster,
  ValidationSchema,
  CommonButton,
  AntDatePicker,
  CommonTextEditor,
} from '@in-detail/shared';
import dayjs from 'dayjs';
import 'antd/dist/reset.css';
import { useForm, Controller } from 'react-hook-form';

export default function AddProjects() {
  const router = useRouter();
  const pathname = usePathname();
  const { setIsLoading } = useContext(UserContext);
  const searchParams = useSearchParams();
  const projectId = searchParams.get('id');
  const [projectType, setProjectType] = useState('single');
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 6 }, (_, i) => currentYear + i);

  const months = [
    { title: 'Jan', value: 1 },
    { title: 'Feb', value: 2 },
    { title: 'Mar', value: 3 },
    { title: 'Apr', value: 4 },
    { title: 'May', value: 5 },
    { title: 'Jun', value: 6 },
    { title: 'Jul', value: 7 },
    { title: 'Aug', value: 8 },
    { title: 'Sep', value: 9 },
    { title: 'Oct', value: 10 },
    { title: 'Nov', value: 11 },
    { title: 'Dec', value: 12 },
  ];

  const [selectedData, setSelectedData] = useState(
    years.map((year) => ({
      year,
      months: [],
    }))
  );

  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [clientsList, setClientsList] = useState([]);
  const [hourlyRate, setHourlyRate] = useState([]);
  const [approvalType, setApprovalType] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);
  const [client, setClient] = useState('');
  const [rate, setRate] = useState('');
  const [approvalId, setSetApprovalId] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
  });

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    watch,
    control,
    formState: { errors, isSubmitted },
    reset,
    setError,
    clearErrors,
  } = useForm({
    defaultValues: {
      client: '',
      projectTitle: '',
      projectType: 'single',
      startDate: '',
      endDate: '',
      brief: '',
      hourlyRate: '',
      poNumber: '',
      approval: '',
      estimate: '',
      invoice: '',
      teamMembers: [],
      addTasks: true,
      clientView: true,
      active: true,
    },
  });

  const projectTypeWatch = watch('projectType');

  const getClientList = useCallback(async () => {
    try {
      let params = {
        status: '1',
        page: 0,
      };
      const response = await fetchClientList(params);
      if (
        response?.code === STATUS_CODES.SUCCESS &&
        Array.isArray(response?.data?.clientList)
      ) {
        setClientsList(response.data.clientList);
      } else {
        setClientsList([]);
      }
    } catch (error) {}
  }, []);

  const getSettingsRate = useCallback(async () => {
    try {
      const response = await fetchSettings(false);
      if (response?.data?.code === STATUS_CODES.SUCCESS) {
        setHourlyRate(response?.data?.data?.hourlyRate || []);
        setApprovalType(response?.data?.data?.approvalTypes || []);
      } else {
      }
    } catch (error) {}
  }, []);

  const getMembersList = useCallback(async () => {
    try {
      setIsLoading(true);

      let params = {
        status: '1',
        page: 0,
      };

      const response = await fetchMembersList(params);

      if (
        response?.code === STATUS_CODES.SUCCESS &&
        Array.isArray(response?.data?.memberList)
      ) {
        setTeamMembers(response?.data?.memberList);
      } else {
        setTeamMembers([]);
        response.code && toast.error(STATUS_MSG[response.code]);
      }
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    getClientList();
    getSettingsRate();
    getMembersList();
  }, []);

  useEffect(() => {
    const typeParam = searchParams.get('type');
    if (
      pathname === '/repeating-projects/add-projects-repeating-admin' ||
      typeParam === 'repeating'
    ) {
      setProjectType('repeating');
      setValue('projectType', 'repeating');
      setValue('startDate', '');
      setValue('endDate', '');
    }
  }, [pathname, searchParams]);

  const getProjectDetails = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await fetchProjectDetails(projectId);
      if (response?.code === STATUS_CODES.SUCCESS && response.data) {
        const data = response.data?.project;
        setValue('client', data.clientId || '');
        setClient(data.clientId || '');
        setValue('projectTitle', data.projectTitle);
        setValue('projectType', data.projectType);
        setProjectType(data.projectType);

        if (data.projectType == 'single') {
          setStartDate(data.startDate);
          setEndDate(data.deadlineDate);
          setValue('startDate', data.startDate);
          setValue('endDate', data.deadlineDate);
        } else {
          setSelectedData(
            data?.repeatingMonths?.map((val) => {
              return {
                year: val.year,
                months: val.months,
              };
            }) || []
          );
        }
        setValue('brief', data.brief);
        setValue('hourlyRate', data.defaultHourlyRate?.toString() || '');
        setRate(data.defaultHourlyRate?.toString() || '');
        setValue('poNumber', data.purchaseOrderNumber);
        setValue('approval', data?.approvalTypeId);
        setSetApprovalId(data?.approvalTypeId);
        setValue('estimate', data.estimate);
        setValue('invoice', data.invoice);
        setValue('teamMembers', data.teamMembers || []);
        setValue('addTasks', data.addTasks);
        setValue('clientView', data.clientView);
        setValue('active', data.isActive);
      }
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  }, [projectId, setValue]);

  useEffect(() => {
    if (projectId) {
      getProjectDetails();
    }
  }, [projectId]);

  // Handle form submit
  const onSubmit = async (data) => {
    try {
      setIsLoading(true);

      const formData = new FormData();
      formData.append('clientId', data.client);
      formData.append('projectTitle', data.projectTitle);
      formData.append('projectType', data.projectType);

      if (data.projectType == 'single') {
        formData.append('startDate', data.startDate);
        formData.append('deadlineDate', data.endDate);
      } else {
        const hasAtLeastOneMonth = selectedData.some(
          (item) => item.months.length > 0
        );

        if (!hasAtLeastOneMonth && projectType == 'repeating') {
          setError('repeatingMonths', {
            type: 'manual',
            message: 'Select at least one month.',
          });
          return;
        } else {
          clearErrors('repeatingMonths');
        }

        formData.append('repeatingMonths', JSON.stringify(selectedData));
      }

      formData.append('brief', data.brief);
      formData.append('defaultHourlyRate', data.hourlyRate);
      formData.append('purchaseOrderNumber', data.poNumber);
      formData.append('approvalTypeId', data.approval);
      data.estimate && formData.append('estimate', data.estimate);
      data.invoice && formData.append('invoice', data.invoice);
      formData.append('teamMembers', data.teamMembers);
      formData.append('addTasks', data.addTasks);
      formData.append('clientView', data.clientView);
      formData.append('isActive', data.active ? 1 : 0);

      const response = projectId
        ? await updateProjectDetails(projectId, formData)
        : await adminAddProject(formData);

      if (response?.code === STATUS_CODES.SUCCESS) {
        Toster(
          projectId
            ? 'Project updated successfully!'
            : 'Project added successfully!',
          'success'
        );
        if (data.projectType == 'single') {
          router.push('/projects/single-projects-admin');
        } else {
          router.push('/projects/repeating-projects-admin');
        }
      }
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteProject = async () => {
    try {
      setIsLoading(true);
      const response = await deleteProject(projectId);
      if (response?.code === STATUS_CODES.SUCCESS) {
        Toster('Project deleted successfully.', 'success');
        handleCloseModal();
        if (projectType == 'single') {
          router.push('/projects/single-projects-admin');
        } else {
          router.push('/projects/repeating-projects-admin');
        }
      }
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = () => {
    setDeleteModal({
      isOpen: true,
    });
  };

  const handleCloseModal = () => {
    setDeleteModal({
      isOpen: false,
    });
  };

  const handleConfirmDelete = () => {
    handleDeleteProject();
  };

  const isMonthSelected = (year, monthVal) => {
    const entry = selectedData.find((item) => item.year === year);
    return entry?.months?.includes(monthVal);
  };

  const toggleMonth = (monthValue) => {
    if (selectedYear === null) return;

    setSelectedData((prev) => {
      const yearIndex = prev.findIndex((item) => item.year === selectedYear);

      if (yearIndex > -1) {
        const yearEntry = { ...prev[yearIndex] };
        const isMonthSelected = yearEntry.months?.includes(monthValue);

        const updatedMonths = isMonthSelected
          ? yearEntry.months.filter((m) => m !== monthValue)
          : [...yearEntry.months, monthValue];

        const updatedYear = {
          ...yearEntry,
          months: updatedMonths.sort((a, b) => a - b),
        };
        const newData = [...prev];
        newData[yearIndex] = updatedYear;
        return newData;
      } else {
        return [...prev, { year: selectedYear, months: [monthValue] }];
      }
    });
    clearErrors('repeatingMonths');
  };

  useEffect(() => {
    const hasAtLeastOneMonth = selectedData.some(
      (item) => item?.months?.length > 0
    );

    if (!hasAtLeastOneMonth && isSubmitted && projectType == 'repeating') {
      setError('repeatingMonths', {
        type: 'manual',
        message: 'Select at least one month.',
      });
    } else {
      clearErrors('repeatingMonths');
    }
  }, [selectedData, isSubmitted, projectType]);

  const showProjectType = (type) => {
    if (projectId && projectType == type) {
      return true;
    }
    if (!projectId) {
      return true;
    }
  };

  return (
    <CommonLayout>
      <div className="mx-auto w-full">
        <div className="w-full top-[4.4rem] fixed z-40  bg-[var(--color-gray-soft)]" />
        <div className="flex w-full px-3 sm:px-8 ">
          {!projectId && (
            <div className="bg-[var(--color-white)] mt-5  sm:mt-4  w-full  flex justify-between items-center">
              <div
                className="sm:text-[28px] text-[20px] text-[var(--color-black)] font-helvetica"
                style={{ fontWeight: 400 }}
              >
                Add Project
              </div>
            </div>
          )}
        </div>
        <div className="bg-[#F5F5F5] rounded-md p-8 mx-8 shadow-sm mt-4 mb-8">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="md:max-w-[700px] w-full">
              <h3 className="text-[14px] font-bold text-[#217093] mb-4 font-figtree">
                PROJECT DETAILS
              </h3>

              {/* Client */}
              <div className="mb-6">
                <label className="block text-[13px] text-black mb-2 font-figtree">
                  Client
                </label>
                <div className="relative">
                  <select
                    className="w-full h-[38px] bg-[#E7E7E7] rounded border-0 px-3 text-[13px] text-black font-figtree appearance-none cursor-pointer"
                    {...register('client', { required: 'Client is required' })}
                    value={client}
                    onChange={(e) => {
                      setClient(e.target.value);
                      setValue('client', e.target.value);
                      clearErrors('client');
                    }}
                  >
                    <option value="">Select Client</option>
                    {clientsList.map((client) => {
                      return (
                        <option key={client?.clientId} value={client?.clientId}>
                          {client?.name}
                        </option>
                      );
                    })}
                  </select>
                  <svg
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 w-3 h-2 fill-[#D1D1D1] pointer-events-none"
                    viewBox="0 0 11 9"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M5.25 9L0 0L10.5 0L5.25 9Z"
                    />
                  </svg>
                </div>
                {errors.client && (
                  <span className="text-red-500 text-xs">
                    {errors.client.message}
                  </span>
                )}
              </div>

              {/* Project Title */}
              <div className="mb-6">
                <label className="block text-[13px] text-black mb-2 font-figtree">
                  Project Title
                </label>
                <input
                  type="text"
                  className="w-full h-[38px] bg-white rounded border-0 px-3 text-[13px] text-black font-figtree"
                  placeholder="Input Project Title"
                  {...register('projectTitle', {
                    ...ValidationSchema.projectTitle,
                  })}
                  onInput={cleanInputSpaces}
                />
                {errors.projectTitle && (
                  <span className="text-red-500 text-xs">
                    {errors.projectTitle.message}
                  </span>
                )}
              </div>

              {/* Project Type */}
              <div className="mb-6">
                <label className="block text-[13px] text-black mb-2 font-figtree">
                  Project Type
                </label>
                <div className="flex flex-wrap gap-y-3 gap-x-4 max-w-full md:max-w-[700px]">
                  {/* Single Project */}
                  {showProjectType('single') && (
                    <div
                      className={`flex items-center space-x-3 px-4 py-3 rounded border cursor-pointer w-full md:w-[calc(50%-8px)] ${
                        projectType === 'single'
                          ? 'border-[#269CCD] bg-white'
                          : 'border-[#D2D2D2] bg-white'
                      }`}
                      onClick={() => {
                        setProjectType('single');
                        setValue('projectType', 'single');
                        setValue('startDate', '');
                        setValue('endDate', '');
                      }}
                    >
                      <div
                        className={`w-3 h-3 rounded-full ${
                          projectType === 'single'
                            ? 'bg-[#269CCD]'
                            : 'border border-[#CECECE] bg-[#E7E7E7]'
                        } flex items-center justify-center`}
                      >
                        {projectType === 'single' && (
                          <div className="w-1 h-1 bg-white rounded-full"></div>
                        )}
                      </div>
                      <span className="text-[13px] text-black font-figtree">
                        Single Project
                      </span>
                    </div>
                  )}
                  {/* Repeating Project */}
                  {showProjectType('repeating') && (
                    <div
                      className={`flex items-center space-x-3 px-4 py-3 rounded border cursor-pointer w-full md:w-[calc(50%-8px)] ${
                        projectType === 'repeating'
                          ? 'border-[#269CCD] bg-white'
                          : 'border-[#D2D2D2] bg-white'
                      }`}
                      onClick={() => {
                        setProjectType('repeating');
                        setValue('projectType', 'repeating');
                        setValue('startDate', '');
                        setValue('endDate', '');
                      }}
                    >
                      <div
                        className={`w-3 h-3 rounded-full ${
                          projectType === 'repeating'
                            ? 'bg-[#269CCD]'
                            : 'border border-[#CECECE] bg-[#E7E7E7]'
                        } flex items-center justify-center`}
                      >
                        {projectType === 'repeating' && (
                          <div className="w-1 h-1 bg-white rounded-full"></div>
                        )}
                      </div>
                      <span className="text-[13px] text-black font-figtree">
                        Repeating Project
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Date Fields */}
              {projectType === 'single' && (
                // <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                //   {/* START DATE / MONTH */}
                //   <div>
                //     <label className="block text-[12px] text-black mb-2 font-figtree">
                //       {projectType === 'single' ? 'Start Date' : 'Start Month'}
                //     </label>
                //     <div className="relative">
                //       <AntDatePicker
                //         picker={projectType === 'single' ? 'date' : 'month'}
                //         value={startDate ? dayjs(startDate) : null}
                //         onChange={(date) => {
                //           if (!date) {
                //             setStartDate('');
                //             setValue('startDate', '');
                //             return;
                //           }

                //           const formattedForApi =
                //             projectType === 'single'
                //               ? dayjs(date).format('YYYY-MM-DD')
                //               : dayjs(date).format('YYYY-MM');

                //           setStartDate(formattedForApi);
                //           setValue('startDate', formattedForApi);
                //           clearErrors('startDate');
                //         }}
                //         unstyled
                //         className="w-full h-[38px] bg-white rounded border-0 px-3 text-[13px] text-black font-helvetica cursor-pointer"
                //         format={
                //           projectType === 'single'
                //             ? 'DD MMMM YYYY'
                //             : 'MMMM YYYY'
                //         }
                //         placeholder={
                //           projectType === 'single'
                //             ? 'Select Date'
                //             : 'Select Month'
                //         }
                //       />
                //     </div>
                //     {errors.startDate && (
                //       <span className="text-red-500 text-xs">
                //         {errors.startDate.message}
                //       </span>
                //     )}
                //   </div>

                //   {/* END DATE / MONTH */}
                //   <div>
                //     <label className="block text-[12px] text-black mb-2 font-figtree">
                //       {projectType === 'single' ? 'Deadline Date' : 'End Month'}
                //     </label>
                //     <AntDatePicker
                //       picker={projectType === 'single' ? 'date' : 'month'}
                //       value={endDate ? dayjs(endDate) : null}
                //       onChange={(date) => {
                //         if (!date) {
                //           setEndDate('');
                //           setValue('endDate', '');
                //           return;
                //         }

                //         const formattedForApi =
                //           projectType === 'single'
                //             ? dayjs(date).format('YYYY-MM-DD')
                //             : dayjs(date).format('YYYY-MM');

                //         setEndDate(formattedForApi);
                //         setValue('endDate', formattedForApi);
                //         clearErrors('endDate');
                //       }}
                //       unstyled
                //       className="w-full h-[38px] bg-white rounded border-0 px-3 text-[13px] text-black font-helvetica cursor-pointer"
                //       format={
                //         projectType === 'single' ? 'DD MMMM YYYY' : 'MMMM YYYY'
                //       }
                //       placeholder={
                //         projectType === 'single'
                //           ? 'Select Date'
                //           : 'Select Month'
                //       }
                //       disabledDate={(current) => {
                //         const start = getValues('startDate');
                //         if (!start) return false;
                //         const startDayjs = dayjs(start);
                //         return (
                //           current &&
                //           current.isBefore(
                //             startDayjs,
                //             projectType === 'single' ? 'day' : 'month'
                //           )
                //         );
                //       }}
                //     />
                //     {errors.endDate && (
                //       <span className="text-red-500 text-xs">
                //         {errors.endDate.message}
                //       </span>
                //     )}
                //   </div>
                // </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {/* START DATE / MONTH */}
                  <div>
                    <label className="block text-[12px] text-black mb-2 font-figtree">
                      {projectType === 'single' ? 'Start Date' : 'Start Month'}
                    </label>
                    <div className="relative">
                      <Controller
                        control={control}
                        name="startDate"
                        rules={{ required: 'Start date is required' }}
                        render={({ field }) => (
                          <AntDatePicker
                            picker={projectType === 'single' ? 'date' : 'month'}
                            value={field.value ? dayjs(field.value) : null}
                            onChange={(date) => {
                              if (!date) {
                                field.onChange('');
                                setStartDate('');
                                return;
                              }
                              const formattedForApi =
                                projectType === 'single'
                                  ? dayjs(date).format('YYYY-MM-DD')
                                  : dayjs(date).format('YYYY-MM');
                              field.onChange(formattedForApi);
                              setStartDate(formattedForApi);
                            }}
                            unstyled
                            className="w-full h-[38px] bg-white rounded border-0 px-3 text-[13px] text-black font-helvetica cursor-pointer"
                            format={
                              projectType === 'single'
                                ? 'DD MMMM YYYY'
                                : 'MMMM YYYY'
                            }
                            placeholder={
                              projectType === 'single'
                                ? 'Select Date'
                                : 'Select Month'
                            }
                          />
                        )}
                      />
                    </div>
                    {errors.startDate && (
                      <span className="text-red-500 text-xs">
                        {errors.startDate.message}
                      </span>
                    )}
                  </div>

                  {/* END DATE / MONTH */}
                  <div>
                    <label className="block text-[12px] text-black mb-2 font-figtree">
                      {projectType === 'single' ? 'Deadline Date' : 'End Month'}
                    </label>
                    <Controller
                      control={control}
                      name="endDate"
                      rules={{ required: 'Deadline date is required' }}
                      render={({ field }) => (
                        <AntDatePicker
                          picker={projectType === 'single' ? 'date' : 'month'}
                          value={field.value ? dayjs(field.value) : null}
                          onChange={(date) => {
                            if (!date) {
                              field.onChange('');
                              setEndDate('');
                              return;
                            }
                            const formattedForApi =
                              projectType === 'single'
                                ? dayjs(date).format('YYYY-MM-DD')
                                : dayjs(date).format('YYYY-MM');
                            field.onChange(formattedForApi);
                            setEndDate(formattedForApi);
                          }}
                          disabledDate={(current) => {
                            const start = getValues('startDate');
                            if (!start) return false;
                            const startDayjs = dayjs(start);
                            return (
                              current &&
                              current.isBefore(
                                startDayjs,
                                projectType === 'single' ? 'day' : 'month'
                              )
                            );
                          }}
                          unstyled
                          className="w-full h-[38px] bg-white rounded border-0 px-3 text-[13px] text-black font-helvetica cursor-pointer"
                          format={
                            projectType === 'single'
                              ? 'DD MMMM YYYY'
                              : 'MMMM YYYY'
                          }
                          placeholder={
                            projectType === 'single'
                              ? 'Select Date'
                              : 'Select Month'
                          }
                        />
                      )}
                    />
                    {errors.endDate && (
                      <span className="text-red-500 text-xs">
                        {errors.endDate.message}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Month Selection for Repeating Project */}
              {projectType === 'repeating' && (
                <div className="mb-6">
                  <div className="bg-[#E7E7E7] rounded p-4">
                    {/* Year Selector */}
                    <div className="flex items-center space-x-10 mb-4 flex-wrap">
                      {years.map((year) => (
                        <div
                          key={year}
                          className="flex flex-col items-end cursor-pointer justify-center"
                          onClick={() => setSelectedYear(year)}
                        >
                          <div
                            className={`text-[14px] px-1 ${
                              selectedYear === year
                                ? 'text-black'
                                : 'text-gray-500'
                            } font-bold font-figtree`}
                          >
                            {year}
                          </div>
                          <div
                            className={`h-[2px] mt-1 w-full ${
                              selectedYear === year
                                ? 'bg-[#217093]'
                                : 'bg-[#CECECE]'
                            }`}
                          ></div>
                        </div>
                      ))}
                    </div>

                    {/* Month Selector */}
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-2">
                      {months.map((month) => (
                        <div
                          key={month.value}
                          onClick={() => toggleMonth(month.value)}
                          className={`flex items-center justify-center px-3 py-1 text-sm font-medium text-center cursor-pointer rounded-md uppercase
            ${
              isMonthSelected(selectedYear, month.value)
                ? 'bg-[#269CCD] text-white'
                : 'bg-white text-black'
            }`}
                        >
                          {month.title}
                        </div>
                      ))}
                    </div>
                  </div>

                  {errors.repeatingMonths && (
                    <span className="text-red-500 text-xs">
                      {errors.repeatingMonths.message}
                    </span>
                  )}
                </div>
              )}

              {/* Brief */}
              {/* <div className="mb-8">
                <label className="block text-[13px] text-black mb-2 font-figtree">
                  Brief (Optional)
                </label>
                <textarea
                  className="w-full h-[126px] bg-white rounded border-0 p-3 text-[13px] text-black font-figtree resize-none"
                  placeholder="Add a Project Brief"
                  {...register('brief', {
                    ...ValidationSchema.brief,
                  })}
                  onInput={cleanInputSpaces}
                />
                {errors.brief && (
                  <span className="text-red-500 text-xs">
                    {errors.brief.message}
                  </span>
                )}
              </div> */}

              {/* Brief */}
              <div className="mb-8">
                <label className="block text-[13px] text-black mb-2 font-figtree">
                  Brief (Optional)
                </label>

                <CommonTextEditor
                  initialText={watch('brief') || ''}
                  onChange={(val) => setValue('brief', val)}
                  showActions={false}
                  showFileUpload={false}
                />

                {errors.brief && (
                  <span className="text-red-500 text-xs">
                    {errors.brief.message}
                  </span>
                )}
              </div>

              {/* Default Hourly Rate and PO Number */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-[13px] text-black mb-2 font-figtree">
                    Default Hourly Rate
                  </label>
                  <div className="relative">
                    <select
                      className="w-full h-[38px] bg-[#E7E7E7] rounded border-0 px-3 text-[13px] text-black font-helvetica appearance-none cursor-pointer"
                      {...register('hourlyRate', {
                        required: 'Hourly rate is required',
                      })}
                      value={rate}
                      onChange={(e) => {
                        setRate(e.target.value);
                        setValue('hourlyRate', e.target.value);
                        clearErrors('hourlyRate');
                      }}
                    >
                      <option value="">Select Rate</option>
                      {hourlyRate.map((val) => {
                        return (
                          <option key={val?._id} value={val?.value}>
                            {val?.value}
                          </option>
                        );
                      })}
                    </select>
                    <svg
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 w-3 h-2 fill-[#A7A7A7] pointer-events-none"
                      viewBox="0 0 11 9"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M5.25 9L0 0L10.5 0L5.25 9Z"
                      />
                    </svg>
                  </div>
                  {errors.hourlyRate && (
                    <span className="text-red-500 text-xs">
                      {errors.hourlyRate.message}
                    </span>
                  )}
                </div>
                <div>
                  <label className="block text-[13px] text-black mb-2 font-figtree">
                    Purchase Order Number (Optional)
                  </label>
                  <input
                    type="text"
                    className="w-full h-[38px] bg-[#E7E7E7] rounded border-0 px-3 text-[13px] text-black font-helvetica"
                    placeholder="Input PO Number (alphanumeric)"
                    {...register('poNumber', {
                      ...ValidationSchema.poNumber,
                    })}
                    onInput={cleanInputSpaces}
                  />
                  {errors.poNumber && (
                    <span className="text-red-500 text-xs">
                      {errors.poNumber.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div>
                  <label className="block text-[13px] text-black mb-2 font-figtree">
                    APPROVAL
                  </label>
                  <div className="relative">
                    <select
                      className="w-full h-[38px] bg-[#E7E7E7] rounded border-0 px-3 text-[13px] text-black font-figtree appearance-none cursor-pointer"
                      {...register('approval', {
                        required: 'Approval type is required',
                      })}
                      value={approvalId}
                      onChange={(e) => {
                        setSetApprovalId(e.target.value);
                        setValue('approval', e.target.value);
                        clearErrors('approval');
                      }}
                    >
                      <option value="">Select Option</option>

                      {approvalType.map((val) => {
                        return (
                          <option key={val?._id} value={val?._id}>
                            {val?.value}
                          </option>
                        );
                      })}
                    </select>
                    <svg
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 w-3 h-2 fill-[#A7A7A7] pointer-events-none"
                      viewBox="0 0 11 9"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M5.25 9L0 0L10.5 0L5.25 9Z"
                      />
                    </svg>
                  </div>
                  {errors.approval && (
                    <span className="text-red-500 text-xs">
                      {errors.approval.message}
                    </span>
                  )}
                </div>
                <div>
                  <label className="block text-[13px] text-black mb-2 font-figtree">
                    ESTIMATE
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      className="w-full h-[38px] bg-[#E7E7E7] rounded border-0 px-3 pl-9 text-[13px] text-black font-figtree"
                      placeholder="00000"
                      {...register('estimate', {
                        minLength: {
                          value: 5,
                          message: 'Estimate must be a 5-digit number',
                        },
                      })}
                      onInput={(e) => {
                        e.target.value = e.target.value
                          .replace(/[^0-9]/g, '')
                          .slice(0, 5);
                        cleanInputSpaces?.(e);
                      }}
                    />
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[13px] font-bold text-black font-figtree">
                      CE
                    </span>
                  </div>

                  {errors.estimate && (
                    <span className="text-red-500 text-xs">
                      {errors.estimate.message}
                    </span>
                  )}
                </div>
                <div>
                  <label className="block text-[13px] text-black mb-2 font-figtree">
                    INVOICE
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      className="w-full h-[38px] bg-[#E7E7E7] rounded border-0 px-3 pl-8 text-[13px] text-black font-figtree"
                      placeholder="00000"
                      {...register('invoice', {
                        minLength: {
                          value: 5,
                          message: 'Invoice must be a 5-digit number',
                        },
                      })}
                      onInput={(e) => {
                        e.target.value = e.target.value
                          .replace(/[^0-9]/g, '')
                          .slice(0, 5);
                        cleanInputSpaces?.(e);
                      }}
                    />
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[13px] font-bold text-black font-figtree">
                      IN
                    </span>
                  </div>
                  {errors.invoice && (
                    <span className="text-red-500 text-xs">
                      {errors.invoice.message}
                    </span>
                  )}
                </div>
              </div>

              {/* Team Members */}
              <div className="mb-8">
                <label className="block text-[13px] text-black mb-4 font-helvetica">
                  Team Members
                </label>
                <div className=" grid grid-cols-1 md:grid-cols-2 gap-4">
                  {teamMembers && teamMembers.length > 0 ? (
                    teamMembers.map((member) => {
                      const checked = watch('teamMembers')?.includes(
                        member.memberId
                      );
                      return (
                        <div
                          key={member.memberId}
                          className="flex items-center space-x-3 bg-[#E7E7E7] rounded px-3 py-2 mb-2 cursor-pointer"
                          onClick={() => {
                            let newValue = watch('teamMembers') || [];
                            if (checked) {
                              newValue = newValue.filter(
                                (v) => v !== member.memberId
                              );
                            } else {
                              newValue = [...newValue, member.memberId];
                            }
                            setValue('teamMembers', newValue, {
                              shouldValidate: true,
                            });
                            clearErrors('teamMembers');
                          }}
                        >
                          <input
                            type="checkbox"
                            value={member.memberId}
                            {...register('teamMembers', {
                              validate: (value) =>
                                (Array.isArray(value)
                                  ? value.length > 0
                                  : !!value) ||
                                'At least one team member is required',
                            })}
                            checked={checked}
                            onClick={(e) => e.stopPropagation()}
                            readOnly
                            className="cursor-pointer"
                          />
                          <span className="text-[13px] text-black font-figtree">
                            {member.firstName} {member.surname}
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
                {errors.teamMembers && (
                  <span className="text-red-500 text-xs">
                    {errors.teamMembers.message}
                  </span>
                )}
              </div>

              {/* Toggle Settings */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 flex-wrap">
                    <div
                      className={`w-14 h-7 ${
                        watch('addTasks') ? 'bg-[#CAE3A5]' : 'bg-[#E7E7E7]'
                      } border border-[#C7C7C7] rounded-full relative cursor-pointer transition-colors`}
                      onClick={() => setValue('addTasks', !watch('addTasks'))}
                    >
                      <div
                        className={`w-7 h-7 -top-[1px] bg-white border border-[#C5C5C5] rounded-full absolute transition-transform ${
                          watch('addTasks') ? 'right-0' : 'left-0'
                        }`}
                      ></div>
                    </div>
                    <span className="text-[13px] text-black font-figtree">
                      <span className="font-bold">ADD TASKS - </span>
                      Team Members can add new Tasks to this Project
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 flex-wrap">
                    <div
                      className={`w-14 h-7 ${
                        watch('clientView') ? 'bg-[#CAE3A5]' : 'bg-[#E7E7E7]'
                      } border border-[#C7C7C7] rounded-full relative cursor-pointer transition-colors`}
                      onClick={() =>
                        setValue('clientView', !watch('clientView'))
                      }
                    >
                      <div
                        className={`w-7 h-7 -top-[1px] bg-white border border-[#C5C5C5] rounded-full absolute transition-transform ${
                          watch('clientView') ? 'right-0' : 'left-0'
                        }`}
                      ></div>
                    </div>
                    <span className="text-[13px] text-black font-figtree">
                      <span className="font-bold">CLIENT VIEW - </span>
                      Display Team Member Logs on Client View
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 flex-wrap">
                    <div
                      className={`w-14 h-7 ${
                        watch('active') ? 'bg-[#CAE3A5]' : 'bg-[#E7E7E7]'
                      } border border-[#C7C7C7] rounded-full relative cursor-pointer transition-colors`}
                      onClick={() => setValue('active', !watch('active'))}
                    >
                      <div
                        className={`w-7 h-7 -top-[1px] bg-white border border-[#C5C5C5] rounded-full absolute transition-transform ${
                          watch('active') ? 'right-0' : 'left-0'
                        }`}
                      ></div>
                    </div>
                    <span className="text-[13px] text-black font-figtree">
                      <span className="font-bold">ACTIVE - </span>
                      Make project Active / Inactive
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-between items-center flex-wrap ">
                <div className="flex space-x-3 flex-wrap">
                  <CommonButton
                    label="CANCEL"
                    bgColor="bg-[#959595]"
                    textColor="text-[#ffffff]"
                    onClick={() => router.back()}
                    width="109px"
                    height="39px"
                  />
                  {projectId && (
                    <CommonButton
                      label="DELETE"
                      bgColor="bg-[#ffffff]"
                      textColor="text-[#000000]"
                      border="1px solid #d1d5db"
                      onClick={handleDelete}
                      width="109px"
                      height="39px"
                    />
                  )}
                </div>

                <CommonButton
                  label="SAVE PROJECT"
                  type="submit"
                  bgColor="bg-[#217093]"
                  textColor="text-[#ffffff]"
                  width="148px"
                  height="39px"
                />
              </div>
            </div>
          </form>
        </div>
      </div>
      <DeleteConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={handleCloseModal}
        onConfirm={handleConfirmDelete}
        headingName={'Project'}
      />
    </CommonLayout>
  );
}
