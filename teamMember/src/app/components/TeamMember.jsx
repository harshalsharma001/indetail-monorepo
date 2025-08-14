'use client';

import {
  ClientCard,
  CommonLayout,
  images,
  MatrixCard,
  MonthDropdown,
  Pagination,
  ProgressBar,
  UserContext,
} from '@in-detail/shared';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import {
  fetchAdminDashboardList,
  fetchMemberDashboardList,
} from '../../../../shared/src/services/APIClient';
import { STATUS_CODES } from 'http';
import { getCurrentMonthLabelAndIndex } from '../../../../shared/src/commonFunction/CommonFunction';
import Image from 'next/image';

const TeamMember = () => {
  const { setIsLoading } = useContext(UserContext);

  const [currentPage, setCurrentPage] = useState(1);
  const [dashboarHeaderdData, setDashbaordHeaderData] = useState({});

  const { label: currentMonthLabel, index: currentMonthIndex } =
    getCurrentMonthLabelAndIndex();

  const [selectedMonth, setSelectedMonth] = useState('');

  const [dashboardMemberData, setDashbaordMemberData] = useState({});

  const [limit] = useState(50);

  const [totalRecords, setTotalRecords] = useState(0);

  useEffect(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0'); // 01, 02 ... 12
    setSelectedMonth(`${year}-${month}`);
  }, []);

  const handleMonthSelect = (value) => {
    setSelectedMonth(value);

    setCurrentPage(1);
  };

  const clients = [
    {
      clientName: 'Another Client',
      ce: 'CE452637',
      in: 'IN452637',
      po: 'PO452637',
      project: 'MARKETING CAMPAIGN',
      tasks: [
        {
          task: 'Install Wordpress theme and plugins and setup server and prepare for content and test. Ensure all functions in place',
          status: 'in-progress',
          logged: '21:30',
          billable: '20:00',
          variance: '0',
          invoice: 'CE000323',
          bg: 'white',
          tm: 'ID',
        },
        {
          task: 'Install Wordpress theme and plugins and setup server and prepare for content.',
          status: 'completed',
          logged: '2:30',
          billable: '10:00',
          variance: '+7:30',
          invoice: 'Wsapp',
          bg: 'white',
          tm: 'ID',
        },
        {
          task: 'Install Wordpress theme and plugins and setup server and prepare for content.',
          status: 'completed',
          logged: '2:00',
          billable: '7:00',
          variance: '+5:00',
          invoice: 'Kyle Deeley',
          bg: 'white',
          tm: 'ID',
        },
        {
          task: 'Install Wordpress theme and plugins and setup server and prepare for content and test. Ensure all functions in place. Install Wordpress theme and plugins and setup server and prepare for content and test. Ensure all functions in place. Install Wordpress theme and plugins and setup server and prepare for content and test. Ensure all functions in place',
          status: 'closed',
          logged: '0',
          billable: '4:00',
          variance: '0',
          invoice: 'CE000323',
          bg: 'white',
          tm: 'ID',
        },
        {
          task: 'Install Wordpress theme and plugins and setup server and prepare for content.',
          status: 'completed',
          logged: '2:00',
          billable: '7:00',
          variance: '+5:00',
          invoice: 'Kyle Deeley',
          bg: 'white',
          tm: 'ID',
        },
        {
          task: 'Install Wordpress theme and plugins and setup server and prepare for content.',
          status: 'completed',
          logged: '2:00',
          billable: '7:00',
          variance: '+5:00',
          invoice: 'Kyle Deeley',
          bg: 'white',
          tm: 'ID',
        },
      ],
    },
    {
      clientName: 'Bulldogs',
      ce: 'CE882233',
      in: 'IN882233',
      po: 'PO882233',
      project: 'LOGO DESIGN',
      tasks: [
        {
          task: 'Install Wordpress theme and plugins and setup server and prepare for content and test. Ensure all functions in place',
          status: 'pending',
          logged: '0',
          billable: '0',
          variance: '0',
          invoice: 'Internal',
          tm: 'ID',
        },
        {
          task: 'Install Wordpress theme and plugins and setup server and prepare for content ',
          status: 'pending',
          logged: '0',
          billable: '0',
          variance: '0',
          invoice: 'Internal',
          tm: 'ID',
        },
      ],
    },
    {
      clientName: 'Car Wash Club',
      ce: 'CE882233',
      in: 'IN882233',
      po: 'PO882233',
      project: 'AD HOC WORK',
      tasks: [
        {
          task: 'Install Wordpress theme and plugins and setup server and prepare for content and test. Ensure all functions in place',
          status: 'pending',
          logged: '0',
          billable: '0',
          variance: '0',
          invoice: 'Internal',
          tm: 'ID',
        },
        {
          task: 'Install Wordpress theme and plugins and setup server and prepare for content ',
          status: 'pending',
          logged: '0',
          billable: '0',
          variance: '0',
          invoice: 'Internal',
          tm: 'ID',
        },
      ],
    },
  ];

  const getMemberDashboardList = async (params) => {
    const parameterToPass = params?.monthYear
      ? params
      : {
          monthYear: selectedMonth,
          page: currentPage,
        };
    try {
      setIsLoading(true);

      const response = await fetchMemberDashboardList(parameterToPass);

      if (response?.data?.data?.code === STATUS_CODES.SUCCESS) {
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
      const params = {
        monthYear: selectedMonth,
        page: currentPage,
      };

      getMemberDashboardList(params);
    }
  }, [selectedMonth, currentPage]);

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
                {selectedMonth} Timesheet
              </div>

              <div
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
                {selectedMonth ? (
                  <input
                    id="month-input"
                    type="month"
                    value={selectedMonth}
                    onChange={(e) => {
                      handleMonthSelect(e.target.value);
                    }}
                    className="w-full h-[36px] sm:h-[38px] px-3 bg-[#F0F0F0] text-[13px] sm:text-[14px] text-black font-normal  border border-gray-200 hover:bg-gray-100 transition-colors duration-150 flex items-center justify-between cursor-pointer"
                  />
                ) : (
                  ''
                )}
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
              loggedHoursPercentage={dashboarHeaderdData?.loggedHoursPercentage}
              title={`${dashboarHeaderdData?.projectsCount || 0} Projects - ${
                dashboarHeaderdData?.tasksCount || 0
              } Tasks`}
            />
          </div>

          <div className="flex-1 flex pl-8 items-center flex-wrap gap-x-4 gap-y-2">
            <span className="text-black text-xs font-normal">All Tasks</span>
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

          <div className="px-3 sm:px-6 md:px-8 mt-5">
            {dashboardMemberData?.projectsList?.length > 0 ? (
              dashboardMemberData?.projectsList.map((client, clientIndex) =>
                client.projects.map((project, projectIndex) => (
                  <ClientCard
                    key={`${clientIndex}-${projectIndex}`}
                    clientName={client.clientName}
                    project={project.projectTitle}
                    tasks={project.tasks}
                    projectNumber={project.projectNumber}
                    estimate={project.estimate}
                    invoice={project.invoice}
                    approvalTypeId={project.approvalTypeId}
                    projectId={project.projectId}
                    teamMembers={project.teamMembers}
                    refreshDashboard={getMemberDashboardList}
                    isMember={true}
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
