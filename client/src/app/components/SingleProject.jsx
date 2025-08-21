'use client';

import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import { FiMoreHorizontal } from 'react-icons/fi';
import { CgHashtag } from 'react-icons/cg';
import { MdOutlineAccessTime } from 'react-icons/md';
import { FaRegCircleCheck } from 'react-icons/fa6';
import { MdWbSunny } from 'react-icons/md';
import { MdMoreHoriz } from 'react-icons/md';
import { images } from '../../../../shared/src/utils/Images';
import {
  ClientCard,
  ContextualPopup,
  MatrixCard,
  MonthDropdown,
  ProgressBar,
  STATUS_CODES,
  STATUS_MSG,
  UserContext,
} from '@in-detail/shared';
import { fetchClientProjectDetails } from '../../../../shared/src/services/APIClient';
import {
  formatToDDMMYYYY,
  returnColor,
} from '../../../../shared/src/commonFunction/CommonFunction';

export default function SingleProject({ id }) {
  const projectId = id;
  const router = useRouter();
  const { setIsLoading } = useContext(UserContext);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const tabs = ['TIMESHEET', 'BRIEF'];
  const [activeTab, setActiveTab] = useState('TIMESHEET');
  const [headerdData, setHeaderData] = useState({});
  const [projectDetails, setProjectDetails] = useState({});

  console.log('projectDetails', projectDetails);

  const SunIcon = () => (
    <div className="w-[30px] h-[30px] rounded-[50%] bg-[#E0F2F9] flex justify-center items-center">
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M11.25 1.25C11.25 0.5 10.75 0 10 0C9.25 0 8.75 0.5 8.75 1.25V3.75C8.75 4.5 9.25 5 10 5C10.75 5 11.25 4.5 11.25 3.75V1.25Z"
          fill="black"
        />
        <path
          d="M10 15C9.25 15 8.75 15.5 8.75 16.25V18.75C8.75 19.5 9.25 20 10 20C10.75 20 11.25 19.5 11.25 18.75V16.25C11.25 15.5 10.75 15 10 15Z"
          fill="black"
        />
        <path
          d="M6.5 4.75L4.75 2.875C4.25 2.5 3.375 2.5 2.875 2.875C2.5 3.375 2.5 4.25 2.875 4.75L4.625 6.5C5.125 7 5.875 7 6.375 6.5C7 6 7 5.125 6.5 4.75Z"
          fill="black"
        />
        <path
          d="M15.25 17.125C15.75 17.625 16.5 17.625 17 17.125C17.5 16.625 17.5 15.875 17 15.375L15.25 13.625C14.75 13.125 14 13.125 13.5 13.625C13 14.125 13 14.875 13.5 15.375L15.25 17.125Z"
          fill="black"
        />
        <path
          d="M0 10C0 10.75 0.5 11.25 1.25 11.25H3.75C4.5 11.25 5 10.75 5 10C5 9.25 4.5 8.75 3.75 8.75H1.25C0.5 8.75 0 9.25 0 10Z"
          fill="black"
        />
        <path
          d="M20 10C20 9.25 19.5 8.75 18.75 8.75H16.25C15.5 8.75 15 9.25 15 10C15 10.75 15.5 11.25 16.25 11.25H18.75C19.5 11.25 20 10.75 20 10Z"
          fill="black"
        />
        <path
          d="M4.75 17.125L6.5 15.375C7 14.875 7 14.125 6.5 13.625C6 13.125 5.25 13.125 4.75 13.625L3 15.375C2.5 15.875 2.5 16.625 3 17.125C3.375 17.5 4.25 17.5 4.75 17.125Z"
          fill="black"
        />
        <path
          d="M15.25 2.875L13.5 4.625C13 5.125 13 5.875 13.5 6.375C14 6.875 14.75 6.875 15.25 6.375L17 4.625C17.5 4.125 17.5 3.375 17 2.875C16.625 2.5 15.75 2.5 15.25 2.875Z"
          fill="black"
        />
      </svg>
    </div>
  );

  const [selectedMonth, setSelectedMonth] = useState('December 2025');
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(11);

  const handleMonthSelect = (month, index) => {
    setSelectedMonth(month);
    setSelectedMonthIndex(index);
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
    router.push('/');
  };

  const getClientProjectsDetails = useCallback(async (projectId) => {
    try {
      setIsLoading(true);
      const response = await fetchClientProjectDetails(projectId);

      console.log('responseresponse', response);
      if (response?.data?.code === STATUS_CODES.SUCCESS) {
        setHeaderData(response?.data?.data?.headerData);
        setProjectDetails(response?.data?.data?.timesheetData);
      } else {
        response.code && toast.error(STATUS_MSG[response.code]);
      }
    } catch (error) {
      console.error('Error fetching client:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (projectId) {
      getClientProjectsDetails(projectId);
    }
  }, [projectId, getClientProjectsDetails]);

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
    switch (status) {
      case 'completed':
        return 'bg-yellow';
      default:
        return 'bg-lightWhite';
    }
  };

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
              <div className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-6 text-center sm:text-left pt-[14px]">
                <h1 className="text-[#000000] text-[31px] sm:text-[27px] font-normal">
                  Project #623
                </h1>
                <div className="w-full sm:w-[160px] max-w-[200px] mx-auto sm:mx-0">
                  <MonthDropdown
                    selectedMonth={selectedMonth}
                    onMonthSelect={handleMonthSelect}
                    className="w-full"
                  />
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
                    loggedHoursPercentage={headerdData?.loggedHoursPercentage}
                    title={projectDetails?.projectType}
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
                    {/* Legend (Centered) */}
                    {activeTab === 'TIMESHEET' && (
                      <div className="flex-1 flex justify-center items-center flex-wrap gap-x-4 gap-y-2">
                        <span className="text-black text-xs font-normal">
                          All Tasks
                        </span>
                        {[
                          { label: 'Pending', color: '#e0f2f9' },
                          { label: 'In Progress', color: '#EAEAEA' },
                          { label: 'Completed', color: '#E6EFB5' },
                          { label: 'Invoiced', color: '#CFDEE5' },
                        ].map(({ label, color }) => (
                          <div key={label} className="flex items-center gap-2">
                            <div
                              className="w-4 h-4 rounded-full border border-[#c4c4c4]"
                              style={{ backgroundColor: color }}
                            />
                            <span className="text-black text-xs">{label}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {activeTab === 'TIMESHEET' ? (
                  <>
                    {/* Task Section */}
                    <div className="mt-3">
                      <div className="px-1 py-2">
                        <h2 className="text-[#000000] text-[21px] font-normal">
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
                              {projectDetails?.tasks?.map((task) => (
                                <tr
                                  key={task?.taskId}
                                  className={`${getRowColor(
                                    task.taskStatus
                                  )} text-black transition-all duration-200 border-b border-gray-300`}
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
                                    {task.tm ?? 'NA'}
                                  </td>

                                  <td className="text-center px-4 py-2 text-[12px] font-medium">
                                    {task.invoice ?? 'NA'}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <h2 className="text-[20px] sm:text-[24px] font-normal text-[#000000] mt-4 ml-1 mb-2">
                        Brief
                      </h2>
                      {/* Brief Section */}
                      <div className="bg-[#f7f7f7] ">
                        {/* Project Header */}
                        <div className="bg-[#2489b3] px-3 py-2 text-white text-sm flex flex-wrap items-center gap-2 sm:flex-nowrap sm:h-[42px] sm:gap-4 sm:text-sm">
                          <span className="font-bold text-[14px] sm:text-[16px]">
                            WEBSITE REVAMP
                          </span>

                          <span className="bg-[#269CCD] text-[10px] sm:text-[11px] font-semibold rounded-[3px] px-[10px] py-[2px]">
                            PR00032
                          </span>
                          <span className="bg-[#F39200] text-[10px] sm:text-[11px] font-semibold rounded-[3px] px-[10px] py-[2px]">
                            CE00032
                          </span>
                          <span className="bg-[#8DA411] text-[10px] sm:text-[11px] font-semibold rounded-[3px] px-[10px] py-[2px]">
                            IN00032
                          </span>

                        </div>

                        <div className="text-[14px] text-[#000000] font-normal space-y-3  p-3">
                          <p className="text-[14px] font-normal text-[#000000]">
                            <strong>Install Wordpress</strong> theme and plugins
                            and setup server and prepare for content and test.
                            Ensure all functionsInstall Wordpress theme and
                            plugins and setup server and prepare for content and
                            test. Ensure all functionInstall Wordpress theme and
                            plugins and setup server and prepare for content and
                            test. Ensure all functions in place.
                          </p>
                          <p>
                            Install Wordpress theme and plugins and setup server
                            and prepare for content and test. Ensure all
                            functionsInstall Wordpress theme and plugins and
                            setup server and prepare for content and test.
                            Ensure all functionInstall Wordpress theme and
                            plugins and setup server and prepare for content and
                            test. Ensure all functions in place.
                          </p>
                          <p>
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry. Lorem Ipsum has been the
                            industry standard dummy text ever since the 1500
                            when an unknown printer took a galley of type and
                            scrambled it to make a type specimen book Lorem
                            Ipsum is simply dummy text of the printing and
                            typesetting industry. Lorem Ipsum has been the
                            industry standard dummy text ever since the 1500s,
                            when an unknown printer took a galley of type and
                            scrambled it to make a type specimen book. It has
                            survived not only five centuries, but also the leap
                            into electronic typesetting, remaining essentially
                            unchanged. It was popularised in the 1960s with the
                            release of Letraset sheets containing Lorem Ipsum
                            passages, and more recently with desktop publishing
                            software like Aldus PageMaker including versions of
                            Lorem Ipsum.
                          </p>
                        </div>
                      </div>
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
