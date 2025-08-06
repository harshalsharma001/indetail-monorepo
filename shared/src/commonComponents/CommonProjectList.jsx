'use client';

import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FiMoreHorizontal } from 'react-icons/fi';
import { ContextualPopup } from './contextualPopup';
import sunImg from '../../../admin/public/images/sun.webp';
import clockImg from '../../../admin/public/images/clock.webp';
import hashImg from '../../../admin/public/images/hash.webp';

export default function CommonProjectList() {
  const router = useRouter();

  const renderStatusContent = (status = '') => {
    const lowerStatus = status.toLowerCase();

    const getIcon = () => {
      switch (lowerStatus) {
        case 'pending':
          return (
            <div className="w-[30px] h-[30px] rounded-full bg-[#E0F2F9] flex justify-center items-center">
              <Image src={sunImg} alt="Pending" width={16} height={16} />
            </div>
          );
        case 'in-progress':
          return (
            <div className="w-[30px] h-[30px] rounded-full bg-[#E2E2E2] flex justify-center items-center">
              <Image src={clockImg} alt="In Progress" width={16} height={16} />
            </div>
          );
        case 'closed':
          return (
            <div className="w-[30px] h-[30px] rounded-full bg-[#CFDEE5] flex justify-center items-center">
              <Image src={hashImg} alt="Closed" width={16} height={16} />
            </div>
          );
        case 'completed':
          return (
            <div className="w-[30px] h-[30px] rounded-full bg-[#E6EFB5] flex justify-center items-center">
              <Image src={sunImg} alt="Completed" width={16} height={16} />
            </div>
          );
        default:
          return (
            <div className="w-[30px] h-[30px] rounded-full bg-gray-200 flex justify-center items-center">
              <Image src={sunImg} alt="Default" width={16} height={16} />
            </div>
          );
      }
    };

    const popupOptions = [
      {
        label: 'Log Time',
        icon: <Image src={clockImg} alt="Log Time" width={16} height={16} />,
        onClick: () => console.log('Log Time clicked'),
      },
      {
        label: 'Edit Task',
        icon: <Image src={hashImg} alt="Edit Task" width={16} height={16} />,
        onClick: () => console.log('Edit clicked'),
      },
      {
        label: 'Complete',
        icon: <Image src={sunImg} alt="Complete" width={16} height={16} />,
        onClick: () => console.log('Complete clicked'),
      },
      {
        label: 'Delete Task',
        icon: <Image src={clockImg} alt="Delete Task" width={16} height={16} />,
        onClick: () => console.log('Delete clicked'),
      },
    ];

    return (
      <ContextualPopup
        triggerIcon={
          <div className="w-[100px] bg-[#F9F9F9] flex justify-center items-center cursor-pointer">
            {getIcon()}
          </div>
        }
        options={popupOptions}
      />
    );
  };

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
      status: 'pending',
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
      status: 'pending',
    },
    {
      description: 'Install Wordpress theme and plugins and setup server.',
      date: null,
      logged: 0,
      billable: 10,
      variance: 0,
      bg: 'bg-[#F9F9F9]',
      invoice: 'IN00000',
      status: 'pending',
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
      status: 'completed',
    },

    {
      description:
        'Install Wordpress theme and plugins and setup server and prepare for content and test. Ensure all functions in place',
      date: 'null',
      logged: 0,
      billable: 4,
      variance: 0,
      bg: 'bg-[#F6F2BB]',
      invoice: null,
      status: 'in-progress',
    },

    {
      description: 'Install Wordpress theme and plugins and setup server.',
      date: null,
      logged: 0,
      billable: 10,
      variance: 0,
      bg: 'bg-[#F9F9F9]',
      invoice: 'IN00000',
      status: 'closed',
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
      status: 'completed',
    },
    {
      description: 'Install Wordpress theme and plugins and setup server.',
      date: null,
      logged: 0,
      billable: 10,
      variance: 0,
      bg: 'bg-[#F9F9F9]',
      invoice: 'IN00000',
      status: 'pending',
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
      status: 'completed',
    },
  ];

  const renderStatusContents = (status = '', content) => {
    const lowerStatus = status.toLowerCase();

    switch (lowerStatus) {
      case 'pending':
        return (
          <ContextualPopup
            triggerIcon={
              <div className="w-[30px] h-[30px] rounded-full bg-[#E0F2F9] flex justify-center items-center">
                <Image src={sunImg} alt="Pending" width={16} height={16} />
              </div>
            }
            options={[
              {
                label: 'Log Time',
                icon: (
                  <Image src={clockImg} alt="Log Time" width={16} height={16} />
                ),
                onClick: () => console.log('Log Time clicked'),
              },
              {
                label: 'Edit Task',
                icon: (
                  <Image src={hashImg} alt="Edit Task" width={16} height={16} />
                ),
                onClick: () => console.log('Edit clicked'),
              },
              {
                label: 'Complete',
                icon: (
                  <Image src={clockImg} alt="Complete" width={16} height={16} />
                ),
                onClick: () => console.log('Complete clicked'),
              },
              {
                label: 'Delete Task',
                icon: (
                  <Image
                    src={clockImg}
                    alt="Delete Task"
                    width={16}
                    height={16}
                  />
                ),
                onClick: () => console.log('Delete clicked'),
              },
            ]}
          />
        );

      case 'in-progress':
        return (
          <div className="w-[30px] h-[30px] rounded-full bg-[#E2E2E2] flex justify-center items-center">
            <Image src={clockImg} alt="In Progress" width={16} height={16} />
          </div>
        );

      case 'closed':
        return (
          <ContextualPopup
            triggerIcon={
              <div className="w-[30px] h-[30px] rounded-full bg-[#CFDEE5] flex justify-center items-center">
                <Image src={hashImg} alt="Closed" width={16} height={16} />
              </div>
            }
            options={[
              {
                label: 'Closed',
                icon: (
                  <Image src={sunImg} alt="Closed" width={16} height={16} />
                ),
                onClick: () => console.log('Closed'),
              },
            ]}
          />
        );

      case 'completed':
        return (
          <div className="text-[12px] font-medium text-center text-black">
            22 Nov 2025
          </div>
        );

      default:
        return (
          <div className="text-[12px] text-black text-center capitalize">
            {status}
          </div>
        );
    }
  };

  return (
    <>
      <div className="w-full  max-w-[100vw] overflow-x-hidden p-4 sm:p-6">
        <div className="relative w-full bg-white rounded-md">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6 lg:gap-10">
            <div className="w-full lg:w-auto">
              <div className="w-full ">
                <div className="px-1 py-2">
                  <h2 className="text-[#000000] text-[21px] font-normal">
                    Car Wash Club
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
                        <div className={`${task.bg} flex-1 px-3 py-3`}>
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

                        {/* <div
                          className={`${task.bg} w-[110px] px-2 py-3 flex flex-col items-center justify-center gap-1`}
                        >
                          {task.date && (
                            <p className="text-[12px] text-[#000000] text-center font-normal">
                              {task.date}
                            </p>
                          )}

                      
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
                                    backgroundColor: 'rgba(207, 222, 229, 1)',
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

                        </div> */}

                        <div
                          className={`${task.bg} w-[110px] px-2 py-3 flex flex-col items-center justify-center gap-1`}
                        >
                          {task.bg === 'bg-[#F6F2BB]' && task.date && (
                            <p className="text-[12px] text-[#000000] text-center font-normal">
                              {task.date}
                            </p>
                          )}

                          {task.bg !== 'bg-[#F6F2BB]' &&
                            renderStatusContent(task.status)}
                        </div>

                        <div
                          className={`${task.bg} w-[60px] px-3 py-3 text-center text-[#000000] text-[13px] font-bold flex items-center justify-center`}
                        >
                          {task.logged}
                        </div>

                        <div
                          className={`${task.bg} w-[60px] px-3 py-3 text-center text-[#000000] text-[13px] font-bold flex items-center justify-center`}
                        >
                          {task.billable}
                        </div>

                        <div
                          className={`${task.bg} w-[60px] px-3 py-3 text-center text-[#000000] text-[13px] font-bold flex items-center justify-center`}
                        >
                          {task.variance}
                        </div>

                        <div
                          className={`${task.bg} w-[86px] px-3 py-3 text-center text-[#000000] text-[13px] font-medium flex items-center justify-center`}
                        >
                          ID
                        </div>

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
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
