'use client';
import {
  ClientCard,
  CommonLayout,
  images,
  MatrixCard,
  MonthDropdown,
  ProgressBar,
  STATUS_CODES,
  UserContext,
} from '@in-detail/shared';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCallback, useContext, useEffect, useState } from 'react';
import { fetchAdminDashboardDetails } from '../../../../shared/src/services/APIClient';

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

const AdminTeamMember = ({ memberId, monthYear, page }) => {
  const { setIsLoading } = useContext(UserContext);
  const router = useRouter();
  const [selectedMonth, setSelectedMonth] = useState('December 2025');
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(11);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedMonthYear, setSelectedMonthYear] = useState(monthYear || '');
  const [dashboarHeaderdData, setDashbaordHeaderData] = useState({});
  const [dashboardMemberData, setDashbaordMemberData] = useState({});

  const handleMonthSelect = (monthLabel, index) => {
    setSelectedMonth(monthLabel);
    setSelectedMonthIndex(index);
    setSelectedMonthYear(monthLabel);
    setCurrentPage(1);
  };

  const getAdminDashboardDetails = useCallback(async () => {
    try {
      setIsLoading(true);
      const params = {
        memberId,
        monthYear: selectedMonthYear,
        page,
      };
      const response = await fetchAdminDashboardDetails(params);
      if (response?.data?.code === STATUS_CODES.SUCCESS && response.data) {
        const memberData = response?.data?.data?.memberProjectsData;
        setDashbaordHeaderData(memberData?.headerData);
        setDashbaordMemberData(memberData?.timeSheetData);
      }
    } catch (error) {
      console.error('Error fetching admin dashboard details:', error);
    } finally {
      setIsLoading(false);
    }
  }, [memberId, selectedMonthYear, page]);

  useEffect(() => {
    if (memberId && selectedMonthYear) {
      getAdminDashboardDetails();
    }
  }, [memberId, selectedMonthYear, page]);

  useEffect(() => {
    if (monthYear) {
      setSelectedMonth(monthYear);
      setSelectedMonthYear(monthYear);
    }
  }, [monthYear]);

  // dynamic matrix card data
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
            <div className="bg-white mt-3 w-full  flex justify-between items-center">
              <h1 className="sm:text-[28px] text-[20px] text-black font-helvetica">
                {dashboardMemberData?.firstName} {dashboardMemberData?.surname}
              </h1>

              <div className="flex justify-between items-center">
                <MonthDropdown
                  selectedMonth={selectedMonth}
                  onMonthSelect={handleMonthSelect}
                />

                <div
                  onClick={() => router.push('/projects/add-projects')}
                  className="w-[26px] h-[26px] sm:w-[36px] sm:h-[36px]  relative"
                >
                  <Image
                    src={images.iconAdd}
                    alt="icon add"
                    fill
                    className="object-contain ml-1.5"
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
              totalMemberBillableHours={
                dashboarHeaderdData?.totalMemberBillableHours
              }
              billableHoursPercentage={
                dashboarHeaderdData?.billableHoursPercentage
              }
              loggedHoursPercentage={dashboarHeaderdData?.loggedHoursPercentage}
              title={`${dashboarHeaderdData?.projectsCount || 0} Projects - ${
                dashboarHeaderdData?.TasksCount || 0
              } Tasks`}
            />
          </div>

          <div className="px-3 sm:px-6 md:px-8">
            {/* {clients.map((client, index) => (
              <ClientCard
                key={index}
                clientName={client.clientName}
                project={client.project}
                tasks={client.tasks}
              />
            ))} */}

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

export default AdminTeamMember;
