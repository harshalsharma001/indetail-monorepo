'use client';
import Image from 'next/image';
import ContextualPopup from './contextualPopup';
import { images } from '../utils/Images';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import AddTaskModal from '../commonModal/AddTaskModal';
import AddLogModal from '../commonModal/AddLogModal';
import {
  formatToDDMMYYYY,
  returnColor,
} from '../commonFunction/CommonFunction';
import DeleteConfirmationModal from './DeleteConfirmationModal';
import {
  changeTaskStatus,
  deleteTask,
  getAdminDuplicateProject,
} from '../services/APIClient';
import { STATUS_CODES } from '../utils/statusCode';
import {
  ADMIN_UPDATE_TASK,
  DELETE_LOG,
  DELETE_LOG_MEMBER,
  DELETE_TASK,
  DELETE_TASK_MEMBER,
  MEMBER_UPDATE_TASK,
} from '../services/APIEndPoints';
import { UserContext } from '../Context/UserContext';
import Toster from '../utils/Toaster';
import { FiMoreHorizontal } from 'react-icons/fi';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import AlertBeforeStatusChange from './AlertBeforeStatusChange';
import { toast } from 'react-toastify';
import { STATUS_MSG } from '../utils/statusMsg';
import { STATUS_COLORS } from '../utils/ColorConstant';

export default function ClientCard({
  clientName,
  project,
  tasks,
  isProjectActive,
  projectNumber,
  estimate,
  addTasksKey,
  invoice,
  teamMembers,
  projectId,
  approvalTypeId,
  refreshDashboard,
  memberId,
  isMember,
  isShowMemberLog,
  baseProjectId,
  projectType,
  selectedMonth,
}) {
  const { setIsLoading } = useContext(UserContext);
  const colors = useSelector((state) => state.user.colors);

  const router = useRouter();
  const userDetail = useSelector((state) => state.user.userDetail);

  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showLogModal, setShowLogModal] = useState(false);
  const [logDefaultData, setLogDefaultData] = useState({});
  const [selectedTask, setSelectedTask] = useState(null);
  const [isShowDel, setIsShowDel] = useState(false);
  const [isShowAlert, setIsShowAlert] = useState(false);
  const [isReOpenTask, setIsReOpenTask] = useState(false);
  const [delId, setDelId] = useState('');
  const [deleteWho, setDeleteWho] = useState('');

  const getRowColor = (status) => {
    if (!status) return '#ffffff';

    const lowerStatus = status.toLowerCase();

    const statusKeyMap = {
      pending: 'pending',
      reopen: 'pending',
      'in-progress': 'inProgress',
      completed: 'completed',
      invoiced: 'invoiced',
      closed: 'closed',
    };

    const statusFallbackMap = {
      pending: STATUS_COLORS.PENDING,
      inProgress: STATUS_COLORS.IN_PROGRESS,
      completed: STATUS_COLORS.COMPLETED,
      invoiced: STATUS_COLORS.INVOICED,
      closed: STATUS_COLORS.CLOSED || '#ffffff',
    };

    const key = statusKeyMap[lowerStatus];

    if (key && colors?.[key]) {
      return colors[key];
    }

    if (key && statusFallbackMap[key]) return statusFallbackMap[key];

    return '#ffffff';
  };

  const renderStatusContent = (status, task) => {
    switch (status?.toLowerCase()) {
      case 'pending':
      case 'reopen':
        return (
          <ContextualPopup
            triggerIcon={
              <div className="bg-[#E0F2F9] rounded-full">
                <Image
                  src={images.iconPending}
                  alt="Pending"
                  width={24}
                  height={24}
                  className="p-1"
                />
              </div>
            }
            options={[
              ...(isMember
                ? [
                    task.assignees?.includes(userDetail?._id)
                      ? {
                          label: 'Log Time',
                          icon: (
                            <Image
                              src={images.iconInprogress}
                              alt="Log Time"
                              width={16}
                              height={16}
                            />
                          ),
                          onClick: () => {
                            setSelectedTask(task);
                            setShowLogModal(true);
                          },
                        }
                      : {
                          label: 'Not assigned to you',
                          icon: (
                            <Image
                              src={images.iconCancel}
                              alt="Not Allowed"
                              width={16}
                              height={16}
                            />
                          ),
                          onClick: () => {},
                        },
                  ]
                : [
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
                      onClick: () => {
                        setSelectedTask(task);
                        setShowLogModal(true);
                      },
                    },
                  ]),
              ...(!isMember ||
              (isMember &&
                userDetail?._id === task.taskCreatorId &&
                addTasksKey)
                ? [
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
                      onClick: () => {
                        setSelectedTask(task);
                        setShowTaskModal(true);
                      },
                    },
                  ]
                : []),

              {
                label: 'Mark as Complete',
                icon: (
                  <Image
                    src={images.iconAddProject}
                    alt="Complete"
                    width={16}
                    height={16}
                  />
                ),
                onClick: () => {
                  setSelectedTask(task);
                  setIsShowAlert(true);
                },
              },
              ...(!isMember ||
              (isMember &&
                userDetail?._id === task.taskCreatorId &&
                addTasksKey)
                ? [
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
                      onClick: () => {
                        setIsShowDel(true);
                        setDelId(task?.taskId);
                      },
                    },
                  ]
                : []),
            ]}
          />
        );

      case 'in-progress':
        return (
          <ContextualPopup
            triggerIcon={
              <div className="bg-[#E0F2F9] rounded-full">
                <Image
                  src={images.iconInprogress}
                  alt="Pending"
                  width={24}
                  height={24}
                  className="p-1"
                />
              </div>
            }
            options={[
              ...(isMember
                ? [
                    task.assignees?.includes(userDetail?._id)
                      ? {
                          label: 'Log Time',
                          icon: (
                            <Image
                              src={images.iconInprogress}
                              alt="Log Time"
                              width={16}
                              height={16}
                            />
                          ),
                          onClick: () => {
                            setSelectedTask(task);
                            setShowLogModal(true);
                          },
                        }
                      : {
                          label: 'Not assigned to you',
                          icon: (
                            <Image
                              src={images.iconCancel}
                              alt="Not Allowed"
                              width={16}
                              height={16}
                            />
                          ),
                          onClick: () => {},
                        },
                  ]
                : [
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
                      onClick: () => {
                        setSelectedTask(task);
                        setShowLogModal(true);
                      },
                    },
                  ]),
              ...(!isMember ||
              (isMember &&
                userDetail?._id === task.taskCreatorId &&
                addTasksKey)
                ? [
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
                      onClick: () => {
                        setSelectedTask(task);
                        setShowTaskModal(true);
                      },
                    },
                  ]
                : []),

              {
                label: 'Mark as Complete',
                icon: (
                  <Image
                    src={images.iconAddProject}
                    alt="Complete"
                    width={16}
                    height={16}
                  />
                ),
                onClick: () => {
                  setSelectedTask(task);
                  setIsShowAlert(true);
                },
              },
              ...(!isMember ||
              (isMember &&
                userDetail?._id === task.taskCreatorId &&
                addTasksKey)
                ? [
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
                      onClick: () => {
                        setIsShowDel(true);
                        setDelId(task?.taskId);
                      },
                    },
                  ]
                : []),
            ]}
          />
        );

      case 'invoiced':
      // case 'closed':
      //   return (
      //     <ContextualPopup
      //       triggerIcon={
      //         <div className="bg-[#CFDEE5] rounded-full">
      //           <Image
      //             src={images.iconClosed}
      //             alt="Invoiced"
      //             width={24}
      //             height={24}
      //             className="p-1"
      //           />
      //         </div>
      //       }
      //       options={[
      //         ...(isMember
      //           ? [
      //               task.assignees?.includes(userDetail?._id)
      //                 ? {
      //                     label: 'Log Time',
      //                     icon: (
      //                       <Image
      //                         src={images.iconInprogress}
      //                         alt="Log Time"
      //                         width={16}
      //                         height={16}
      //                       />
      //                     ),
      //                     onClick: () => {
      //                       setSelectedTask(task);
      //                       setShowLogModal(true);
      //                     },
      //                   }
      //                 : {
      //                     label: 'Not assigned to you',
      //                     icon: (
      //                       <Image
      //                         src={images.iconCancel}
      //                         alt="Not Allowed"
      //                         width={16}
      //                         height={16}
      //                       />
      //                     ),
      //                     onClick: () => {},
      //                   },
      //             ]
      //           : [
      //               {
      //                 label: 'Log Time',
      //                 icon: (
      //                   <Image
      //                     src={images.iconInprogress}
      //                     alt="Log Time"
      //                     width={16}
      //                     height={16}
      //                   />
      //                 ),
      //                 onClick: () => {
      //                   setSelectedTask(task);
      //                   setShowLogModal(true);
      //                 },
      //               },
      //             ]),
      //         ...(!isMember ||
      //         (isMember && userDetail?._id === task.taskCreatorId)
      //           ? [
      //               {
      //                 label: 'Edit Task',
      //                 icon: (
      //                   <Image
      //                     src={images.iconAddTask}
      //                     alt="Edit Task"
      //                     width={16}
      //                     height={16}
      //                   />
      //                 ),
      //                 onClick: () => {
      //                   setSelectedTask(task);
      //                   setShowTaskModal(true);
      //                 },
      //               },
      //             ]
      //           : []),

      //         {
      //           label: 'Reopen Task',
      //           icon: (
      //             <Image
      //               src={images.iconAddProject}
      //               alt="Complete"
      //               width={16}
      //               height={16}
      //             />
      //           ),
      //           onClick: () => {
      //             setSelectedTask(task);
      //             setIsShowAlert(true);
      //             setIsReOpenTask(true);
      //           },
      //         },
      //         ...(!isMember ||
      //         (isMember && userDetail?._id === task.taskCreatorId)
      //           ? [team-members-details
      //               {
      //                 label: 'Delete Task',
      //                 icon: (
      //                   <Image
      //                     src={images.iconDelete}
      //                     alt="Delete Task"
      //                     width={16}
      //                     height={16}
      //                   />
      //                 ),
      //                 onClick: () => {
      //                   setIsShowDel(true);
      //                   setDelId(task?.taskId);
      //                 },
      //               },
      //             ]
      //           : []),
      //       ]}
      //     />
      //   );

      case 'closed':
        return (
          <ContextualPopup
            triggerIcon={
              <div className="bg-[#CFDEE5] rounded-full">
                <Image
                  src={images.iconClosed}
                  alt="Closed"
                  width={24}
                  height={24}
                  className="p-1"
                />
              </div>
            }
            options={[
              ...(isMember
                ? [
                    !task.assignees?.includes(userDetail?._id) && {
                      label: 'Not assigned to you',
                      icon: (
                        <Image
                          src={images.iconCancel}
                          alt="Not Allowed"
                          width={16}
                          height={16}
                        />
                      ),
                      onClick: () => {},
                    },
                  ]
                : []),

              ...(!isMember ||
              (isMember && userDetail?._id === task.taskCreatorId)
                ? [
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
                      onClick: () => {
                        setSelectedTask(task);
                        setShowTaskModal(true);
                      },
                    },
                  ]
                : []),

              {
                label: 'Reopen Task',
                icon: (
                  <Image
                    src={images.iconAddProject}
                    alt="Reopen Task"
                    width={16}
                    height={16}
                  />
                ),
                onClick: () => {
                  setSelectedTask(task);
                  setIsShowAlert(true);
                  setIsReOpenTask(true);
                },
              },

              ...(!isMember ||
              (isMember && userDetail?._id === task.taskCreatorId)
                ? [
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
                      onClick: () => {
                        setIsShowDel(true);
                        setDelId(task?.taskId);
                      },
                    },
                  ]
                : []),
            ]}
          />
        );

      case 'completed':
        return (
          <ContextualPopup
            triggerIcon={
              <div className="bg-[#F3F9C3] rounded-full">
                <Image
                  src={images.iconAddProject}
                  alt="Completed"
                  width={24}
                  height={24}
                  className="p-1"
                />
              </div>
            }
            options={[
              ...(isMember
                ? []
                : [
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
                      onClick: () => {
                        setSelectedTask(task);
                        setShowLogModal(true);
                      },
                    },
                  ]),
              ...(!isMember ||
              (isMember && userDetail?._id === task.taskCreatorId)
                ? [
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
                      onClick: () => {
                        setSelectedTask(task);
                        setShowTaskModal(true);
                      },
                    },
                  ]
                : []),

              {
                label: 'Reopen Task',
                icon: (
                  <Image
                    src={images.iconAddProject}
                    alt="Complete"
                    width={16}
                    height={16}
                  />
                ),
                onClick: () => {
                  setSelectedTask(task);
                  setIsShowAlert(true);
                  setIsReOpenTask(true);
                },
              },

              ...(!isMember ||
              (isMember && userDetail?._id === task.taskCreatorId)
                ? [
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
                      onClick: () => {
                        setIsShowDel(true);
                        setDelId(task?.taskId);
                      },
                    },
                  ]
                : []),
            ]}
          />
        );

      default:
        return <span className=" text-[12.5px] font-normal">{status}</span>;
    }
  };

  const handleConfirmDelete = async () => {
    try {
      setIsLoading(true);

      const Delurl =
        deleteWho === 'log'
          ? `${isMember ? DELETE_LOG_MEMBER : DELETE_LOG}/${delId}`
          : `${isMember ? DELETE_TASK_MEMBER : DELETE_TASK}/${delId}`;

      const response = await deleteTask(Delurl);
      setIsLoading(false);
      if (response?.code === STATUS_CODES.SUCCESS) {
        const TosterMsg =
          deleteWho === 'log'
            ? 'Log deleted successfully'
            : 'Task deleted successfully';
        Toster(TosterMsg, 'success');
        refreshDashboard();

        setIsShowDel(false);
        setDeleteWho('');
      }
    } catch (error) {
      setIsLoading(false);
      console.error(error);
    }
  };

  const handleChangeStatus = async () => {
    setIsLoading(true);

    const formData = new FormData();
    formData.append('status', isReOpenTask ? 'reopen' : 'completed');

    try {
      const apiUrl = isMember
        ? `/${MEMBER_UPDATE_TASK}/${selectedTask?.taskId}`
        : `${ADMIN_UPDATE_TASK}/${selectedTask?.taskId}`;

      const response = await changeTaskStatus(apiUrl, formData);
      setIsLoading(false);
      if (response?.code === STATUS_CODES.SUCCESS) {
        const TosterMsg = isReOpenTask
          ? 'Reopen task successfully'
          : 'Completed task successfully';
        Toster(TosterMsg, 'success');
        refreshDashboard();
        setSelectedTask(null);
        setIsShowAlert(false);
        setIsReOpenTask(false);
      }
    } catch (error) {
      setIsLoading(false);
      console.error(error);
    }
  };

  // const handleProjectClick = (projectId) => {
  //   router.push(`/project-details/${projectId}`);
  // };
  const handleProjectClick = (projectId, month) => {
    router.push(`/project-details/${projectId}?month=${month}`);
  };

  // function for create duplicate project
  const fetchDuplicateProject = useCallback(async (projectId) => {
    try {
      setIsLoading(true);
      const response = await getAdminDuplicateProject(projectId);

      if (response?.code === STATUS_CODES.SUCCESS) {
        refreshDashboard();

        const newProjectId = response?.data?.projectId;

        if (newProjectId) {
          router.push(`/projects/add-projects?id=${newProjectId}`);
        } else {
          toast.error('New project ID not found in response');
        }

        // router.push(`/projects/add-projects?id=${projectId}`);
      } else {
        response.code && toast.error(STATUS_MSG[response.code]);
      }
    } catch (error) {
      console.error('Error fetching client:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div>
      <div className="mb-6 overflow-x-auto">
        <h2 className="sm:text-[24px] text-[20px] text-blackShade font-[400] font-helvetica capitalize">
          {clientName}
        </h2>

        <div className="flex flex-wrap overflow-x-auto sm:w-full justify-between bg-bluePrimary px-2 py-2 mt-2">
          <div className="flex flex-wrap gap-3 items-center text-white text-[14px] font-Figtree">
            <span
              className="font-bold cursor-pointer uppercase"
              onClick={() => {
                console.log('Selected Month before navigation:', selectedMonth);
                handleProjectClick(projectId, selectedMonth);
              }}
            >
              {project}
            </span>

            <div className="flex gap-3 font-normal">
              {projectNumber && (
                <span className="text-[12px] bg-[#269CCD] rounded-[3px] py-[3px] px-1">
                  PR{projectNumber}
                </span>
              )}
              {estimate && (
                <span className="text-[12px] bg-[#F39200] rounded-[3px] py-[3px] px-1">
                  CE{estimate}
                </span>
              )}
              {invoice && (
                <span className="text-[12px] bg-[#8DA411] rounded-[3px] py-[3px] px-1">
                  IN{invoice}
                </span>
              )}
            </div>
          </div>

          {!isMember || (isMember && isProjectActive) ? (
            <ContextualPopup
              triggerIcon={
                <Image
                  src={images.iconMenuWhite}
                  alt="menu_Icon"
                  width={24}
                  height={24}
                  className="ml-1"
                />
              }
              options={
                isMember && addTasksKey
                  ? [
                      {
                        label: 'Add Task',
                        icon: (
                          <Image
                            src={images.iconAddTask}
                            alt="Add Task"
                            width={16}
                            height={16}
                          />
                        ),
                        onClick: () => setShowTaskModal(true),
                      },
                    ]
                  : isMember & !addTasksKey
                  ? []
                  : [
                      {
                        label: 'Add Task',
                        icon: (
                          <Image
                            src={images.iconAddTask}
                            alt="Add Task"
                            width={16}
                            height={16}
                          />
                        ),
                        onClick: () => setShowTaskModal(true),
                      },
                      {
                        label: 'Add Project',
                        icon: (
                          <Image
                            src={images.iconAddProject}
                            alt="Add Project"
                            width={16}
                            height={16}
                          />
                        ),
                        onClick: () => {
                          router.push('/projects/add-projects');
                        },
                      },

                      ...(baseProjectId
                        ? []
                        : [
                            {
                              label: 'Edit Project',
                              icon: (
                                <Image
                                  src={images.iconAddTask}
                                  alt="edit Project"
                                  width={16}
                                  height={16}
                                />
                              ),
                              onClick: () => {
                                router.push(
                                  `/projects/add-projects?id=${projectId}`
                                );
                              },
                            },
                          ]),

                      // {
                      //   label: 'Add Client',
                      //   icon: (
                      //     <Image
                      //       src={images.iconDelete}
                      //       alt="Add Client"
                      //       width={16}
                      //       height={16}
                      //     />
                      //   ),
                      //   onClick: () => setShowClientModal(true),
                      // },

                      // ...(baseProjectId
                      //   ? []
                      //   : [
                      //       {
                      //         label: 'Duplicate Project',
                      //         icon: (
                      //           <Image
                      //             src={images.duplicateImage}
                      //             alt="Duplicate Project"
                      //             width={16}
                      //             height={16}
                      //           />
                      //         ),
                      //         onClick: () => fetchDuplicateProject(projectId),
                      //       },
                      //     ]),
                      ...(baseProjectId || projectType !== 'single'
                        ? []
                        : [
                            {
                              label: 'Duplicate Project',
                              icon: (
                                <Image
                                  src={images.duplicateImage}
                                  alt="Duplicate Project"
                                  width={16}
                                  height={16}
                                />
                              ),
                              onClick: () => fetchDuplicateProject(projectId),
                            },
                          ]),

                      // !baseProjectId ?  {
                      //   label: 'Duplicate Project',
                      //   icon: (
                      //     <Image
                      //       src={images.duplicateImage}
                      //       alt="Duplicate Project"
                      //       width={16}
                      //       height={16}
                      //     />
                      //   ),
                      //   onClick: () => fetchDuplicateProject(projectId),
                      // } : "",
                    ]
              }
            />
          ) : (
            ''
          )}

          {showTaskModal && (
            <AddTaskModal
              onClose={() => {
                setShowTaskModal(false);
                setSelectedTask(null);
              }}
              teamMembers={teamMembers}
              projectId={projectId}
              estimate={estimate}
              invoice={invoice}
              approvalTypeId={approvalTypeId}
              onSuccess={refreshDashboard}
              selectedTask={selectedTask}
              isMember={isMember}
              tasks={tasks}
            />
          )}
          {showLogModal && (
            <AddLogModal
              onClose={() => {
                setShowLogModal(false);
                setLogDefaultData({});
                setSelectedTask({});
              }}
              teamMembers={teamMembers}
              projectId={projectId}
              selectedTask={selectedTask}
              onSuccess={refreshDashboard}
              logDefaultData={logDefaultData}
              memberId={memberId}
              isMember={isMember}
              isShowMemberLog={isShowMemberLog}
            />
          )}

          {delId && (
            <DeleteConfirmationModal
              isOpen={isShowDel}
              onClose={() => {
                setIsShowDel(false);
                setDelId('');
                setDeleteWho('');
              }}
              onConfirm={handleConfirmDelete}
              headingName={deleteWho === 'log' ? 'Log' : 'Task'}
            />
          )}

          {isShowAlert && (
            <AlertBeforeStatusChange
              isOpen={isShowAlert}
              onClose={() => {
                setIsShowAlert(false);
                setSelectedTask(null);
                setIsReOpenTask(false);
              }}
              onConfirm={handleChangeStatus}
              heading1={isReOpenTask ? 'Reopen' : 'Mark task as'}
              heading2={isReOpenTask ? 'this Task?' : 'Complete'}
              activityName={isReOpenTask ? 'REOPEN' : 'COMPLETE'}
            />
          )}
        </div>

        {/* Table */}
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[600px] text-[9px] font-Figtree border border-gray-300">
            <thead className="sticky top-0 text-black font-medium bg-[#C5C5C5]">
              <tr className="border-b border-gray-300">
                <th className="text-start min-w-1/2 pl-4 p-1">TASK</th>
                <th className="text-center">STATUS</th>
                <th className="text-center">LOGGED</th>
                <th className="text-center">BILLABLE</th>
                <th className="text-center">VARIANCE</th>
                <th className="text-center">TM</th>
                <th className="text-center">INVOICE</th>
              </tr>
            </thead>
            <tbody>
              {tasks?.length > 0 ? (
                tasks?.map((task, index) => (
                  <React.Fragment key={index}>
                    <tr
                      style={{ backgroundColor: getRowColor(task.taskStatus) }}
                      className="text-black transition-all duration-200 border-b border-gray-300"
                    >
                      <td className="w-1/2 px-4 py-2 text-[12.5px] font-normal">
                        {task.description || 'NA'}
                      </td>
                      <td className="px-4 py-2 text-[12.5px] text-center">
                        <div className="flex justify-center items-center">
                          {/* {!isMember || (isMember && isProjectActive)
                            ? renderStatusContent(task.taskStatus || 'NA', task)
                            : 'Inactive'} */}

                          <div className="flex justify-center items-center">
                            {isProjectActive
                              ? renderStatusContent(
                                  task.taskStatus || 'NA',
                                  task
                                )
                              : 'Inactive'}
                          </div>

                          {}
                        </div>
                      </td>
                      <td className="text-center px-4 py-2 text-[12px] font-bold">
                        {task.taskLogged ?? 'NA'}
                      </td>
                      <td className="text-center px-4 py-2 text-[12px] font-bold">
                        {task.taskBillable ?? 'NA'}
                      </td>
                      <td
                        className={`text-center px-4 py-2 text-[12px] font-bold ${returnColor(
                          task?.variance
                        )}`}
                      >
                        {task?.variance ?? 'NA'}
                      </td>

                      {/* <td className="text-center px-4 py-2 text-[12px] font-bold">
                        {task?.isMemberDeleted
                          ? 'Deleted Member'
                          : task?.tm
                          ? task?.tm?.slice(0, 2)
                          : ''}
                      </td> */}

                      <td className="text-center px-4 py-2 text-[12px] font-bold">
                        {task?.timeSheetInitials}
                      </td>

                      <td className="text-center px-4 py-2 text-[12px] font-medium">
                        {task.invoice
                          ? `IN${task.invoice}`
                          : task.estimate
                          ? `CE${task.estimate}`
                          : task.taskApprovalTypeName}
                      </td>
                    </tr>
                    {task?.timeLogs?.map((log, index) => {
                      return (
                        task?.timeLogs[0]?.variance !== null && (
                          <tr
                            key={
                              log?._id || `${task?._id || 'task'}-log-${index}`
                            }
                            className="bg-[#f6f2bb] text-black transition-all duration-200 border-b border-gray-300"
                          >
                            <td className="w-1/2 px-4 py-2 text-[12.5px] font-normal">
                              {log?.note || 'NA'}
                            </td>
                            <td className="px-4 py-2 text-[12.5px] text-center">
                              {formatToDDMMYYYY(log?.date) || 'NA'}
                            </td>
                            <td className="text-center px-4 py-2 text-[12px] font-bold">
                              {log?.actualHours ?? 'NA'}
                            </td>
                            <td className="text-center px-4 py-2 text-[12px] font-bold">
                              {log?.billableHours ?? 'NA'}
                            </td>
                            <td
                              className={`text-center px-4 py-2 text-[12px] font-bold ${returnColor(
                                log?.variance
                              )}`}
                            >
                              {log?.variance ?? 'NA'}
                            </td>

                            <td className="text-center px-4 py-2 text-[12px] font-bold">
                              {log?.isMemberDeleted
                                ? 'Deleted Member'
                                : log?.timeSheetInitials?.slice(0, 2) ?? 'NA'}
                            </td>
                            <td className="text-center px-4 py-2 text-[12px] font-bold">
                              <div className="flex justify-center">
                                <ContextualPopup
                                  triggerIcon={
                                    // <span className="cursor-pointer text-blue-600 underline">
                                    //   Actions
                                    // </span>
                                    <FiMoreHorizontal
                                      size={18}
                                      className="text-black"
                                    />
                                  }
                                  options={[
                                    ...(!isMember ||
                                    (isMember &&
                                      log?.creatorId === userDetail?._id)
                                      ? [
                                          {
                                            label: 'Edit Log',
                                            icon: (
                                              <Image
                                                src={images.iconAddTask}
                                                alt="Edit Log"
                                                width={16}
                                                height={16}
                                              />
                                            ),
                                            onClick: () => {
                                              setLogDefaultData(log);
                                              setSelectedTask(task);
                                              setShowLogModal(true);
                                            },
                                          },
                                          {
                                            label: 'Delete Log',
                                            icon: (
                                              <Image
                                                src={images.iconDelete}
                                                alt="Delete Log"
                                                width={16}
                                                height={16}
                                              />
                                            ),
                                            onClick: () => {
                                              setIsShowDel(true);
                                              setDeleteWho('log');
                                              setDelId(log?._id);
                                            },
                                          },
                                        ]
                                      : []),
                                  ]}
                                />
                              </div>
                            </td>
                          </tr>
                        )
                      );
                    })}
                  </React.Fragment>
                ))
              ) : (
                <tr
                  className={`bg-lightWhite text-black transition-all duration-200 border-b border-gray-300`}
                >
                  <td className="w-1/2 px-4 py-2 text-[12.5px] font-bold">
                    NA
                  </td>
                  <td className="px-4 py-2 text-[12.5px] text-center font-bold">
                    NA
                  </td>
                  <td className="text-center px-4 py-2 text-[12px] font-bold">
                    NA
                  </td>
                  <td className="text-center px-4 py-2 text-[12px] font-bold">
                    NA
                  </td>
                  <td
                    className={`text-center px-4 py-2 text-[12px] font-bold `}
                  >
                    NA
                  </td>
                  <td className="text-center px-4 py-2 text-[12px] font-bold">
                    NA
                  </td>

                  <td className="text-center px-4 py-2 text-[12px] font-bold">
                    NA
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
