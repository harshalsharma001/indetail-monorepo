'use client';
import {
  ClientCard,
  CommonLayout,
  images,
  MatrixCard,
  ProgressBar,
  STATUS_CODES,
  UserContext,
} from '@in-detail/shared';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useContext, useEffect, useRef, useState } from 'react';
import { fetchAdminDashboardDetails } from '../../../../shared/src/services/APIClient';
// import DatePicker from 'react-datepicker';
// import {
//   formatToValue,
//   parseToDate,
// } from '../../../../shared/src/commonFunction/CommonFunction';

import { DatePicker } from 'antd';
import dayjs from 'dayjs';
import 'antd/dist/reset.css';

const AdminTeamMember = ({ memberId, monthYear, page, isShowMemberLog }) => {
  const { setIsLoading } = useContext(UserContext);
  const router = useRouter();
  const datePickerRef = useRef(null);

  const [selectedMonth, setSelectedMonth] = useState(monthYear || '');

  const [currentPage, setCurrentPage] = useState(1);

  const [dashboardHeaderData, setDashboardHeaderData] = useState({});
  const [dashboardMemberData, setDashboardMemberData] = useState({});

  // const handleMonthSelect = (value) => {
  //   // If cleared (value is empty), use current month
  //   if (!value) {
  //     const today = new Date();
  //     const month = today.getMonth() + 1; // 0-based
  //     const year = today.getFullYear();
  //     value = `${year}-${month.toString().padStart(2, '0')}`;
  //   }
  //   setSelectedMonth(value);

  //   setCurrentPage(1);

  //   const params = {
  //     memberId,
  //     monthYear: value,
  //     page,
  //   };
  //   getAdminDashboardDetails(params);
  // };

  const handleMonthSelect = (date) => {
    if (!date) {
      const today = new Date();
      const month = today.getMonth() + 1;
      const year = today.getFullYear();
      const formattedValue = `${year}-${month.toString().padStart(2, '0')}`;
      setSelectedMonth(formattedValue);
      getAdminDashboardDetails({
        memberId,
        monthYear: formattedValue,
        page: 1,
      });
      return;
    }

    const formattedValue = dayjs(date).format('YYYY-MM');
    setSelectedMonth(formattedValue);

    const params = {
      memberId,
      monthYear: formattedValue,
      page: 1,
    };
    getAdminDashboardDetails(params);
  };

  const getAdminDashboardDetails = async (params) => {
    const parameterToPass = params?.memberId
      ? params
      : { memberId, monthYear: selectedMonth, page };

    try {
      setIsLoading(true);

      const response = await fetchAdminDashboardDetails(parameterToPass);

      if (response?.data?.code === STATUS_CODES.SUCCESS && response.data) {
        const memberData = response?.data?.data?.memberProjectsData;
        setDashboardHeaderData(memberData?.headerData);
        setDashboardMemberData(memberData?.timeSheetData);
      }
      if (response?.data?.code === STATUS_CODES.MEMBER_DELETED_BY_ADMIN) {
        router.push('/dashboard');
        return;
      }
    } catch (error) {
      console.error('Error fetching admin dashboard details:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const params = {
      memberId,
      monthYear: monthYear,
      page,
    };
    getAdminDashboardDetails(params);
  }, []);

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
                <div className="relative flex flex-col">
                  {/* <DatePicker
                    ref={datePickerRef}
                    selected={parseToDate(selectedMonth)}
                    onChange={(date) => handleMonthSelect(formatToValue(date))}
                    dateFormat="MMMM yyyy"
                    showMonthYearPicker
                    placeholderText="Select Month"
                    onKeyDown={(e) => e.preventDefault()}
                    todayButton="This Month"
                    className="w-full h-[36px] sm:h-[38px] px-3 pr-8 bg-[#F0F0F0] text-[13px] sm:text-[14px] text-black font-normal border border-gray-200 hover:bg-gray-100 transition-colors duration-150"
                  /> */}

                  <DatePicker
                    ref={datePickerRef}
                    picker="month"
                    onChange={handleMonthSelect}
                    placeholder="Select Month"
                    format="MMMM YYYY"
                    value={
                      selectedMonth ? dayjs(selectedMonth, 'YYYY-MM') : null
                    }
                    suffixIcon={null}
                    className="w-[200px] sm:w-[220px] h-[36px] sm:h-[38px] px-3 pr-8 bg-[#F0F0F0] 
    text-[13px] sm:text-[14px] text-black font-normal border border-gray-200 
    hover:bg-gray-100 transition-colors duration-150"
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

                <div
                  onClick={() => router.push('/projects/add-projects')}
                  className=" w-[26px] h-[26px] sm:w-[36px] sm:h-[36px]  relative cursor-pointer "
                >
                  <Image
                    src={images.iconAdd}
                    alt="icon add"
                    fill
                    className="object-contain ml-1.5 cursor-pointer"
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
              totalTargetHours={dashboardHeaderData?.totalTargetHours}
              totalMemberBillableHours={
                dashboardHeaderData?.totalMemberBillableHours
              }
              billableHoursPercentage={
                dashboardHeaderData?.billableHoursPercentage
              }
              loggedHoursPercentage={dashboardHeaderData?.loggedHoursPercentage}
              title={`${dashboardHeaderData?.projectsCount || 0} Projects - ${
                dashboardHeaderData?.TasksCount || 0
              } Tasks`}
            />
          </div>

          <div className="px-3 sm:px-6 md:px-8">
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
                    memberId={memberId}
                    isProjectActive={project?.isActive}
                    isShowMemberLog={isShowMemberLog}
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
