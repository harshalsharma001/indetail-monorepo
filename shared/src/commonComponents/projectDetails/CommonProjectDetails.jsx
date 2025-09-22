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
  UserContext,
} from '@in-detail/shared';

import { useCallback, useContext, useEffect, useState } from 'react';
import {
  fetchAdminProjectDetails,
  fetchAdminProjectsNotes,
} from '../../services/APIClient';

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

  const getAdminProjectsDetails = useCallback(
    async (id, taskStatus) => {
      try {
        setIsLoading(true);
        const response = await fetchAdminProjectDetails(
          id,
          isMember,
          taskStatus
        );

        if (response?.data?.code === STATUS_CODES.SUCCESS) {
          setHeaderData(response?.data?.data?.headerData);
          setProjectDetails(response?.data?.data?.timesheetData);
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
    if (activeTab === 'TIMESHEET' && id) {
      getAdminProjectsDetails(id);
    }
  }, [id, getAdminProjectsDetails]);

  const matrixMetrics = [
    {
      title: 'TARGET HOURS',
      value: headerData?.totalTargetHours ?? 0,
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
    if (activeTab === 'NOTES' && id) {
      getProjectNotes(id, offset);
    }
  }, [activeTab, id, offset, getProjectNotes, isMember]);

  const handlePageChange = ({ selected }) => {
    setOffset(selected);
  };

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
                Project #{projectDetails.projectNumber}
              </div>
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
                getAdminProjectsDetails(id, status);
              }
            }}
          />

          {activeTab === 'TIMESHEET' && (
            <div className="px-3 sm:px-6 md:px-8">
              <ClientCard
                clientName={projectDetails?.clientName}
                project={projectDetails?.projectTitle}
                isProjectActive={projectDetails?.isActive}
                tasks={projectDetails?.tasks}
                projectNumber={projectDetails?.projectNumber}
                estimate={projectDetails?.estimate}
                invoice={projectDetails?.invoice}
                approvalTypeId={projectDetails?.approvalTypeId}
                projectId={projectDetails?.projectId}
                teamMembers={projectDetails?.teamMembers}
                refreshDashboard={() => {
                  getAdminProjectsDetails(id, taskStatus);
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
                projectId={id}
                onRefresh={() => getProjectNotes(id)}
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
