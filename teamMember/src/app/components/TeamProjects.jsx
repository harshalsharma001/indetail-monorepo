'use client';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FiMoreHorizontal } from 'react-icons/fi';
import { CgHashtag } from 'react-icons/cg';
import { MdOutlineAccessTime } from 'react-icons/md';
import { FaRegCircleCheck } from 'react-icons/fa6';
import { BsLink } from 'react-icons/bs';
import Image from 'next/image';
import CommonLayout from '../../../../shared/src/layout/CommonLayout';
import ProgressBar from '../../../../shared/src/commonComponents/ProgressBar';
import {
  CommonProjectList,
  ContextualPopup,
  images,
  MatrixCard,
  MonthDropdown,
  TaskSection,
} from '@in-detail/shared';
import MemberBrief from './MemberBrief';

export default function TeamProjects() {
  const router = useRouter();

  const tabs = ['TIMESHEET', 'BRIEF'];
  const [activeTab, setActiveTab] = useState('TIMESHEET');

  const handleClick = () => {
    window.open('https://clients.in-detail.com/', '_blank');
  };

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

  const renderStatusContent = (iconType) => {
    const getIcon = () => {
      switch (iconType) {
        case 'sun':
          return (
            <div className="w-[30px] h-[30px] rounded-full bg-[#E0F2F9] flex justify-center items-center">
              <Image
                src="/images/sun.webp"
                alt="Completed"
                width={16}
                height={16}
              />
            </div>
          );
        case 'hash':
          return (
            <div className="w-[30px] h-[30px] rounded-full bg-[#CFDEE5] flex justify-center items-center">
              <Image
                src="/images/hash.webp"
                alt="Hashtag"
                width={16}
                height={16}
              />
            </div>
          );
        case 'clock':
          return (
            <div className="w-[30px] h-[30px] rounded-full bg-[#E2E2E2] flex justify-center items-center">
              <Image
                src="/images/clock.webp"
                alt="Clock"
                width={16}
                height={16}
              />
            </div>
          );
        case 'check':
          return (
            <div className="w-[30px] h-[30px] rounded-full bg-[#E6EFB5] flex justify-center items-center">
              <Image
                src="/images/done.webp"
                alt="Check"
                width={16}
                height={16}
              />
            </div>
          );
        default:
          return null;
      }
    };
    return (
      <ContextualPopup
        triggerIcon={
          <div className="w-[100px] bg-[#F9F9F9] flex justify-center items-center cursor-pointer">
            {getIcon()}
          </div>
        }
        options={[
          {
            label: 'Log Time',
            icon: (
              <Image
                src={images.iconInprogress}
                alt="Log Time"
                width={16}
                height={16}
              />
            ),
            onClick: () => console.log('Log Time clicked'),
          },
          {
            label: 'Edit Task',
            icon: (
              <Image
                src={images.iconAddTask}
                alt="Edit Task"
                width={16}
                height={16}
              />
            ),
            onClick: () => console.log('Edit clicked'),
          },
          {
            label: 'Complete',
            icon: (
              <Image
                src={images.iconAddProject}
                alt="Complete"
                width={16}
                height={16}
              />
            ),
            onClick: () => console.log('Complete clicked'),
          },
          {
            label: 'Delete Task',
            icon: (
              <Image
                src={images.iconDelete}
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
  };

  return (
    <>
      <CommonLayout>
        {' '}
        <div className="w-full max-w-[1400px] mx-auto">
          <div className="bg-white mx-auto">
            <div className="">
              {/* Project Title */}
              <div className="flex w-full px-3 sm:px-8 ">
                <div className="mt-5  sm:mt-6  w-full  flex justify-between items-center">
                  <div
                    className="sm:text-[28px] text-[20px] text-black !font-helvetica"
                    style={{ fontWeight: 400 }}
                  >
                    Project #2234
                  </div>

                  <MonthDropdown
                    selectedMonth={selectedMonth}
                    onMonthSelect={handleMonthSelect}
                    className=""
                  />
                </div>
              </div>

              {/* Stats Cards - Fully Responsive Grid */}
              <MatrixCard
                metrics={[
                  { title: 'TEAM MEMBERS', value: 3, themeColor: 'orange' },
                  { title: 'LOGGED HOURS', value: '34:15', themeColor: 'blue' },
                  {
                    title: 'BILLABLE HOURS',
                    value: '40:00',
                    themeColor: 'blue',
                  },
                  { title: 'UNDER', value: '5:45', themeColor: 'darkBlue' },
                ]}
                className="px-3 sm:px-6 md:px-8 mt-4"
              />

              {/* Progress Bar - Responsive */}
              <div className="px-3 sm:px-4 md:px-6 lg:px-8 mt-4 sm:mt-5 md:mt-6">
                <ProgressBar
                  totalHours={4}
                  completedHours={0}
                  loggedPercent={20}
                  billablePercent={0}
                  singleProjectMemberText1="Single - Active"
                  singleProjectMemberText2="0% Complete"
                  title="Single - Active"
                />
              </div>

              {/* Task Filter Section */}
              <div className="w-full px-3 sm:px-4 md:px-6 lg:px-8 mt-4 sm:mt-5 md:mt-6">
                <div className="flex flex-col gap-4 sm:gap-6 md:flex-row md:items-center md:justify-between">
                  {/* Tabs */}

                  <div className="flex flex-nowrap gap-2">
                    {tabs.map((tab, index) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={` py-1 ${
                          activeTab === tab
                            ? 'font-bold text-[#000000]'
                            : 'text-[#000000] hover:text-[#2489B3]'
                        }`}
                        style={{ fontSize: '12px' }}
                      >
                        {tab}
                        {index < tabs.length - 1 && (
                          <span className="ml-2 text-[#000000]">|</span>
                        )}
                      </button>
                    ))}
                  </div>

                  {/* Legends */}
                  <div className="">
                    <TaskSection />
                  </div>

                  {/* Client Link */}
                  <div className="flex items-center gap-2">
                    <BsLink className="text-black w-[20px] h-[20px]" />
                    <p
                      onClick={handleClick}
                      className="text-[12px] font-normal text-[#000000] cursor-pointer"
                    >
                      Client Link
                    </p>
                  </div>
                </div>
              </div>

              {activeTab === 'TIMESHEET' ? (
                <>
                  <CommonProjectList />
                </>
              ) : (
                <>
                  <MemberBrief />
                </>
              )}
            </div>
          </div>
        </div>
      </CommonLayout>
    </>
  );
}
