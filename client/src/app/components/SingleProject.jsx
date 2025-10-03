'use client';

import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { images } from '../../../../shared/src/utils/Images';
import {
  CommonBrief,
  MatrixCard,
  ProgressBar,
  STATUS_CODES,
  STATUS_MSG,
  UserContext,
} from '@in-detail/shared';
import {
  fetchClientProjectDetails,
  fetchClientSettings,
} from '../../../../shared/src/services/APIClient';
import DatePicker from 'react-datepicker';
import { formatToValue, parseToDate } from '../../../../shared/src/commonFunction/CommonFunction';

export default function SingleProject({ id }) {
  const projectId = id;
  const router = useRouter();
  const { setIsLoading } = useContext(UserContext);
  const tabs = ['TIMESHEET', 'BRIEF'];
  const [activeTab, setActiveTab] = useState('TIMESHEET');
  const [headerdData, setHeaderData] = useState({});
  const [projectDetails, setProjectDetails] = useState({});

  const [selectedMonth, setSelectedMonth] = useState();
  const datePickerRef = useRef(null);

  const [clientSettingColor, setClientSettingColor] = useState([]);

  const formatToDDMMYYYY = (dateString) => {
    if (!dateString) return '';

    const date = new Date(dateString);

    // Ensure it's a valid date
    if (isNaN(date.getTime())) return '';

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    // return `${day}-${month}-${year}`;
    return `${day}/${month}/${year}`;
  };

  const returnColor = (value) => {
    if (String(value)?.includes('-')) {
      return 'text-[#ff0000]';
    } else if (String(value) === '00:00') {
      return 'text-[#000000]';
    } else {
      return 'text-[#2489b3]';
    }
  };

  useEffect(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    setSelectedMonth(`${year}-${month}`);
  }, []);

  const handleMonthSelect = (value) => {
    // If cleared (value is empty), use current month
    if (!value) {
      const today = new Date();
      const month = today.getMonth() + 1;
      const year = today.getFullYear();
      value = `${year}-${month.toString().padStart(2, '0')}`;
    }
    setSelectedMonth(value);
  };

  const pathname = usePathname();

  useEffect(() => {
    if (pathname === '/single-project') {
      setActiveTab('TIMESHEET');
    } else if (pathname === '/company-brief') {
      setActiveTab('BRIEF');
    }
  }, [pathname]);

  const handleClick = () => {
    router.back();
  };

  const getClientSetting = useCallback(async (clientId) => {
    try {
      setIsLoading(true);
      const response = await fetchClientSettings(clientId);

      if (response?.code === STATUS_CODES.SUCCESS) {
        setClientSettingColor(response?.data?.colors);
      }
    } catch (error) {
      console.error('Error fetching client settings:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getClientProjectsDetails = useCallback(
    async (projectId) => {
      try {
        setIsLoading(true);

        const params = {
          monthYear: selectedMonth,
        };
        const response = await fetchClientProjectDetails(projectId, params);

        if (response?.data?.code === STATUS_CODES.SUCCESS) {
          const projectData = response?.data?.data?.timesheetData;

          setHeaderData(response?.data?.data?.headerData);
          setProjectDetails(projectData);

          // Fetch settings with clientId from project details
          if (projectData?.clientId) {
            getClientSetting(projectData.clientId);
          }

          // setHeaderData(response?.data?.data?.headerData);
          // setProjectDetails(response?.data?.data?.timesheetData);
        } else if (response?.data?.code === STATUS_CODES.INVALID_CLIENT_LINK) {
          router.push('/');
        } else {
          response.code && toast.error(STATUS_MSG[response.code]);
        }
      } catch (error) {
        console.error('Error fetching client:', error);
      } finally {
        setIsLoading(false);
      }
    },
    [selectedMonth, projectId]
  );

  useEffect(() => {
    if (projectId && selectedMonth) {
      getClientProjectsDetails(projectId);
    }
  }, [projectId, selectedMonth, getClientProjectsDetails]);

  // dynamic matrix card data
  const matrixMetrics = [
    {
      title: 'TARGET HOURS',
      value: headerdData?.totalTargetHours ?? 0,
      themeColor: 'orange',
    },
    {
      title: 'LOGGED HOURS',
      value: headerdData?.totalLoggedHours ?? 0,
      themeColor: 'blueShade',
    },
    {
      title: 'BILLABLE HOURS',
      value: headerdData?.totalMemberBillableHours ?? 0,
      themeColor: 'blueShade',
    },
    {
      title: 'UNDER/OVER',
      value: headerdData?.underOver ?? 0,
      themeColor: 'blueShade',
    },
  ];

  const getRowColor = (status) => {
    const colorObj = clientSettingColor.find((c) => c.key === status);

    return colorObj?.color || '';
  };

  // const getRowColor = (status) => {
  //   switch (status) {
  //     case 'completed':
  //       return 'bg-[#e6efb5]';
  //     case 'pending':
  //       return 'bg-[#E0F2F9]';
  //     default:
  //       return 'bg-lightWhite';
  //   }
  // };

  const renderStatusContent = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending':
        return (
          <div className="bg-[#E0F2F9] rounded-full">
            <Image
              src={images.iconPending}
              alt="Pending"
              width={24}
              height={24}
              className="p-1"
            />
          </div>
        );

      case 'in-progress':
        return (
          <div className="bg-[#E0F2F9] rounded-full">
            <Image
              src={images.iconInprogress}
              alt="In Progress"
              width={24}
              height={24}
              className="p-1"
            />
          </div>
        );

      case 'invoiced':
      case 'closed':
        return (
          <div className="bg-[#CFDEE5] rounded-full">
            <Image
              src={images.iconClosed}
              alt="Closed/Invoiced"
              width={24}
              height={24}
              className="p-1"
            />
          </div>
        );

      case 'completed':
        return (
          <div className="bg-[#F3F9C3] rounded-full">
            <Image
              src={images.iconAddProject}
              alt="Completed"
              width={24}
              height={24}
              className="p-1"
            />
          </div>
        );

      default:
        return <span className="text-[12px]">{status || 'NA'}</span>;
    }
  };

  return (
    <>
      <div className="w-full  max-w-[100vw] overflow-x-hidden p-4 sm:p-6">
        <div className="relative w-full bg-white rounded-md">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6 lg:gap-10">
            <div className="flex-shrink-0" onClick={handleClick}>
              <Image
                src={images.clientLogo}
                alt="Logo"
                width={171}
                height={222}
                className="object-contain"
              />
            </div>

            <div className="pt-[30px] w-full lg:w-auto">
              <div className="flex w-full">
                <div className="mt-3 w-full  flex justify-between items-center">
                  <div
                    className="sm:text-[28px] text-[20px] text-black !font-helvetica"
                    style={{ fontWeight: 400 }}
                  >
                    <h1 className="text-[#000000] text-[31px] sm:text-[27px] font-normal">
                      Project #{projectDetails?.projectNumber}
                    </h1>
                  </div>

                  {projectDetails?.projectType == 'repeating' && (
                    // <div
                    //   className="flex flex-col relative"
                    //   onClick={() =>
                    //     document.getElementById('month-input')?.showPicker?.()
                    //   }
                    // >
                    //   <div className="pointer-events-none absolute bg-[#F0F0F0] h-[20px] w-[20px] top-[10px] right-[12px] flex justify-center items-center">
                    //     <Image
                    //       src={images.iconDropdownCalendar}
                    //       alt="dropdown icon"
                    //       width={11}
                    //       height={9}
                    //       className="flex-shrink-0"
                    //     />
                    //   </div>

                    //   <input
                    //     id="month-input"
                    //     type="month"
                    //     value={selectedMonth || ''}
                    //     onChange={(e) => handleMonthSelect(e.target.value)}
                    //     className="w-full h-[36px] sm:h-[38px] px-3 bg-[#F0F0F0] text-[13px] sm:text-[14px] text-black font-normal border border-gray-200 hover:bg-gray-100 transition-colors duration-150 flex items-center justify-between cursor-pointer"
                    //   />
                    // </div>

                      <div className="relative flex flex-col">
              <DatePicker
                ref={datePickerRef}
                selected={parseToDate(selectedMonth)}
                onChange={(date) => handleMonthSelect(formatToValue(date))}
                dateFormat="MMMM yyyy"
                showMonthYearPicker
                placeholderText="Select Month"
                onKeyDown={(e) => e.preventDefault()}
                todayButton="This Month"
                className="w-full h-[36px] sm:h-[38px] px-3 pr-8 bg-[#F0F0F0] text-[13px] sm:text-[14px] text-black font-normal border border-gray-200 hover:bg-gray-100 transition-colors duration-150"
              />

              <div
                className="absolute top-[50%] right-3 -translate-y-1/2 flex items-center justify-center cursor-pointer z-10"
                onClick={() => datePickerRef.current.setOpen(true)}
              >
                <Image
                  src={images.iconDropdownCalendar}
                  alt="dropdown icon"
                  width={11}
                  height={9}
                  className="flex-shrink-0"
                />
              </div>
            </div>
                  )}
                </div>
              </div>

              {/* Metrics */}
              <div className="pt-[20px] w-full ">
                <MatrixCard
                  metrics={matrixMetrics}
                  className="p-0 px-0 sm:px-0 md:px-0 mt-0"
                />

                {/* Progress Bar */}
                <div className="mb-4 pt-[20px]">
                  <ProgressBar
                    totalTargetHours={headerdData?.totalTargetHours}
                    billableHoursPercentage={
                      headerdData?.billableHoursPercentage
                    }
                    totalMemberBillableHours={
                      headerdData?.totalMemberBillableHours
                    }
                    loggedHoursPercentage={headerdData?.loggedHoursPercentage}
                    title={`${projectDetails?.projectType} -  ${
                      projectDetails?.isActive ? 'Active' : 'Inactive'
                    }`}
                  />
                </div>

                {/* Tabs + Legend */}
                <div className="w-full mt-6">
                  <div className="flex flex-col sm:flex-row justify-between items-center flex-wrap gap-y-4">
                    {/* Tabs (Left) */}
                    <div className="flex items-center">
                      {tabs.map((tab, index) => (
                        <button
                          key={tab}
                          onClick={() => setActiveTab(tab)}
                          className={`px-2 py-1 ${
                            activeTab === tab
                              ? 'font-bold text-[#000000]'
                              : 'text-[#000000] hover:text-[#2489B3]'
                          }`}
                          style={{ fontSize: '12px' }}
                        >
                          {tab}
                          {index < tabs.length - 1 && (
                            <span className="ml-4 text-[#000000]">|</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {activeTab === 'TIMESHEET' ? (
                  <>
                    {/* Task Section */}
                    <div className="mt-3">
                      <div className="px-1 py-2">
                        <h2 className="text-[#000000] text-[21px] font-normal capitalize">
                          {projectDetails?.clientName}
                        </h2>
                      </div>

                      <div className="bg-[#f7f7f7] overflow-hidden">
                        {/* Project Header */}
                        <div className="bg-[#2489b3] px-3 py-2 text-white text-sm flex flex-wrap items-center gap-2 sm:flex-nowrap sm:h-[42px] sm:gap-4 sm:text-sm">
                          <span className="font-bold text-[14px] sm:text-[16px] uppercase">
                            {projectDetails?.projectTitle}
                          </span>

                          <div className="flex gap-3 font-semibold">
                            {projectDetails?.projectNumber && (
                              <span className="text-[12px] text-[white] bg-[#269CCD] rounded-[3px] py-[3px] px-1">
                                PR{projectDetails?.projectNumber}
                              </span>
                            )}

                            {projectDetails?.estimate && (
                              <span className="text-[12px] text-[white] bg-[#F39200] rounded-[3px] py-[3px] px-1">
                                CE{projectDetails?.estimate}
                              </span>
                            )}

                            {projectDetails?.invoice && (
                              <span className="text-[12px] text-[white] bg-[#8DA411] rounded-[3px] py-[3px] px-1">
                                IN{projectDetails?.invoice}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Table */}
                        <div className="w-full overflow-x-auto">
                          <table className="w-full min-w-[600px] text-[9px] font-Figtree border border-gray-300">
                            <thead className="sticky top-0 text-black font-medium bg-[#C5C5C5]">
                              <tr className="border-b border-gray-300">
                                <th className="text-start min-w-1/2 pl-4 p-1">
                                  TASK
                                </th>
                                <th className="text-center">STATUS</th>
                                <th className="text-center">LOGGED</th>
                                <th className="text-center">BILLABLE</th>
                                <th className="text-center">VARIANCE</th>
                                <th className="text-center">TM</th>
                                <th className="text-center">INVOICE</th>
                              </tr>
                            </thead>

                            <tbody>
                              {projectDetails?.tasks?.length > 0 ? (
                                projectDetails?.tasks?.map((task, index) => {
                                  return (
                                    <React.Fragment key={index}>
                                      <tr
                                        className="text-black transition-all duration-200 border-b border-gray-300"
                                        style={{
                                          backgroundColor: getRowColor(
                                            task.taskStatus
                                          ),
                                        }}
                                      >
                                        <td className="w-1/2 px-4 py-2 text-[12.5px] font-normal">
                                          {task.description || 'NA'}
                                        </td>

                                        <td className="px-4 py-2 text-center">
                                          <div className="flex justify-center items-center">
                                            {renderStatusContent(
                                              task.taskStatus || 'NA',
                                              task
                                            )}
                                          </div>
                                        </td>

                                        <td className="text-center px-4 py-2 text-[12px] font-bold">
                                          {task.taskLogged ?? 'NA'}
                                        </td>

                                        <td className="text-center px-4 py-2 text-[12px] font-bold">
                                          {task.taskBillable ?? 'NA'}
                                        </td>

                                        <td className="text-center px-4 py-2 text-[12px] font-bold">
                                          {task.variance ?? 'NA'}
                                        </td>

                                        <td className="text-center px-4 py-2 text-[12px] font-bold">
                                          {task?.tm
                                            ? task?.tm?.slice(0, 2)
                                            : ''}
                                        </td>

                                        <td className="text-center px-4 py-2 text-[12px] font-medium">
                                          {task.invoice
                                            ? `IN${task.invoice}`
                                            : task.estimate
                                            ? `CE${task.estimate}`
                                            : task.taskApprovalTypeName}
                                        </td>
                                      </tr>

                                      {task?.timeLogs?.map((log, index) => {
                                        return (
                                          task?.timeLogs[0]?.variance !==
                                            null && (
                                            <tr
                                              key={
                                                log?._id ||
                                                `${
                                                  task?._id || 'task'
                                                }-log-${index}`
                                              }
                                              className="bg-[#f6f2bb] text-black transition-all duration-200 border-b border-gray-300"
                                            >
                                              <td className="w-1/2 px-4 py-2 text-[12.5px] font-normal">
                                                {log?.note || 'NA'}
                                              </td>
                                              <td className="px-4 py-2 text-[12.5px] text-center">
                                                {formatToDDMMYYYY(log?.date) ||
                                                  'NA'}
                                              </td>
                                              <td className="text-center px-4 py-2 text-[12px] font-bold">
                                                {log?.actualHours ?? 'NA'}
                                              </td>
                                              <td className="text-center px-4 py-2 text-[12px] font-bold">
                                                {log?.billableHours ?? 'NA'}
                                              </td>
                                              <td
                                                className={`text-center px-4 py-2 text-[12px] font-bold ${returnColor(
                                                  log?.variance
                                                )}`}
                                              >
                                                {log?.variance ?? 'NA'}
                                              </td>
                                              <td className="text-center px-4 py-2 text-[12px] font-bold">
                                                {log?.timeSheetInitials?.slice(
                                                  0,
                                                  2
                                                ) ?? 'NA'}
                                              </td>
                                              <td className="text-center px-4 py-2 text-[12px] font-bold"></td>
                                            </tr>
                                          )
                                        );
                                      })}
                                    </React.Fragment>
                                  );
                                })
                              ) : (
                                <tr
                                  className={`bg-lightWhite text-black transition-all duration-200 border-b border-gray-300`}
                                >
                                  <td className="w-1/2 px-4 py-2 text-[12.5px] font-bold">
                                    NA
                                  </td>
                                  <td className="px-4 py-2 text-[12.5px] text-center font-bold">
                                    NA
                                  </td>
                                  <td className="text-center px-4 py-2 text-[12px] font-bold">
                                    NA
                                  </td>
                                  <td className="text-center px-4 py-2 text-[12px] font-bold">
                                    NA
                                  </td>
                                  <td
                                    className={`text-center px-4 py-2 text-[12px] font-bold `}
                                  >
                                    NA
                                  </td>
                                  <td className="text-center px-4 py-2 text-[12px] font-bold">
                                    NA
                                  </td>

                                  <td className="text-center px-4 py-2 text-[12px] font-bold">
                                    NA
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      {activeTab === 'BRIEF' && (
                        <CommonBrief projectDetails={projectDetails} />
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
