'use client';
import { useContext, useEffect, useRef, useState } from 'react';
import {
  AntDatePicker,
  CommonLayout,
  MatrixCard,
  Pagination,
  ProgressBar,
} from '@in-detail/shared';
import { UserContext, STATUS_CODES } from '@in-detail/shared';
import { fetchAdminDashboardList } from '../../../../shared/src/services/APIClient';
import { formatDate } from '../../../../shared/src/commonFunction/CommonFunction';
import dayjs from 'dayjs';
import 'antd/dist/reset.css';

export default function Dashboard() {
  const { setIsLoading } = useContext(UserContext);
  const [currentPage, setCurrentPage] = useState(1);
  const [dashboardHeaderData, setDashboardHeaderData] = useState({});
  const [dashboardMemberData, setDashboardMemberHeaderData] = useState({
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
    const month = String(now.getMonth() + 1).padStart(2, '0');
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

        setDashboardHeaderData(dashboardData?.headerData || {});
        setDashboardMemberHeaderData(
          dashboardData?.memberdData || { totalCounts: 0, memberList: [] }
        );
        setTotalRecords(dashboardData?.memberdData?.totalCounts);
      } else {
        setDashboardHeaderData({});
        setDashboardMemberHeaderData({});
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
      value: dashboardHeaderData?.totalTargetHours ?? 0,
      themeColor: 'orange',
    },
    {
      title: 'LOGGED HOURS',
      value: dashboardHeaderData?.totalLoggedHours ?? 0,
      themeColor: 'blueShade',
    },
    {
      title: 'BILLABLE HOURS',
      value: dashboardHeaderData?.totalMemberBillableHours ?? 0,
      themeColor: 'blueShade',
    },
    {
      title: 'UNDER/OVER',
      value: dashboardHeaderData?.underOver ?? 0,
      themeColor: 'blueShade',
    },
  ];

  const handleMonthSelect = (date) => {
    if (!date) {
      const today = new Date();
      const month = today.getMonth() + 1;
      const year = today.getFullYear();
      date = `${year}-${month.toString().padStart(2, '0')}`;
    } else {
      date = dayjs(date).format('YYYY-MM');
    }

    setSelectedMonth(date);
    setCurrentPage(1);
  };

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

            <AntDatePicker
              picker="month"
              value={selectedMonth}
              onChange={handleMonthSelect}
            />
          </div>
        </div>

        <MatrixCard
          metrics={matrixMetrics}
          className="px-3 sm:px-6 md:px-8 mt-4"
        />

        <div className="mb-4 pt-[20px] px-3 sm:px-6 md:px-8">
          <ProgressBar
            totalTargetHours={dashboardHeaderData?.totalTargetHours}
            billableHoursPercentage={
              dashboardHeaderData?.billableHoursPercentage
            }
            totalMemberBillableHours={
              dashboardHeaderData?.totalMemberBillableHours
            }
            loggedHoursPercentage={dashboardHeaderData?.loggedHoursPercentage}
            title={`${dashboardHeaderData?.projectsCount || 0} Projects - ${
              dashboardHeaderData?.tasksCount || 0
            } Tasks`}
          />
        </div>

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
                profileIcon,
                billableHoursPercentage,
                loggedHoursPercentage,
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
