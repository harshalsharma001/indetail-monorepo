'use client';

import {
  ClientCard,
  CommonLayout,
  images,
  MatrixCard,
  Pagination,
  ProgressBar,
  STATUS_CODES,
  UserContext,
} from '@in-detail/shared';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { fetchMemberDashboardList } from '../../../../shared/src/services/APIClient';

import {
  formatDate,
  formatToValue,
  getCurrentMonthLabelAndIndex,
  parseToDate,
} from '../../../../shared/src/commonFunction/CommonFunction';
import Image from 'next/image';
import DatePicker from 'react-datepicker';

const TeamMember = () => {
  const { setIsLoading } = useContext(UserContext);

  const [currentPage, setCurrentPage] = useState(1);
  const [dashboarHeaderdData, setDashbaordHeaderData] = useState({});
  const datePickerRef = useRef(null);

  const { label: currentMonthLabel, index: currentMonthIndex } =
    getCurrentMonthLabelAndIndex();

  const [selectedMonth, setSelectedMonth] = useState('');

  const [dashboardMemberData, setDashbaordMemberData] = useState({});

  const [limit] = useState(50);

  const [totalRecords, setTotalRecords] = useState(0);

  // at top with other state
  const [taskStatus, setTaskStatus] = useState('');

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
      const month = today.getMonth() + 1; // 0-based
      const year = today.getFullYear();
      value = `${year}-${month.toString().padStart(2, '0')}`;
    }
    setSelectedMonth(value);

    setCurrentPage(1);
  };

  const getMemberDashboardList = async (params) => {
    // const parameterToPass = params?.monthYear
    //   ? params
    //   : {
    //       monthYear: selectedMonth,
    //       page: currentPage,
    //     };

    const base = params?.monthYear
      ? params
      : { monthYear: selectedMonth, page: currentPage };

    const parameterToPass = {
      ...base,
      taskStatus: base.taskStatus ?? taskStatus,
    };

    try {
      setIsLoading(true);

      const response = await fetchMemberDashboardList(parameterToPass);

      if (response?.data?.code === STATUS_CODES.SUCCESS) {
        const dashboardData = response.data?.data?.memberDashboard;

        setDashbaordHeaderData(dashboardData?.headerData || {});
        setDashbaordMemberData(dashboardData?.timesheetData);
      } else {
        setDashbaordHeaderData({});
        setDashbaordMemberData({});
      }
    } catch (error) {
      console.error('Error fetching dashboard list:', error);
    } finally {
      setIsLoading(false);
    }
  };


  useEffect(() => {
    if (selectedMonth) {
      const params = { monthYear: selectedMonth, page: currentPage };
      getMemberDashboardList(params);
    }
  }, [selectedMonth, currentPage, taskStatus]);

  const handlePageChange = ({ selected }) => {
    setCurrentPage(selected);
  };

  const matrixMetrics = [
    {
      title: 'TARGET HOURS',
      value: dashboarHeaderdData?.totalTargetHours ?? 0,
      themeColor: 'orange',
    },
    {
      title: 'LOGGED HOURS',
      value: dashboarHeaderdData?.totalLoggedHours ?? 0,
      themeColor: 'blueShade',
    },
    {
      title: 'BILLABLE HOURS',
      value: dashboarHeaderdData?.totalMemberBillableHours ?? 0,
      themeColor: 'blueShade',
    },
    {
      title: 'UNDER/OVER',
      value: dashboarHeaderdData?.underOver ?? 0,
      themeColor: 'blueShade',
    },
  ];

  return (
    <>
      <CommonLayout>
        <div className="mx-auto w-full">
          <div className="flex w-full px-3 sm:px-8 ">
            <div className="mt-3 w-full  flex justify-between items-center">
              <div
                className="sm:text-[28px] text-[20px] text-[var(--color-black)] !font-helvetica"
                style={{ fontWeight: 400 }}
              >
          
                {selectedMonth && formatDate(selectedMonth)} Team Timesheet
              </div>

              {/* <div
                className="flex flex-col relative"
                onClick={() =>
                  document.getElementById('month-input')?.showPicker?.()
                }
              >
                <div className="pointer-events-none absolute bg-[#F0F0F0] h-[20px] w-[20px] top-[10px] right-[12px] flex justify-center items-center">
                  <Image
                    src={images.iconDropdownCalendar}
                    alt="dropdown icon"
                    width={11}
                    height={9}
                    className="flex-shrink-0"
                  />
                </div>

                <input
                  id="month-input"
                  type="month"
                  value={selectedMonth || ''}
                  onChange={(e) => handleMonthSelect(e.target.value)}
                  className="w-full h-[36px] sm:h-[38px] px-3 bg-[#F0F0F0] text-[13px] sm:text-[14px] text-black font-normal border border-gray-200 hover:bg-gray-100 transition-colors duration-150 flex items-center justify-between cursor-pointer"
                />
            
              </div> */}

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
            </div>
          </div>

          <MatrixCard
            metrics={matrixMetrics}
            className="px-3 sm:px-6 md:px-8 mt-4"
          />

          <div className="mb-4 pt-[20px] px-3 sm:px-6 md:px-8">
            <ProgressBar
              totalTargetHours={dashboarHeaderdData?.totalTargetHours}
              billableHoursPercentage={
                dashboarHeaderdData?.billableHoursPercentage
              }
              totalMemberBillableHours={
                dashboarHeaderdData?.totalMemberBillableHours
              }
              loggedHoursPercentage={dashboarHeaderdData?.loggedHoursPercentage}
              title={`${dashboarHeaderdData?.projectsCount || 0} Projects - ${
                dashboarHeaderdData?.tasksCount || 0
              } Tasks`}
            />
          </div>

          <div className="flex-1 flex pl-8 items-center flex-wrap gap-x-4 gap-y-2">
            {[
              { label: 'All Tasks', value: '', color: '#ffffff' },
              { label: 'Pending', value: 'pending', color: '#e0f2f9' },
              { label: 'In Progress', value: 'in-progress', color: '#EAEAEA' },
              { label: 'Completed', value: 'completed', color: '#E6EFB5' },
              { label: 'Invoiced', value: 'invoiced', color: '#CFDEE5' },
            ].map(({ label, value, color }) => {
              const isActive = taskStatus === value;
              const isAll = value === '';
              return (
                <button
                  key={label}
                  onClick={() => setTaskStatus(value)}
                  className="flex items-center gap-2"
                >
                  <div
                    className="w-4 h-4 rounded-full border border-[#c4c4c4] flex items-center justify-center"
                    style={{ backgroundColor: color }}
                  >
                    {!isAll && isActive && (
                      <div className="w-2 h-2 rounded-full bg-black" />
                    )}
                  </div>

                  <span
                    className={`text-xs ${
                      isAll
                        ? isActive
                          ? 'font-bold text-black'
                          : 'font-normal text-gray-700'
                        : isActive
                        ? 'font-semibold text-black'
                        : 'font-normal text-gray-700'
                    }`}
                  >
                    {label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="px-3 sm:px-6 md:px-8 mt-5">
            {dashboardMemberData?.projectsList?.length > 0 ? (
              dashboardMemberData?.projectsList.map((client, index) =>
                client.projects.map((project, index) => (
                  <ClientCard
                    key={index + 1}
                    clientName={client.clientName}
                    project={project.projectTitle}
                    isProjectActive={project?.isActive}
                    tasks={project.tasks}
                    projectNumber={project.projectNumber}
                    estimate={project.estimate}
                    invoice={project.invoice}
                    approvalTypeId={project.approvalTypeId}
                    projectId={project.projectId}
                    // creatorId={project.tasks.taskCreatorId}
                    teamMembers={project.teamMembers}
                    refreshDashboard={getMemberDashboardList}
                    isMember={true}
                    addTasksKey={project.addTasks}
                  />
                ))
              )
            ) : (
              <p className="text-center text-gray-500 text-sm py-6">
                NO PROJECT FOUND
              </p>
            )}
          </div>

          <div className="flex w-full px-3 sm:px-8 ">
            <Pagination
              totalRecords={totalRecords}
              limit={limit}
              offset={currentPage}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
      </CommonLayout>
    </>
  );
};

export default TeamMember;
