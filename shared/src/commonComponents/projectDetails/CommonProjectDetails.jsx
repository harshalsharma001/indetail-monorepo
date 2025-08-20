'use client';

import {
  ClientCard,
  CommonBrief,
  CommonLayout,
  images,
  MatrixCard,
  ProgressBar,
  ProjectNotesPage,
  ProjectTabs,
  STATUS_CODES,
  UserContext,
} from '@in-detail/shared';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCallback, useContext, useEffect, useState } from 'react';
import { fetchAdminProjectsNotes } from '../../services/APIClient';

export default function CommonProjectDetails({ id }) {
  const router = useRouter();
  const { setIsLoading } = useContext(UserContext);
  const [activeTab, setActiveTab] = useState('TIMESHEET');
  const [notesData, setNotesData] = useState([]);

  console.log('notesData +++++', notesData);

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

  // fetch project notes api
  const getProjectNotes = useCallback(async (id) => {
    try {
      setIsLoading(true);
      const response = await fetchAdminProjectsNotes(id);

      console.log('response', response);

      if (response?.data?.code === STATUS_CODES.SUCCESS) {
        setNotesData(response.data?.data?.projectNoteList);
      }
    } catch (error) {
      console.error('Error fetching project details:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (activeTab === 'NOTES' && id) {
      getProjectNotes(id);
    }
  }, [activeTab, id, getProjectNotes]);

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

          {/* <ProjectTabs projectId={id} /> */}

          <ProjectTabs activeTab={activeTab} setActiveTab={setActiveTab} />

          {activeTab === 'TIMESHEET' && (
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
          )}

          <div className="px-3 sm:px-6 md:px-8 mt-6">
            {activeTab === 'BRIEF' && <CommonBrief />}
            {activeTab === 'NOTES' && (
              <ProjectNotesPage
                notesData={notesData}
                projectId={id}
                onRefresh={() => getProjectNotes(id)}
              />
            )}
          </div>
        </div>
      </CommonLayout>
    </div>
  );
}
