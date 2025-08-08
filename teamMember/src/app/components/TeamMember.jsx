'use client';

import {
  ClientCard,
  CommonLayout,
  MatrixCard,
  MonthDropdown,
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

const TeamMember = () => {
  const { setIsLoading } = useContext(UserContext);

  const [currentPage, setCurrentPage] = useState(1);
  const [dashboarHeaderdData, setDashbaordHeaderData] = useState({});


  const { label: currentMonthLabel, index: currentMonthIndex } =
    getCurrentMonthLabelAndIndex();

  const [selectedMonth, setSelectedMonth] = useState(currentMonthLabel);
  const [selectedMonthYear, setSelectedMonthYear] = useState(currentMonthLabel);
  const [selectedMonthIndex, setSelectedMonthIndex] =
    useState(currentMonthIndex);

     const [dashboardMemberData, setDashbaordMemberData] = useState({});

  const handleMonthSelect = (monthLabel, index) => {
    setSelectedMonth(monthLabel);
    setSelectedMonthIndex(index);
    setSelectedMonthYear(monthLabel);
    setCurrentPage(1);
  };

  const [limit] = useState(50);
  const [offset, setOffset] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);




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

  const getAdminDashboardList = useCallback(async () => {
    try {
      setIsLoading(true);
      const params = {
        monthYear: selectedMonthYear,
        page: currentPage,
      };
      const response = await fetchMemberDashboardList(params);

    
      if (response?.data?.data?.code === STATUS_CODES.SUCCESS) {
        const dashboardData = response.data?.data?.memberDashboard;
  
        setDashbaordHeaderData(dashboardData?.headerData || {});
        setDashbaordMemberData(dashboardData?.timesheetData)
       
      } else {
        setDashbaordHeaderData({});
        setDashbaordMemberData({});
      }
    } catch (error) {
      console.error('Error fetching dashboard list:', error);
    } finally {
      setIsLoading(false);
    }
  }, [selectedMonthYear, currentPage]);



  useEffect(() => {
    getAdminDashboardList();
  }, [getAdminDashboardList]);

  const handlePageChange = ({ selected }) => {
    setOffset(selected);
  };


    const matrixMetrics = [
    {
      title: 'TARGET HOURS',
      value: dashboarHeaderdData?.targetHours ?? 0,
      themeColor: 'orange',
    },
    {
      title: 'LOGGED HOURS',
      value: dashboarHeaderdData?.totalLoggedHours ?? 0,
      themeColor: 'blueShade',
    },
    {
      title: 'BILLABLE HOURS',
      value: dashboarHeaderdData?.totalBillableHours ?? 0,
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

              <MonthDropdown
                selectedMonth={selectedMonth}
                onMonthSelect={handleMonthSelect}
                className="mb-4"
              />
            </div>
          </div>

          <MatrixCard
            metrics={matrixMetrics}
            className="px-3 sm:px-6 md:px-8 mt-4"
          />

          <div className="mb-4 pt-[20px] px-3 sm:px-6 md:px-8">
            <ProgressBar
            totalTargetHours={dashboarHeaderdData?.targetHours}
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
                    refreshDashboard={getAdminDashboardDetails}
                  />
                ))
              )
            ) : (
              <p className="text-center text-gray-500 text-sm py-6">
                NO PROJECT FOUND
              </p>
            )}
          </div>
        </div>
      </CommonLayout>
    </>
  );
};

export default TeamMember;
