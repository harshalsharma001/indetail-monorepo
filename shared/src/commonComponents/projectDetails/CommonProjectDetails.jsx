'use client';

import {
  ClientCard,
  CommonLayout,
  images,
  MatrixCard,
  ProgressBar,
} from '@in-detail/shared';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function CommonProjectDetails() {
    const router = useRouter();
  const tabs = ['TIMESHEET', 'BRIEF', 'NOTES'];
  const [activeTab, setActiveTab] = useState('ACTIVE');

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
  ];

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

  return (
    <div>
      <CommonLayout>
        <div className="mx-auto w-full">
          <div className="flex w-full px-3 sm:px-8 ">
            <div className="mt-3 w-full  flex justify-between items-center">
              <div
                className="sm:text-[28px] text-[20px] text-[var(--color-black)] !font-helvetica"
                style={{ fontWeight: 400 }}
              >
                Car wash club
              </div>

              {/* <div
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
              </div> */}
            </div>
          </div>

          <MatrixCard
            metrics={matrixMetrics}
            className="px-3 sm:px-6 md:px-8 mt-4"
          />

          <div className="mb-4 pt-[20px] px-3 sm:px-6 md:px-8">
            <ProgressBar
              totalTargetHours={0}
              billableHoursPercentage={0}
              loggedHoursPercentage={0}
              // title={`${dashboarHeaderdData?.projectsCount || 0} Projects - ${
              //   dashboarHeaderdData?.tasksCount || 0
              // } Tasks`}
              title={'Car wash'}
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-6 mt-6 mb-6  px-3 sm:px-8 sm:mt-0 flex-wrap">
              <div className="flex flex-wrap">
                {tabs.map((tab, index) => (
                  <button
                    key={tab}
                    onClick={() => {
                      if (tab === 'NOTES') {
                        router.push('/notes');
                      } else if (tab === 'TIMESHEET') {
                        router.push('/team-timesheet');
                      } else if (tab === 'BRIEF') {
                        router.push('/company-brief');
                      } else {
                        setActiveTab(tab);
                      }
                    }}
                    // className={`px-2 py-2 text-[12px]  font-medium font-Figtree  transition-colors ${
                    //   activeTab === tab
                    //     ? "border-dashboard-blue-primary text-[var(--color-black)]"
                    //     : "border-transparent text-[var(--color-black)] hover:text-dashboard-blue-primary"
                    // }`}

                    className={`px-2 py-2 text-[12px] font-Figtree transition-colors border-b-2 ${
                      activeTab === tab
                        ? 'font-bold border-dashboard-blue-primary text-[var(--color-black)]'
                        : 'font-normal border-transparent text-[var(--color-black)] hover:text-dashboard-blue-primary'
                    }`}
                    style={{ fontSize: '12px' }}
                  >
                    {tab}
                    {index < tabs.length - 1 && (
                      <span className="ml-4 text-[var(--color-black)]">|</span>
                    )}
                  </button>
                ))}
              </div>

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

              <button className="flex items-center justify-center gap-2  font-normal text-[12px] font-Figtree text-[#000000]  ">
                <Image
                  src={images.iconClientLink}
                  alt="icon client link"
                  className="w-[18px] h-[8px] ml-1.5"
                />
                <span>Client Link</span>
              </button>
            </div>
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
    </div>
  );
}
