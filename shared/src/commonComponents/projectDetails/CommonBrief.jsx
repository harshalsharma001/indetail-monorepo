'use client';

import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { HiOutlineDotsHorizontal } from 'react-icons/hi';
import { BsLink } from 'react-icons/bs';
import CommonLayout from '../../layout/CommonLayout';
import MonthDropdown from '../MonthDropdown';
import MatrixCard from '../MatrixCard';
import ProgressBar from '../ProgressBar';
import ProjectTabs from './ProjectTabs';

function CommonBrief() {
  const router = useRouter();
  const [selectedMonth, setSelectedMonth] = useState('December 2025');
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(11);
  const tabs = ['TIMESHEET', 'BRIEF'];

  const [activeTab, setActiveTab] = useState('TIMESHEET');

  const matrixMetrics = [
    {
      title: 'TARGET HOURS',
      value: 0,
      themeColor: 'orange',
    },
    {
      title: 'LOGGED HOURS',
      value: 0,
      themeColor: 'blueShade',
    },
    {
      title: 'BILLABLE HOURS',
      value: 0,
      themeColor: 'blueShade',
    },
    {
      title: 'UNDER/OVER',
      value: 0,
      themeColor: 'blueShade',
    },
  ];
  const handleMonthSelect = (month, index) => {
    setSelectedMonth(month);
    setSelectedMonthIndex(index);
    console.log(`Selected month: ${month}, Index: ${index}`);
  };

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
                      WEBSITE REVAMP
                    </span>
                    <span className="ml-[15px] w-[60.25px] h-[13px] font-semibold text-[white] bg-[#269CCD] rounded-[3px] p-[5px] text-[11px]">
                      PR00032
                    </span>

                    <span className="ml-[15px] w-[60.25px] h-[13px] font-semibold text-[white] text-[11px] bg-[#F39200] rounded-[3px] p-[5px]">
                      CE00032
                    </span>

                    <span className="ml-[15px] w-[60.25px] h-[13px] font-semibold text-[white] text-[11px] bg-[#8DA411] rounded-[3px] p-[5px]">
                      IN00032
                    </span>
                  </span>
                  <div className="ml-auto">
                    <MoreIconWhite />
                  </div>
                </div>

                <div className="text-[14px] text-[#000000] font-normal space-y-3  p-3">
                  <p>
                    <strong>Install Wordpress</strong> theme and plugins and
                    setup server and prepare for content and test. Ensure all
                    functionsInstall Wordpress theme and plugins and setup
                    server and prepare for content and test. Ensure all
                    functionInstall Wordpress theme and plugins and setup server
                    and prepare for content and test. Ensure all functions in
                    place.
                  </p>
                  <p>
                    Install Wordpress theme and plugins and setup server and
                    prepare for content and test. Ensure all functionsInstall
                    Wordpress theme and plugins and setup server and prepare for
                    content and test. Ensure all functionInstall Wordpress theme
                    and plugins and setup server and prepare for content and
                    test. Ensure all functions in place.
                  </p>
                  <p>
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry. Lorem Ipsum has been the industry
                    standard dummy text ever since the 1500 when an unknown
                    printer took a galley of type and scrambled it to make a
                    type specimen book Lorem Ipsum is simply dummy text of the
                    printing and typesetting industry. Lorem Ipsum has been the
                    industry standard dummy text ever since the 1500s, when an
                    unknown printer took a galley of type and scrambled it to
                    make a type specimen book. It has survived not only five
                    centuries, but also the leap into electronic typesetting,
                    remaining essentially unchanged. It was popularised in the
                    1960s with the release of Letraset sheets containing Lorem
                    Ipsum passages, and more recently with desktop publishing
                    software like Aldus PageMaker including versions of Lorem
                    Ipsum.
                  </p>
                </div>
              </div>

              {/* Info Grid - Responsive */}
              <div className="bg-[#F1F1F1] rounded-[6px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 p-3 sm:p-4 text-sm text-gray-700 mt-5">
                <div>
                  <p className="font-medium text-[#2381A9] text-[13px] sm:text-[13px] mb-1">
                    Client
                  </p>
                  <p className="text-[#000000] text-[15px] sm:text-[15px] font-medium">
                    Woodrow Wilson
                  </p>
                </div>
                <div>
                  <p className="font-medium text-[#2381A9] text-[12px] sm:text-[13px] mb-1">
                    Start Month
                  </p>
                  <p className="text-[#000000] text-[14px] sm:text-[15px] font-medium">
                    June 2025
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
                    CE000123
                  </p>
                  <p className="text-[#000000] text-[14px] sm:text-[15px] font-medium">
                    IN789780
                  </p>
                </div>
                <div>
                  <p className="font-medium text-[#2381A9] text-[12px] sm:text-[13px] mb-1">
                    Team Members
                  </p>
                  <p className="text-[#000000] text-[14px] sm:text-[15px] font-medium">
                    Angela Manson
                  </p>
                  <p className="text-[#000000] text-[14px] sm:text-[15px] font-medium">
                    Belinda Peters
                  </p>
                  <p className="text-[#000000] text-[14px] sm:text-[15px] font-medium">
                    Daniella Wilson
                  </p>
                </div>
                <div>
                  <p className="font-medium text-[#2381A9] text-[12px] sm:text-[13px] mb-1">
                    Project Title
                  </p>
                  <p className="text-[#000000] text-[14px] sm:text-[15px] font-medium">
                    Big Website Update
                  </p>
                </div>
                <div>
                  <p className="font-medium text-[#2381A9] text-[12px] sm:text-[13px] mb-1">
                    Deadline
                  </p>
                  <p className="text-[#000000] text-[14px] sm:text-[15px] font-medium">
                    Fri 23 Aug 2025
                  </p>
                </div>
                <div>
                  <p className="font-medium text-[#2381A9] text-[12px] sm:text-[13px] mb-1">
                    Purchase Order
                  </p>
                  <p className="text-[#000000] text-[14px] sm:text-[15px] font-medium">
                    None
                  </p>
                </div>
                <div>
                  <p className="font-medium text-[#2381A9] text-[12px] sm:text-[13px] mb-1">
                    Team can Add Tasks
                  </p>
                  <p className="text-[#000000] text-[14px] sm:text-[15px] font-medium">
                    Off
                  </p>
                </div>
                <div>
                  <p className="font-medium text-[#2381A9] text-[12px] sm:text-[13px] mb-1">
                    Project Type
                  </p>
                  <p className="text-[#000000] text-[14px] sm:text-[15px] font-medium">
                    Single Project
                  </p>
                </div>
                <div>
                  <p className="font-medium text-[#2381A9] text-[12px] sm:text-[13px] mb-1">
                    Project Rate
                  </p>
                  <p className="text-[#000000] text-[14px] sm:text-[15px] font-medium">
                    850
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
