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
        // setDashbaordMemberHeaderData(
        //   dashboardData?.memberdData || { totalCounts: 0, memberList: [] }
        // );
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


  return (
    <>
      <CommonLayout>
        <div className="mx-auto w-full">
          <div className="flex w-full px-3 sm:px-8 ">
            <div className="bg-white mt-3 w-full  flex justify-between items-center">
              <h1 className="sm:text-[28px] text-[20px] text-black font-helvetica">
                Kyle Deeley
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
            metrics={[
              { title: 'TARGET HOURS', value: '300:00', themeColor: 'orange' },
              {
                title: 'LOGGED HOURS',
                value: '250:00',
                themeColor: 'blueShade',
              },
              {
                title: 'BILLABLE HOURS',
                value: '150:00',
                themeColor: 'blueShade',
              },
              { title: 'UNDER/OVER', value: '-15:50', themeColor: 'blueShade' },
            ]}
            className="px-3 sm:px-6 md:px-8 mt-4"
          />

          <div className="mb-4 pt-[20px] px-3 sm:px-6 md:px-8">
            <ProgressBar
              totalHours={44}
              completedHours={32}
              loggedPercent={50}
              billablePercent={83}
              title="5 Projects - 11 Tasks"
            />
          </div>

          <div className="px-3 sm:px-6 md:px-8">
            {clients.map((client, index) => (
              <ClientCard
                key={index}
                clientName={client.clientName}
                project={client.project}
                tasks={client.tasks}
              />
            ))}
          </div>
        </div>
      </CommonLayout>
    </>
  );
};

export default AdminTeamMember;
