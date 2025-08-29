'use client';
import { useRouter } from 'next/navigation';
import { useCallback, useContext, useEffect, useState } from 'react';
import {
  CommonLayout,
  images,
  MatrixCard,
  MonthDropdown,
  Pagination,
  ProgressBar,
} from '@in-detail/shared';
import { UserContext, STATUS_CODES } from '@in-detail/shared';
import { fetchAdminDashboardList } from '../../../../shared/src/services/APIClient';
import { formatDate } from '../../../../shared/src/commonFunction/CommonFunction';
import Image from 'next/image';

export default function Dashboard() {
  const router = useRouter();
  const { setIsLoading } = useContext(UserContext);
  const [currentPage, setCurrentPage] = useState(1);
  const [dashboarHeaderdData, setDashbaordHeaderData] = useState({});
  const [dashboardMemberData, setDashbaordMemberHeaderData] = useState({
    totalCounts: 0,
    memberList: [],
  });

  const [selectedMonth, setSelectedMonth] = useState();

  const [limit] = useState(50);
  const [offset, setOffset] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);

  useEffect(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0'); // 01, 02 ... 12
    setSelectedMonth(`${year}-${month}`);
  }, []);

  const getAdminDashboardList = async () => {
    try {
      setIsLoading(true);
      const params = {
        monthYear: selectedMonth,
        page: currentPage,
      };
      const response = await fetchAdminDashboardList(params);
      if (response?.data?.code === STATUS_CODES.SUCCESS) {
        const dashboardData = response.data?.data?.dashboardData;

        setDashbaordHeaderData(dashboardData?.headerData || {});
        setDashbaordMemberHeaderData(
          dashboardData?.memberdData || { totalCounts: 0, memberList: [] }
        );
        setTotalRecords(dashboardData?.memberdData?.totalCounts);
      } else {
        setDashbaordHeaderData({});
        setDashbaordMemberHeaderData({});
      }
    } catch (error) {
      console.error('Error fetching dashboard list:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (selectedMonth && currentPage) {
      getAdminDashboardList();
    }
  }, [selectedMonth, currentPage]);

  const handlePageChange = ({ selected }) => {
    setOffset(selected);
  };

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

  const handleMonthSelect = (value) => {
    setSelectedMonth(value);
    setCurrentPage(1);
  };

  function convertToDecimal(value) {
    // Check if value is in 'hh:mm' format (string)
    if (typeof value === 'string' && value?.includes(':')) {
      const [hours, minutes] = value?.split(':')?.map(Number); // Split and convert to numbers
      return hours + minutes / 60; // Convert to decimal hours
    }

    // If value is an integer or already in decimal form, return it as is
    return parseFloat(value);
  }

  return (
    <CommonLayout>
      <div className="mx-auto w-full">
        <div className="flex w-full px-3 sm:px-8 ">
          <div className="mt-3 w-full  flex justify-between items-center">
            <div
              className="sm:text-[28px] text-[20px] text-black !font-helvetica"
              style={{ fontWeight: 400 }}
            >
              {selectedMonth && formatDate(selectedMonth)} Team Timesheet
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

        {/* Progress Bar */}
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

        {/* for show member data */}
        <div
          className="text-[25px] text-black !font-helvetica px-3 sm:px-8 mt-5"
          style={{ fontWeight: 400 }}
        >
          Team Members
        </div>
        <div className="px-3 sm:px-8 mt-2 space-y-4">
          {dashboardMemberData?.memberList?.length > 0 ? (
            dashboardMemberData.memberList.map((member) => {
              const {
                _id,
                firstName,
                surname,
                memberTargetHours,
                memberBillableHours,
                memberLoggedHours,
                profileIcon,
                taskBillableHours,
                billableHoursPercentage,
                loggedHoursPercentage,
                totalMemberBillableHours,
              } = member;

              return (
                <ProgressBar
                  key={_id}
                  totalTargetHours={memberTargetHours}
                  billableHoursPercentage={billableHoursPercentage}
                  totalMemberBillableHours={member?.memberBillableHours}
                  loggedHoursPercentage={loggedHoursPercentage}
                  showUser={true}
                  userName={`${firstName} ${surname}`}
                  userImage={profileIcon || '/images/default_user.png'}
                  redirectTo={`/team-members-details/${_id}?monthYear=${selectedMonth}&page=${currentPage}`}
                />
              );
            })
          ) : (
            <div className="text-gray-500">No team members found.</div>
          )}
        </div>

        <div className="flex w-full px-3 sm:px-8 ">
          <Pagination
            totalRecords={totalRecords}
            limit={limit}
            offset={offset}
            onPageChange={handlePageChange}
          />
        </div>

        <div className="w-10 h-10" />
      </div>
    </CommonLayout>
  );
}
