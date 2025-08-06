'use client';

import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FiMoreHorizontal } from 'react-icons/fi';
import { CgHashtag } from 'react-icons/cg';
import { MdOutlineAccessTime } from 'react-icons/md';
import { FaRegCircleCheck } from 'react-icons/fa6';
import { MdWbSunny } from 'react-icons/md';
import { MdMoreHoriz } from 'react-icons/md';
import { images } from '../../../../shared/src/utils/Images';
import {
  ClientCard,
  MatrixCard,
  MonthDropdown,
  ProgressBar,
} from '@in-detail/shared';

export default function SingleProject() {
  const router = useRouter();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const tabs = ['TIMESHEET', 'BRIEF'];
  const [activeTab, setActiveTab] = useState('TIMESHEET');

  const SunIcon = () => (
    <div className="w-[30px] h-[30px] rounded-[50%] bg-[#E0F2F9] flex justify-center items-center">
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M11.25 1.25C11.25 0.5 10.75 0 10 0C9.25 0 8.75 0.5 8.75 1.25V3.75C8.75 4.5 9.25 5 10 5C10.75 5 11.25 4.5 11.25 3.75V1.25Z"
          fill="black"
        />
        <path
          d="M10 15C9.25 15 8.75 15.5 8.75 16.25V18.75C8.75 19.5 9.25 20 10 20C10.75 20 11.25 19.5 11.25 18.75V16.25C11.25 15.5 10.75 15 10 15Z"
          fill="black"
        />
        <path
          d="M6.5 4.75L4.75 2.875C4.25 2.5 3.375 2.5 2.875 2.875C2.5 3.375 2.5 4.25 2.875 4.75L4.625 6.5C5.125 7 5.875 7 6.375 6.5C7 6 7 5.125 6.5 4.75Z"
          fill="black"
        />
        <path
          d="M15.25 17.125C15.75 17.625 16.5 17.625 17 17.125C17.5 16.625 17.5 15.875 17 15.375L15.25 13.625C14.75 13.125 14 13.125 13.5 13.625C13 14.125 13 14.875 13.5 15.375L15.25 17.125Z"
          fill="black"
        />
        <path
          d="M0 10C0 10.75 0.5 11.25 1.25 11.25H3.75C4.5 11.25 5 10.75 5 10C5 9.25 4.5 8.75 3.75 8.75H1.25C0.5 8.75 0 9.25 0 10Z"
          fill="black"
        />
        <path
          d="M20 10C20 9.25 19.5 8.75 18.75 8.75H16.25C15.5 8.75 15 9.25 15 10C15 10.75 15.5 11.25 16.25 11.25H18.75C19.5 11.25 20 10.75 20 10Z"
          fill="black"
        />
        <path
          d="M4.75 17.125L6.5 15.375C7 14.875 7 14.125 6.5 13.625C6 13.125 5.25 13.125 4.75 13.625L3 15.375C2.5 15.875 2.5 16.625 3 17.125C3.375 17.5 4.25 17.5 4.75 17.125Z"
          fill="black"
        />
        <path
          d="M15.25 2.875L13.5 4.625C13 5.125 13 5.875 13.5 6.375C14 6.875 14.75 6.875 15.25 6.375L17 4.625C17.5 4.125 17.5 3.375 17 2.875C16.625 2.5 15.75 2.5 15.25 2.875Z"
          fill="black"
        />
      </svg>
    </div>
  );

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

  const [selectedMonth, setSelectedMonth] = useState('December 2025');
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(11);

  const handleMonthSelect = (month, index) => {
    setSelectedMonth(month);
    setSelectedMonthIndex(index);
  };

  const pathname = usePathname();

  useEffect(() => {
    if (pathname === '/single-project') {
      setActiveTab('TIMESHEET');
    } else if (pathname === '/company-brief') {
      setActiveTab('BRIEF');
    }
  }, [pathname]);

  const taskList = [
    {
      description:
        'Install Wordpress theme and plugins and setup server and prepare for content and test. Ensure all functions in place Install Wordpress theme and plugins and setup server and prepare for content and test. Ensure all functions in place',
      date: null,
      logged: 0,
      billable: 4,
      variance: 0,
      bg: 'bg-[#F9F9F9]',
      invoice: 'IN00000',
    },
    {
      description:
        'Install Wordpress theme and plugins and setup server and prepare for content and test. Ensure all functions in place Install Wordpress theme and plugins and setup server and prepare for content and test. Ensure all functions in place',
      date: null,
      logged: 0,
      billable: 4,
      variance: 0,
      bg: 'bg-[#F9F9F9]',
      invoice: 'IN00000',
    },
    {
      description: 'Install Wordpress theme and plugins and setup server.',
      date: null,
      logged: 0,
      billable: 10,
      variance: 0,
      bg: 'bg-[#F9F9F9]',
      invoice: 'IN00000',
    },
    {
      description:
        'Install Wordpress theme and plugins and setup server and prepare for content and test. Ensure all functions in place',
      date: '22/05/2025',
      logged: 0,
      billable: 4,
      variance: 0,
      bg: 'bg-[#F6F2BB]',
      invoice: null,
    },

    {
      description:
        'Install Wordpress theme and plugins and setup server and prepare for content and test. Ensure all functions in place',
      date: '22/05/2025',
      logged: 0,
      billable: 4,
      variance: 0,
      bg: 'bg-[#F6F2BB]',
      invoice: null,
    },

    {
      description: 'Install Wordpress theme and plugins and setup server.',
      date: null,
      logged: 0,
      billable: 10,
      variance: 0,
      bg: 'bg-[#F9F9F9]',
      invoice: 'IN00000',
    },
    {
      description:
        'Install Wordpress theme and plugins and setup server Install Wordpress theme and plugins and setup server Install Wordpress theme and plugins and setup server.',
      date: null,
      logged: 0,
      billable: 10,
      variance: 0,
      bg: 'bg-[#F9F9F9]',
      invoice: 'IN00000',
    },
    {
      description: 'Install Wordpress theme and plugins and setup server.',
      date: null,
      logged: 0,
      billable: 10,
      variance: 0,
      bg: 'bg-[#F9F9F9]',
      invoice: 'IN00000',
    },

    {
      description:
        'Install Wordpress theme and plugins and setup server and prepare for content and test. Ensure all functions in place',
      date: '22/05/2025',
      logged: 0,
      billable: 4,
      variance: 0,
      bg: 'bg-[#F6F2BB]',
      invoice: null,
    },
  ];

  const handleClick = () => {
    router.push('/');
  };

  return (
    <>
      <div className="w-full  max-w-[100vw] overflow-x-hidden p-4 sm:p-6">
        <div className="relative w-full bg-white rounded-md">
          {/* Logo */}
          {/* <div className="flex flex-col lg:flex-row items-start gap-6 lg:gap-10"> */}
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6 lg:gap-10">
            <div className="flex-shrink-0" onClick={handleClick}>
              <Image
                src={images.clientLogo}
                alt="Logo"
                width={171}
                height={222}
                className="object-contain"
              />
            </div>

            <div className="pt-[30px] w-full lg:w-auto">
              {/* Project Title and Month */}
              <div className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-6 text-center sm:text-left pt-[14px]">
                <h1 className="text-[#000000] text-[31px] sm:text-[27px] font-normal">
                  Project #623
                </h1>
                <div className="w-full sm:w-[160px] max-w-[200px] mx-auto sm:mx-0">
                  <MonthDropdown
                    selectedMonth={selectedMonth}
                    onMonthSelect={handleMonthSelect}
                    className="w-full"
                  />
                </div>
              </div>

              {/* Metrics */}
              <div className="pt-[20px] w-full ">
                <MatrixCard
                  metrics={[
                    { title: 'TEAM MEMBERS', value: 3, themeColor: 'orange' },
                    {
                      title: 'LOGGED HOURS',
                      value: '34:15',
                      themeColor: 'blue',
                    },
                    {
                      title: 'BILLABLE HOURS',
                      value: '40:00',
                      themeColor: 'blue',
                    },
                    { title: 'UNDER', value: '5:45', themeColor: 'darkBlue' },
                  ]}
                  className="p-0 px-0 sm:px-0 md:px-0 mt-0"
                />

                {/* Progress Bar */}
                <div className="mb-4 pt-[20px]">
                  <ProgressBar
                    totalHours={44}
                    completedHours={32}
                    loggedPercent={82.5}
                    billablePercent={83}
                    title="Single - Active"
                  />
                </div>

                {/* Tabs + Legend */}
                <div className="w-full mt-6">
                  <div className="flex flex-col sm:flex-row justify-between items-center flex-wrap gap-y-4">
                    {/* Tabs (Left) */}
                    <div className="flex items-center">
                      {tabs.map((tab, index) => (
                        <button
                          key={tab}
                          onClick={() => setActiveTab(tab)}
                          className={`px-2 py-1 ${
                            activeTab === tab
                              ? 'font-bold text-[#000000]'
                              : 'text-[#000000] hover:text-[#2489B3]'
                          }`}
                          style={{ fontSize: '12px' }}
                        >
                          {tab}
                          {index < tabs.length - 1 && (
                            <span className="ml-4 text-[#000000]">|</span>
                          )}
                        </button>
                      ))}
                    </div>
                    {/* Legend (Centered) */}
                    {activeTab === 'TIMESHEET' && (
                      <div className="flex-1 flex justify-center items-center flex-wrap gap-x-4 gap-y-2">
                        <span className="text-black text-xs font-normal">
                          All Tasks
                        </span>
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
                    )}
                  </div>
                </div>

                {activeTab === 'TIMESHEET' ? (
                  <>
                    {/* Task Section */}
                    <div className="mt-3">
                      <div className="px-1 py-2">
                        <h2 className="text-[#000000] text-[21px] font-normal">
                          WilsonStone
                        </h2>
                      </div>

                      <div className="bg-[#f7f7f7] overflow-hidden">
                        {/* Project Header */}
                        <div className="bg-[#2489b3] px-3 py-2 text-white text-sm flex flex-wrap items-center gap-2 sm:flex-nowrap sm:h-[42px] sm:gap-4 sm:text-sm">
                          <span className="font-bold text-[14px] sm:text-[16px]">
                            WEBSITE REVAMP
                          </span>

                          <span className="bg-[#269CCD] text-[10px] sm:text-[11px] font-semibold rounded-[3px] px-[10px] py-[2px]">
                            PR00032
                          </span>
                          <span className="bg-[#F39200] text-[10px] sm:text-[11px] font-semibold rounded-[3px] px-[10px] py-[2px]">
                            CE00032
                          </span>
                          <span className="bg-[#8DA411] text-[10px] sm:text-[11px] font-semibold rounded-[3px] px-[10px] py-[2px]">
                            IN00032
                          </span>

                          <div className="ml-auto sm:ml-auto w-full sm:w-auto flex justify-end">
                            <MoreIconWhite />
                          </div>
                        </div>

                        {/* Table Headers */}
                        <div className="flex text-[9px] font-medium text-black bg-[#C5C5C5] py-2 px-2 min-w-[768px]">
                          <div className="flex-1 text-left">TASK</div>
                          <div className="w-[110px] text-center">STATUS</div>
                          <div className="w-[60px] text-center">LOGGED</div>
                          <div className="w-[60px] text-center">BILLABLE</div>
                          <div className="w-[60px] text-center">VARIANCE</div>
                          <div className="w-[86px] text-center">TM</div>
                          <div className="w-[102px] text-center">INVOICE</div>
                        </div>

                        {/* Task Rows */}
                        <div className="bg-[#e5e5e5] border-x border-[#D9D9D9] overflow-x-auto">
                          {taskList.map((task, idx) => (
                            <div
                              key={idx}
                              className="flex min-w-[768px] items-stretch border-b border-[#c5c5c5]"
                            >
                              {/* TASK COLUMN */}
                              <div className={`${task.bg} flex-1 px-3 py-3`}>
                                {/* <p className="text-black text-[13px] leading-4 line-clamp-3 break-words max-h-[55px] overflow-y-auto pr-1">
                              {task.description}
                            </p> */}
                                <div className={`${task.bg} flex-1 px-1 py-3`}>
                                  <p
                                    className={`
                                text-black text-[13px] leading-4 break-words pr-1
                                line-clamp-3 overflow-hidden
                              `}
                                  >
                                    {task.description}
                                  </p>
                                </div>
                              </div>

                              {/* STATUS */}

                              <div
                                className={`${task.bg} w-[110px] px-2 py-3 flex flex-col items-center justify-center gap-1`}
                              >
                                {/* Date (if present) */}
                                {task.date && (
                                  <p className="text-[12px] text-[#000000] text-center font-normal">
                                    {task.date}
                                  </p>
                                )}

                                {/* Conditional Icons - only if bg is NOT yellow */}
                                {task.bg !== 'bg-[#F6F2BB]' && (
                                  <div className="flex items-center justify-center gap-2">
                                    {idx === 0 && (
                                      <SunIcon className="w-[22px] h-[22px]" />
                                    )}

                                    {idx === 1 && (
                                      <SunIcon className="w-[22px] h-[22px]" />
                                    )}
                                    {idx === 2 && (
                                      <MdOutlineAccessTime
                                        className="w-[30px] h-[30px] p-[6px] rounded-full text-black"
                                        style={{ backgroundColor: '#E2E2E2' }}
                                      />
                                    )}
                                    {idx === 5 && (
                                      <FaRegCircleCheck
                                        className="w-[30px] h-[30px] p-[6px] rounded-full text-black"
                                        style={{ backgroundColor: '#E6EFB5' }}
                                      />
                                    )}

                                    {idx === 6 && (
                                      <CgHashtag
                                        className="w-[30px] h-[30px] p-[6px] rounded-full text-black"
                                        style={{
                                          backgroundColor:
                                            'rgba(207, 222, 229, 1)',
                                        }}
                                      />
                                    )}

                                    {idx === 7 && (
                                      <FaRegCircleCheck
                                        className="w-[30px] h-[30px] p-[6px] rounded-full text-black"
                                        style={{ backgroundColor: '#E6EFB5' }}
                                      />
                                    )}
                                  </div>
                                )}
                              </div>

                              {/* LOGGED */}
                              <div
                                className={`${task.bg} w-[60px] px-3 py-3 text-center text-[#000000] text-[13px] font-bold flex items-center justify-center`}
                              >
                                {task.logged}
                              </div>

                              {/* BILLABLE */}
                              <div
                                className={`${task.bg} w-[60px] px-3 py-3 text-center text-[#000000] text-[13px] font-bold flex items-center justify-center`}
                              >
                                {task.billable}
                              </div>

                              {/* VARIANCE */}
                              <div
                                className={`${task.bg} w-[60px] px-3 py-3 text-center text-[#000000] text-[13px] font-bold flex items-center justify-center`}
                              >
                                {task.variance}
                              </div>

                              {/* TM */}
                              <div
                                className={`${task.bg} w-[86px] px-3 py-3 text-center text-[#000000] text-[13px] font-medium flex items-center justify-center`}
                              >
                                ID
                              </div>

                              {/* INVOICE */}
                              <div
                                className={`${task.bg} w-[102px] px-3 py-3 text-center text-[#000000] text-[13px] font-medium flex items-center justify-center`}
                              >
                                {task.invoice || (
                                  <FiMoreHorizontal
                                    size={18}
                                    className="text-black"
                                  />
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <h2 className="text-[20px] sm:text-[24px] font-normal text-[#000000] mt-4 ml-1 mb-2">
                        Brief
                      </h2>
                      {/* Brief Section */}
                      <div className="bg-[#f7f7f7] ">
                        {/* Project Header */}
                        <div className="bg-[#2489b3] px-3 py-2 text-white text-sm flex flex-wrap items-center gap-2 sm:flex-nowrap sm:h-[42px] sm:gap-4 sm:text-sm">
                          <span className="font-bold text-[14px] sm:text-[16px]">
                            WEBSITE REVAMP
                          </span>

                          <span className="bg-[#269CCD] text-[10px] sm:text-[11px] font-semibold rounded-[3px] px-[10px] py-[2px]">
                            PR00032
                          </span>
                          <span className="bg-[#F39200] text-[10px] sm:text-[11px] font-semibold rounded-[3px] px-[10px] py-[2px]">
                            CE00032
                          </span>
                          <span className="bg-[#8DA411] text-[10px] sm:text-[11px] font-semibold rounded-[3px] px-[10px] py-[2px]">
                            IN00032
                          </span>

                          <div className="ml-auto sm:ml-auto w-full sm:w-auto flex justify-end">
                            <MoreIconWhite />
                          </div>
                        </div>

                        <div className="text-[14px] text-[#000000] font-normal space-y-3  p-3">
                          <p className="text-[14px] font-normal text-[#000000]">
                            <strong>Install Wordpress</strong> theme and plugins
                            and setup server and prepare for content and test.
                            Ensure all functionsInstall Wordpress theme and
                            plugins and setup server and prepare for content and
                            test. Ensure all functionInstall Wordpress theme and
                            plugins and setup server and prepare for content and
                            test. Ensure all functions in place.
                          </p>
                          <p>
                            Install Wordpress theme and plugins and setup server
                            and prepare for content and test. Ensure all
                            functionsInstall Wordpress theme and plugins and
                            setup server and prepare for content and test.
                            Ensure all functionInstall Wordpress theme and
                            plugins and setup server and prepare for content and
                            test. Ensure all functions in place.
                          </p>
                          <p>
                            Lorem Ipsum is simply dummy text of the printing and
                            typesetting industry. Lorem Ipsum has been the
                            industry standard dummy text ever since the 1500
                            when an unknown printer took a galley of type and
                            scrambled it to make a type specimen book Lorem
                            Ipsum is simply dummy text of the printing and
                            typesetting industry. Lorem Ipsum has been the
                            industry standard dummy text ever since the 1500s,
                            when an unknown printer took a galley of type and
                            scrambled it to make a type specimen book. It has
                            survived not only five centuries, but also the leap
                            into electronic typesetting, remaining essentially
                            unchanged. It was popularised in the 1960s with the
                            release of Letraset sheets containing Lorem Ipsum
                            passages, and more recently with desktop publishing
                            software like Aldus PageMaker including versions of
                            Lorem Ipsum.
                          </p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
