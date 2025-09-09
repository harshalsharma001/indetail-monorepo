'use client';

import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { formatMonthYear } from '../../commonFunction/CommonFunction';

function CommonBrief({ projectDetails }) {
  const [activeTab, setActiveTab] = useState('TIMESHEET');

  const pathname = usePathname();

  useEffect(() => {
    if (pathname === '/single-project') {
      setActiveTab('TIMESHEET');
    } else if (pathname === '/company-brief') {
      setActiveTab('BRIEF');
    }
  }, [pathname]);

  const MoreIconWhite = () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 13.125C11.3787 13.125 10.875 12.6213 10.875 12C10.875 11.3787 11.3787 10.875 12 10.875C12.6213 10.875 13.125 11.3787 13.125 12C13.125 12.6213 12.6213 13.125 12 13.125Z"
        fill="white"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M18 13.125C17.3787 13.125 16.875 12.6213 16.875 12C16.875 11.3787 17.3787 10.875 18 10.875C18.6213 10.875 19.125 11.3787 19.125 12C19.125 12.6213 18.6213 13.125 18 13.125Z"
        fill="white"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M6 13.125C5.37868 13.125 4.875 12.6213 4.875 12C4.875 11.3787 5.37868 10.875 6 10.875C6.62132 10.875 7.125 11.3787 7.125 12C7.125 12.6213 6.62132 13.125 6 13.125Z"
        fill="white"
      />
    </svg>
  );
  return (
    <div className="w-full">
      <div className="bg-white">
        <div className="">
          {/* Main Content - Responsive */}
          <div className="pb-6 sm:pb-8 mt-6">
            <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-3 sm:mb-2">
              Brief
            </h2>

            <div className="">
              <div className="bg-[#f7f7f7] ">
                <div className="bg-[#2489B3]  px-4 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between text-white text-sm font-medium mb-2">
                  <span className="text-white text-sm">
                    <span className="font-bold text-[16px] text-[#ffffff]">
                      {projectDetails?.projectTitle}
                    </span>

                    {projectDetails.projectNumber && (
                      <span className="ml-[15px] w-[60.25px] h-[13px] font-semibold text-[white] bg-[#269CCD] rounded-[3px] p-[5px] text-[11px]">
                        PR{projectDetails.projectNumber}
                      </span>
                    )}

                    {projectDetails.estimate && (
                      <span className="ml-[15px] w-[60.25px] h-[13px] font-semibold text-[white] text-[11px] bg-[#F39200] rounded-[3px] p-[5px]">
                        CE{projectDetails.estimate}
                      </span>
                    )}

                    {projectDetails.invoice && (
                      <span className="ml-[15px] w-[60.25px] h-[13px] font-semibold text-[white] text-[11px] bg-[#8DA411] rounded-[3px] p-[5px]">
                        IN{projectDetails.invoice}
                      </span>
                    )}
                  </span>
                  {/* <div className="ml-auto">
                    <MoreIconWhite />
                  </div> */}
                </div>

                <div className="text-[14px] text-[#000000] font-normal space-y-3  p-3">
                  <p>{projectDetails?.brief}</p>
                </div>
              </div>

              {/* Info Grid - Responsive */}

              <div className="bg-[#F1F1F1] rounded-[6px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 p-3 sm:p-4 text-sm text-gray-700 mt-5">
                <div>
                  <p className="font-medium text-[#2381A9] text-[13px] sm:text-[13px] mb-1">
                    Client
                  </p>
                  <p className="text-[#000000] text-[15px] sm:text-[15px] font-medium">
                    {projectDetails?.clientName
                      ? projectDetails?.clientName
                      : 'NA'}
                  </p>
                </div>
                <div>
                  <p className="font-medium text-[#2381A9] text-[12px] sm:text-[13px] mb-1">
                    Start Month
                  </p>
                  <p className="text-[#000000] text-[14px] sm:text-[15px] font-medium">
                    {/* {projectDetails?.startDate
                      ? projectDetails?.startDate
                      : 'NA'} */}

                    {formatMonthYear(projectDetails?.startDate)}
                  </p>
                </div>
                <div>
                  <p className="font-medium text-[#2381A9] text-[12px] sm:text-[13px] mb-1">
                    Approval / CE / IN
                  </p>
                  <p className="text-[#000000] text-[14px] sm:text-[15px] font-medium">
                    Email
                  </p>
                  <p className="text-[#000000] text-[14px] sm:text-[15px] font-medium">
                    {projectDetails?.estimate ? projectDetails?.estimate : 'NA'}
                  </p>
                  <p className="text-[#000000] text-[14px] sm:text-[15px] font-medium">
                    {projectDetails?.invoice ? projectDetails?.invoice : 'NA'}
                  </p>
                </div>
                <div>
                  <p className="font-medium text-[#2381A9] text-[12px] sm:text-[13px] mb-1">
                    Team Members
                  </p>
                  <div>
                    {projectDetails?.teamMembers?.length > 0 ? (
                      projectDetails.teamMembers.map((member) => (
                        <p
                          key={member.memberId}
                          className="text-[#000000] text-[14px] sm:text-[15px] font-medium"
                        >
                          {member.name}
                        </p>
                      ))
                    ) : (
                      <p className="text-[#000000] text-[14px] sm:text-[15px] font-medium">
                        NA
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <p className="font-medium text-[#2381A9] text-[12px] sm:text-[13px] mb-1">
                    Project Title
                  </p>
                  <p className="text-[#000000] text-[14px] sm:text-[15px] font-medium">
                    {projectDetails?.projectTitle
                      ? projectDetails?.projectTitle
                      : 'NA'}
                  </p>
                </div>
                <div>
                  <p className="font-medium text-[#2381A9] text-[12px] sm:text-[13px] mb-1">
                    Deadline
                  </p>
                  <p className="text-[#000000] text-[14px] sm:text-[15px] font-medium">
                    {formatMonthYear(projectDetails?.deadlineDate)}
                  </p>
                </div>
                <div>
                  <p className="font-medium text-[#2381A9] text-[12px] sm:text-[13px] mb-1">
                    Purchase Order
                  </p>
                  <p className="text-[#000000] text-[14px] sm:text-[15px] font-medium break-all">
                    {projectDetails?.purchaseOrderNumber
                      ? projectDetails?.purchaseOrderNumber
                      : 'NA'}
                  </p>
                </div>
                <div>
                  <p className="font-medium text-[#2381A9] text-[12px] sm:text-[13px] mb-1">
                    Team can Add Tasks
                  </p>
                  <p className="text-[#000000] text-[14px] sm:text-[15px] font-medium">
                    {projectDetails?.addTasks ? 'ON' : 'OFF'}
                  </p>
                </div>
                <div>
                  <p className="font-medium text-[#2381A9] text-[12px] sm:text-[13px] mb-1">
                    Project Type
                  </p>
                  <p className="text-[#000000] text-[14px] sm:text-[15px] font-medium">
                    {projectDetails?.projectType}
                  </p>
                </div>
                <div>
                  <p className="font-medium text-[#2381A9] text-[12px] sm:text-[13px] mb-1">
                    Project Rate
                  </p>
                  <p className="text-[#000000] text-[14px] sm:text-[15px] font-medium">
                    {projectDetails?.defaultHourlyRate
                      ? projectDetails?.defaultHourlyRate
                      : 'NA'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CommonBrief;
