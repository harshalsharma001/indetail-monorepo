'use client';

import {
  ClientCard,
  CommonLayout,
  MatrixCard,
  MonthDropdown,
  ProgressBar,
} from '@in-detail/shared';
import React, { useState } from 'react';

const TeamMember = () => {
  const [selectedMonth, setSelectedMonth] = useState('December 2025');
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(11);

  const handleMonthSelect = (month, index) => {
    setSelectedMonth(month);
    setSelectedMonthIndex(index);
  };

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
  {
    clientName: 'Bulldogs',
    ce: 'CE882233',
    in: 'IN882233',
    po: 'PO882233',
    project: 'LOGO DESIGN',
    tasks: [
      {
        task: 'Install Wordpress theme and plugins and setup server and prepare for content and test. Ensure all functions in place',
        status: 'pending',
        logged: '0',
        billable: '0',
        variance: '0',
        invoice: 'Internal',
        tm: 'ID',
      },
      {
        task: 'Install Wordpress theme and plugins and setup server and prepare for content ',
        status: 'pending',
        logged: '0',
        billable: '0',
        variance: '0',
        invoice: 'Internal',
        tm: 'ID',
      },
    ],
  },
  {
    clientName: 'Car Wash Club',
    ce: 'CE882233',
    in: 'IN882233',
    po: 'PO882233',
    project: 'AD HOC WORK',
    tasks: [
      {
        task: 'Install Wordpress theme and plugins and setup server and prepare for content and test. Ensure all functions in place',
        status: 'pending',
        logged: '0',
        billable: '0',
        variance: '0',
        invoice: 'Internal',
        tm: 'ID',
      },
      {
        task: 'Install Wordpress theme and plugins and setup server and prepare for content ',
        status: 'pending',
        logged: '0',
        billable: '0',
        variance: '0',
        invoice: 'Internal',
        tm: 'ID',
      },
    ],
  },
];

  return (
    <>
      <CommonLayout>
        <div className="mx-auto w-full">
          <div className="flex w-full px-3 sm:px-8 ">
            <div className="mt-3 w-full  flex justify-between items-center">
              <div
                className="sm:text-[28px] text-[20px] text-[var(--color-black)] !font-helvetica"
                style={{ fontWeight: 400 }}
              >
                {selectedMonth} Timesheet
              </div>

              <MonthDropdown
                selectedMonth={selectedMonth}
                onMonthSelect={handleMonthSelect}
                className="mb-4"
              />
            </div>
          </div>

          <MatrixCard
            metrics={[
              { title: 'TEAM MEMBERS', value: 3, themeColor: 'orange' },
              { title: 'LOGGED HOURS', value: '34:15', themeColor: 'blue' },
              { title: 'BILLABLE HOURS', value: '40:00', themeColor: 'blue' },
              { title: 'UNDER', value: '5:45', themeColor: 'darkBlue' },
            ]}
            className="px-3 sm:px-6 md:px-8 mt-4"
          />

          <div className="mb-4 pt-[20px] px-3 sm:px-6 md:px-8">
            <ProgressBar
              totalHours={44}
              completedHours={32}
              loggedPercent={82.5}
              billablePercent={83}
              title="Targets"
            />
          </div>

          <div className="flex-1 flex pl-8 items-center flex-wrap gap-x-4 gap-y-2">
            <span className="text-black text-xs font-normal">All Tasks</span>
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

          <div className="px-3 sm:px-6 md:px-8 mt-5">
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
    </>
  );
};

export default TeamMember;
