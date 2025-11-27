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
const MONTH_NAMES = [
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

const convertMonthParamToLabel = (paramMonth) => {
  if (!paramMonth) return { label: '', formatted: '' };

  const [year, month] = paramMonth.split('-');
  const monthIndex = Number(month) - 1;

  return {
    label: `${MONTH_NAMES[monthIndex]} ${year}`,
    formatted: `${year}-${Number(month)}`, // Removes leading zero
  };
};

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
  const defaultMonth = searchParams.get('month');

  const getAdminProjectsDetails = useCallback(
    async (id, taskStatus, monthToPreview = '', isFirst = false) => {
      try {
        setIsLoading(true);
        const response = await fetchAdminProjectDetails(
          id,
          isMember,
          taskStatus,
          monthToPreview
        );
        if (response?.data?.code === STATUS_CODES.INVALID_PROJECT_ID) {
          toast.error(STATUS_MSG[response.code]);
          router.back();
          return;
        }
        if (response?.data?.code === STATUS_CODES.SUCCESS) {
          setHeaderData(response?.data?.data?.headerData);
          setProjectDetails(response?.data?.data?.timesheetData);
          if (
            response?.data?.data?.timesheetData?.projectType === 'repeating'
          ) {
            const monthsData =
              response?.data?.data?.timesheetData?.repeatingMonths || [];
            setBaseRepeatingMonths(monthsData);
            if (response?.data?.data?.timesheetData?.baseProjectId == null) {
              setSelected(''); // reset selected value
            }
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
    if (!id) return;

    if (defaultMonth) {
      const [year, month] = defaultMonth.split('-');
      const normalizedMonth = Number(month); // remove leading 0

      const label = `${MONTH_NAMES[normalizedMonth - 1]} ${year}`;

      setSelected(label);
      setRepeatingMonth(`${year}-${normalizedMonth}`);

      getAdminProjectsDetails(
        id,
        taskStatus,
        `${year}-${normalizedMonth}`,
        true
      );
    } else {
      getAdminProjectsDetails(id, taskStatus, '');
    }
  }, [id, defaultMonth, taskStatus]);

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
                        getAdminProjectsDetails(id, taskStatus, monthValue);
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
                  getAdminProjectsDetails(id, taskStatus, repeatingMonth);
                }}
                memberId={id}
                isShowMemberLog={isShowMemberLog}
                isMember={isMember}
                addTasksKey={projectDetails?.addTasks}
                baseProjectId={projectDetails?.baseProjectId}
                fromProjectDetails={true}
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
