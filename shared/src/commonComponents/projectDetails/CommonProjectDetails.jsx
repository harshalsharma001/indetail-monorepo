'use client';

import {
  ClientCard,
  CommonBrief,
  CommonLayout,
  MatrixCard,
  Pagination,
  ProgressBar,
  ProjectNotesPage,
  ProjectTabs,
  STATUS_CODES,
  STATUS_MSG,
  UserContext,
} from '@in-detail/shared';
import Select from 'react-select';
import { useCallback, useContext, useEffect, useState } from 'react';
import {
  fetchAdminProjectDetails,
  fetchAdminProjectsNotes,
} from '../../services/APIClient';
import { toast } from 'react-toastify';
import { useRouter, useSearchParams } from 'next/navigation';

export default function CommonProjectDetails({
  id,
  isMember,
  isShowMemberLog,
}) {
  const { setIsLoading } = useContext(UserContext);
  const [activeTab, setActiveTab] = useState('TIMESHEET');
  const [notesData, setNotesData] = useState([]);
  const [notesProjectDetails, setNotesProjectDetails] = useState([]);
  const [limit] = useState(50);
  const [offset, setOffset] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);
  const [headerData, setHeaderData] = useState({});
  const [projectDetails, setProjectDetails] = useState({});

  const [taskStatus, setTaskStatus] = useState(null);
  const [baseRepeatingMonths, setBaseRepeatingMonths] = useState([]);

  const [selected, setSelected] = useState('');
  const [repeatingMonth, setRepeatingMonth] = useState('');
  const router = useRouter();
  const searchParams = useSearchParams();
  const defaultMonth = searchParams.get('month'); // e.g. "2025-01"
  useEffect(() => {
    if (defaultMonth) {
      const [year, month] = defaultMonth.split('-');

      // Convert month to number to remove leading zero => "03" → 3
      const normalizedMonth = Number(month);

      const monthNames = [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December',
      ];

      const label = `${monthNames[normalizedMonth - 1]} ${year}`;

      setSelected(label);
      setRepeatingMonth(`${year}-${normalizedMonth}`); // IMPORTANT FIX
    }
  }, [defaultMonth]);

  const getAdminProjectsDetails = useCallback(
    async (id, taskStatus, repeatingMonth = '') => {
      try {
        setIsLoading(true);
        const response = await fetchAdminProjectDetails(
          id,
          isMember,
          taskStatus,
          repeatingMonth
        );
        if (response?.data?.code === STATUS_CODES.INVALID_PROJECT_ID) {
          toast.error(STATUS_MSG[response.code]);
          router.back();
          return;
        }
        if (response?.data?.code === STATUS_CODES.SUCCESS) {
          setHeaderData(response?.data?.data?.headerData);
          setProjectDetails(response?.data?.data?.timesheetData);
          if (repeatingMonth === '') {
            const monthsData =
              response?.data?.data?.timesheetData?.repeatingMonths || [];
            setBaseRepeatingMonths(monthsData);
          }
          const repeatValue =
            response?.data?.data?.timesheetData?.repeatOnMonthYear;
          if (repeatValue && !defaultMonth) {
            const [year, month] = repeatValue.split('-');

            const monthNames = [
              'January',
              'February',
              'March',
              'April',
              'May',
              'June',
              'July',
              'August',
              'September',
              'October',
              'November',
              'December',
            ];

            const label = `${monthNames[Number(month) - 1]} ${year}`;

            setSelected(label); // default dropdown selected value
            setRepeatingMonth(repeatValue); // value for API call
          }
        } else {
          response.code && toast.error(STATUS_MSG[response.code]);
        }
      } catch (error) {
        console.error('Error fetching client:', error);
      } finally {
        setIsLoading(false);
      }
    },
    [isMember]
  );

  useEffect(() => {
    // if (activeTab === 'TIMESHEET' && id) {
    if (id) {
      console.log('projectid1', id, repeatingMonth);
      // if (repeatingMonth === '') return;
      getAdminProjectsDetails(id, taskStatus, repeatingMonth);
    }
  }, [
    id,
    taskStatus,
    repeatingMonth,
    defaultMonth,
    activeTab,
    getAdminProjectsDetails,
  ]);

  const matrixMetrics = [
    {
      title: 'TEAM MEMBERS',
      value: headerData?.teamMembersCount ?? 0,
      themeColor: 'orange',
    },
    {
      title: 'LOGGED HOURS',
      value: headerData?.totalLoggedHours ?? 0,
      themeColor: 'blueShade',
    },
    {
      title: 'BILLABLE HOURS',
      value: headerData?.totalMemberBillableHours ?? 0,
      themeColor: 'blueShade',
    },
    {
      title: 'UNDER/OVER',
      value: headerData?.underOver ?? 0,
      themeColor: 'blueShade',
    },
  ];

  // function for get project notes
  const getProjectNotes = useCallback(
    async (id, page) => {
      try {
        setIsLoading(true);
        const response = await fetchAdminProjectsNotes(
          id,
          (page = 1),
          isMember
        );
        if (response?.data?.code === STATUS_CODES.SUCCESS) {
          setNotesData(response.data?.data?.projectNoteList);
          setTotalRecords(response.data?.data?.totalCounts);
          setNotesProjectDetails(response?.data?.data?.projectDetails);
        }
      } catch (error) {
        console.error('Error fetching project notes:', error);
      } finally {
        setIsLoading(false);
      }
    },
    [setIsLoading]
  );

  useEffect(() => {
    if (activeTab === 'NOTES' && projectDetails?.projectId) {
      getProjectNotes(projectDetails?.projectId, offset);
    }
  }, [activeTab, projectDetails?.projectId, offset, getProjectNotes, isMember]);

  const handlePageChange = ({ selected }) => {
    setOffset(selected);
  };

  return (
    <div>
      <CommonLayout>
        <div className="mx-auto w-full">
          <div className="flex w-full px-3 sm:px-8 ">
            <div className="mt-3 w-full  flex justify-between items-center">
              {projectDetails?.projectNumber && (
                <div
                  className="sm:text-[28px] text-[20px] text-[var(--color-black)] !font-helvetica"
                  style={{ fontWeight: 400 }}
                >
                  Project #{projectDetails?.projectNumber}
                </div>
              )}

              {projectDetails?.projectType === 'repeating' &&
                Array.isArray(baseRepeatingMonths) &&
                baseRepeatingMonths.length > 0 && (
                  <div className="flex flex-col items-start space-y-2">
                    <Select
                      value={
                        selected
                          ? { label: selected, value: selected }
                          : { label: 'Base Project', value: '' }
                      }
                      onChange={(option) => {
                        const value = option?.value;
                        setSelected(value);

                        let monthValue = '';
                        if (value !== '') {
                          const [monthName, year] = value.split(' ');
                          const month =
                            [
                              'January',
                              'February',
                              'March',
                              'April',
                              'May',
                              'June',
                              'July',
                              'August',
                              'September',
                              'October',
                              'November',
                              'December',
                            ].indexOf(monthName) + 1;

                          monthValue = `${year}-${Number(month)}`;
                        }

                        setRepeatingMonth(monthValue);
                      }}
                      options={[
                        { label: 'Base Project', value: '' },
                        ...baseRepeatingMonths.flatMap((item) =>
                          item.months.map((month) => {
                            const monthNames = [
                              'January',
                              'February',
                              'March',
                              'April',
                              'May',
                              'June',
                              'July',
                              'August',
                              'September',
                              'October',
                              'November',
                              'December',
                            ];
                            const monthName = monthNames[month - 1];
                            const label = `${monthName} ${item.year}`;

                            return { label, value: label };
                          })
                        ),
                      ]}
                      className="w-64" // set width as needed
                    />
                  </div>
                )}
            </div>
          </div>

          <MatrixCard
            metrics={matrixMetrics}
            className="px-3 sm:px-6 md:px-8 mt-4"
          />
          {projectDetails && (
            <div className="mb-4 pt-[20px] px-3 sm:px-6 md:px-8">
              <ProgressBar
                totalTargetHours={headerData?.totalTargetHours}
                billableHoursPercentage={headerData?.billableHoursPercentage}
                totalMemberBillableHours={headerData?.totalMemberBillableHours}
                loggedHoursPercentage={headerData?.loggedHoursPercentage}
                // title={`${projectDetails?.projectType} -  ${
                //   projectDetails?.isActive ? 'Active' : 'Inactive'
                // }`}

                title={`${projectDetails.projectType || ''} - ${
                  projectDetails.isActive === true
                    ? 'Active'
                    : projectDetails.isActive === false
                    ? 'Inactive'
                    : ''
                }`}
              />
            </div>
          )}

          <ProjectTabs
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            isMember={isMember}
            projectDetails={projectDetails}
            currentStatus={taskStatus}
            onStatusChange={(status) => {
              setTaskStatus(status);
              if (activeTab === 'TIMESHEET' && id) {
                console.log('projectid2', id);
                getAdminProjectsDetails(id, status, repeatingMonth);
              }
            }}
          />

          {activeTab === 'TIMESHEET' && (
            <div className="px-3 sm:px-6 md:px-8">
              <ClientCard
                clientName={projectDetails?.clientName}
                project={projectDetails?.projectTitle}
                projectType={projectDetails?.projectType}
                isProjectActive={projectDetails?.isActive}
                tasks={projectDetails?.tasks}
                projectNumber={projectDetails?.projectNumber}
                estimate={projectDetails?.estimate}
                invoice={projectDetails?.invoice}
                approvalTypeId={projectDetails?.approvalTypeId}
                projectId={projectDetails?.projectId}
                teamMembers={projectDetails?.teamMembers}
                refreshDashboard={() => {
                  console.log('projectid3', id);
                  getAdminProjectsDetails(id, taskStatus, repeatingMonth);
                }}
                memberId={id}
                isShowMemberLog={isShowMemberLog}
                isMember={isMember}
                addTasksKey={projectDetails?.addTasks}
                baseProjectId={projectDetails?.baseProjectId}
              />
            </div>
          )}

          <div className="px-3 sm:px-6 md:px-8 mt-6">
            {activeTab === 'BRIEF' && (
              <CommonBrief projectDetails={projectDetails} />
            )}
            {activeTab === 'NOTES' && (
              <ProjectNotesPage
                notesData={notesData}
                projectId={projectDetails?.projectId}
                onRefresh={() => getProjectNotes(projectDetails?.projectId)}
                projectDetails={notesProjectDetails}
                isMember={isMember}
              />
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
        </div>
      </CommonLayout>
    </div>
  );
}
