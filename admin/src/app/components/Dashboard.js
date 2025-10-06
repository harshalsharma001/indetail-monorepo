'use client';
import { useContext, useEffect, useRef, useState } from 'react';
import {
  CommonLayout,
  images,
  MatrixCard,
  Pagination,
  ProgressBar,
} from '@in-detail/shared';
import { UserContext, STATUS_CODES } from '@in-detail/shared';
import { fetchAdminDashboardList } from '../../../../shared/src/services/APIClient';
import {
  formatDate,
  formatToValue,
  parseToDate,
} from '../../../../shared/src/commonFunction/CommonFunction';
import Image from 'next/image';

// import DatePicker from 'react-datepicker';
// import 'react-datepicker/dist/react-datepicker.css';
import { DatePicker } from 'antd';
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

  const { MonthPicker } = DatePicker;
  const datePickerRef = useRef(null);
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
    // setCurrentPage(1);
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

            {/* <div className="relative flex flex-col">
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
            </div> */}

            <div className="relative flex flex-col">
              <DatePicker
                ref={datePickerRef}
                picker="month"
                onChange={handleMonthSelect}
                placeholder="Select Month"
                format="MMMM YYYY"
                value={selectedMonth ? dayjs(selectedMonth, 'YYYY-MM') : null}
                suffixIcon={null}
                className="w-[200px] sm:w-[220px] h-[36px] sm:h-[38px] px-3 pr-8 bg-[#F0F0F0] 
      text-[13px] sm:text-[14px] text-black font-normal border border-gray-200 
      hover:bg-gray-100 transition-colors duration-150"
              />

              <div
                className="absolute top-[50%] right-3 -translate-y-1/2 flex items-center justify-center cursor-pointer z-10"
                onClick={() => datePickerRef.current.focus()}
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

        {/* Progress Bar */}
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
                profileIcon,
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
