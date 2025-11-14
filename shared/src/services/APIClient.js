import {
  ADD_UPDATE_COLOR,
  ADD_UPDATE_HOURLY_RATE,
  FETCH_SETTING,
  ADMIN_USER_LOGIN,
  ADMIN_CLIENT_LIST,
  ADMIN_ADD_CLIENT,
  ADMIN_UPDATE_CLIENT,
  ADMIN_DELETE_CLIENT,
  ADMIN_CLIENT_DETAILS,
  ADMIN_PROJECT_LIST,
  ADMIN_ADD_PROJECT,
  DELETE_MEMBER,
  FETCH_MEMBERS_LIST,
  ADD_MEMBER,
  FETCH_MEMBER_DETAILS,
  UPDATE_MEMBER_DETAILS,
  SETTINGS_APPROVAL_TYPE,
  SETTINGS_SAVE_COLORS,
  MEMBER_USER_LOGIN,
  UPDATE_MEMBER_PROFILE,
  FETCH_MEMBER_PROFILE,
  MEMBER_LOGOUT,
  ADMIN_LOGOUT,
  ADMIN_GENERATE_CLIENT_LINK_CODE,
  FETCH_MEMBER_CLIENT_LIST,
  CLIENT_PROJECTS,
  ADMIN_DASHBOARD_LIST,
  ADMIN_ADD_NEW_TASK,
  ADMIN_SAVE_LOG_TIME,
  ADMIN_TASK_DETAILS,
  ADMIN_UPDATE_TASK,
  FETCH_MEMBER_DASHBOARD_LIST,
  MEMBER_ADD_NEW_TASK,
  MEMBER_UPDATE_TASK,
  MEMBER_TASK_DETAILS,
  ADMIN_PROJECT_NOTES,
  MEMBER_FETCH_TASK,
  MEMBER_DELETE_TASK,
  ADMIN_SAVE_PROJECT_NOTES,
  ADMIN_DELETE_PROJECT_NOTE,
  ADMIN_DELETE_PROJECT_NOTE_FILES,
  CLIENT_PROJECTS_DETAILS,
  ADMIN_PROJECTS_DETAILS,
  MEMBER_PROJECTS_DETAILS,
  MEMBER_SAVE_LOG_TIME,
  MEMBER_PROJECTS_NOTES,
  MEMBER_PROJECTS_LIST,
  ADMIN_DUPLICATE_PROJECT,
  ADMIN_FETCH_TASK_MEMBERS,
  FETCH_CLIENT_SETTING,
  MEMBER_TASK_HOURS,
  ADMIN_TASK_HOURS,
} from './APIEndPoints';
import {
  deleteMethod,
  getMethod,
  patchMethod,
  postMethod,
  putMethod,
} from './APIInstance';

//API:Admin Login
export const adminLogin = async (data) => {
  try {
    const response = await postMethod(ADMIN_USER_LOGIN, data);
    return response;
  } catch (error) {}
};

export const adminLogout = async () => {
  try {
    const response = await getMethod(ADMIN_LOGOUT);

    return response;
  } catch (error) {}
};

// export const fetchSettings = async () => {
//   try {
//     const response = await getMethod(FETCH_SETTING);
//     return response;
//   } catch (error) {}
// };

// API utility
export const fetchSettings = async (withDeletedData) => {
  try {
    const response = await getMethod(
      `${FETCH_SETTING}?withDeletedData=${withDeletedData}`
    );
    return response;
  } catch (error) {
    console.error('Error in fetchSettingsAPI:', error);
    throw error;
  }
};

export const addUpdateColor = async () => {
  try {
    const response = await postMethod(ADD_UPDATE_COLOR);
    return response;
  } catch (error) {}
};

export const addUpdateHourlyRate = async (data) => {
  try {
    const response = await postMethod(ADD_UPDATE_HOURLY_RATE, data);
    return response;
  } catch (error) {}
};

//admin client module api
export const addApprovalType = async (data) => {
  try {
    const response = await postMethod(SETTINGS_APPROVAL_TYPE, data);
    return response;
  } catch (error) {}
};

export const updateApprovalType = async (data, id) => {
  try {
    const response = await putMethod(`${SETTINGS_APPROVAL_TYPE}/${id}`, data);

    return response;
  } catch (error) {}
};

export const deleteApprovalType = async (id) => {
  try {
    const response = await deleteMethod(`${SETTINGS_APPROVAL_TYPE}/${id}`);
    return response;
  } catch (error) {}
};

export const saveColors = async (data) => {
  try {
    const response = await putMethod(SETTINGS_SAVE_COLORS, data);
    return response;
  } catch (error) {}
};

// fetch admin client list api

export const fetchClientList = async (params = {}) => {
  try {
    const response = await getMethod(ADMIN_CLIENT_LIST, params);
    return response?.data || [];
  } catch (error) {
    console.error('Error fetching client list:', error);
    return [];
  }
};

export const fetchClientDetails = async (clientId) => {
  try {
    const response = await getMethod(`${ADMIN_CLIENT_DETAILS}/${clientId}`);
    return response?.data || null;
  } catch (error) {
    console.error('Error fetching client details:', error);
    return null;
  }
};

export const adminAddClient = async (data) => {
  try {
    const response = await postMethod(ADMIN_ADD_CLIENT, data);
    return response;
  } catch (error) {}
};

export const adminUpdateClient = async (id, data) => {
  try {
    const response = await putMethod(`${ADMIN_UPDATE_CLIENT}/${id}`, data);
    return response;
  } catch (error) {
    throw error;
  }
};

export const deleteAdminClient = async (id, formData) => {
  try {
    const response = await deleteMethod(
      `${ADMIN_DELETE_CLIENT}/${id}`,
      formData
    );
    return response;
  } catch (error) {
    console.error('Delete API error:', error);
  }
};

export const deleteTask = async (url) => {
  try {
    const response = await deleteMethod(url);
    return response;
  } catch (error) {
    console.log('Delete API error:', error);
  }
};

export const fetchMembersList = async (params = {}) => {
  try {
    const response = await getMethod(FETCH_MEMBERS_LIST, params);
    return response?.data || [];
  } catch (error) {
    console.error('Error fetching members list:', error);
    return [];
  }
};

export const addMember = async (data) => {
  try {
    const response = await postMethod(ADD_MEMBER, data);
    return response;
  } catch (error) {
    console.error('Error in addMember:', error);
    throw error;
  }
};

//admin project module api
export const fetchProjectList = async (data) => {
  try {
    const response = await getMethod(ADMIN_PROJECT_LIST, data);
    return response?.data || [];
  } catch (error) {
    console.error('Error fetching client list:', error);
    return [];
  }
};

export const fetchProjectDetails = async (id) => {
  try {
    const response = await getMethod(`${ADMIN_PROJECT_LIST}/${id}`);
    return response?.data || [];
  } catch (error) {
    return [];
  }
};

export const adminAddProject = async (data) => {
  try {
    const response = await postMethod(ADMIN_ADD_PROJECT, data);
    return response;
  } catch (error) {}
};

export const getClientLinkCode = async (clientId) => {
  try {
    const response = await patchMethod(
      `${ADMIN_GENERATE_CLIENT_LINK_CODE}/${clientId}/clientLinkCode`
    );
    return response;
  } catch (error) {
    console.error('Error fetching client details:', error);
    return null;
  }
};

export const fetchAdminDashboardList = async (params) => {
  try {
    const response = await getMethod(ADMIN_DASHBOARD_LIST, params);
    return response;
  } catch (error) {
    console.error('Error fetching admin dashboard list:', error);
    throw error;
  }
};

export const fetchAdminDashboardDetails = async (params) => {
  try {
    const url = `/admin/profile/member/${params?.memberId}?monthYear=${params?.monthYear}&page=${params?.page}`;
    const response = await getMethod(url);
    return response;
  } catch (error) {
    console.error('Error fetching admin dashboard list:', error);
    throw error;
  }
};

export const updateProjectDetails = async (id, data) => {
  try {
    const response = await putMethod(`${ADMIN_PROJECT_LIST}/${id}`, data);
    return response;
  } catch (error) {
    return [];
  }
};

export const deleteProject = async (id) => {
  try {
    const response = await deleteMethod(`${ADMIN_PROJECT_LIST}/${id}`);
    return response;
  } catch (error) {
    return [];
  }
};

export const deleteHourlyRate = async (id) => {
  try {
    const response = await deleteMethod(`${ADD_UPDATE_HOURLY_RATE}/${id}`);
    return response;
  } catch (error) {}
};

export const deleteAdminProject = async (id, formData) => {
  try {
    const response = await deleteMethod(
      `${ADMIN_DELETE_CLIENT}/${id}`,
      formData
    );
    return response;
  } catch (error) {
    console.error('Delete API error:', error);
  }
};

export const deleteMember = async (id) => {
  try {
    const response = await deleteMethod(`${DELETE_MEMBER}/${id}`);
    return response;
  } catch (error) {}
};

export const fetchMemberDetails = async (id) => {
  try {
    const response = await getMethod(`${FETCH_MEMBER_DETAILS}/${id}`);
    return response;
  } catch (error) {}
};

export const updateMemberDetails = async (id, data) => {
  try {
    const response = await putMethod(`${UPDATE_MEMBER_DETAILS}/${id}`, data);
    return response;
  } catch (error) {
    console.error('Update failed:', error);
  }
};

export const memberLogin = async (data) => {
  try {
    const response = await postMethod(MEMBER_USER_LOGIN, data);
    return response;
  } catch (error) {}
};

export const memberLogout = async () => {
  try {
    const response = await getMethod(MEMBER_LOGOUT);

    return response;
  } catch (error) {}
};

export const fetchMemberProfile = async () => {
  try {
    const response = await getMethod(FETCH_MEMBER_PROFILE);
    return response;
  } catch (error) {}
};

export const updateMemberProfile = async (data) => {
  try {
    const response = await putMethod(UPDATE_MEMBER_PROFILE, data);
    return response;
  } catch (error) {
    throw error;
  }
};

export const fetchMemberClientList = async (params = {}) => {
  try {
    const response = await getMethod(FETCH_MEMBER_CLIENT_LIST, params);
    return response?.data || [];
  } catch (error) {
    console.error('Error fetching client list:', error);
    return [];
  }
};

// client
export const fetchClientProjects = async (clientLinkCode) => {
  try {
    const response = await getMethod(`${CLIENT_PROJECTS}/${clientLinkCode}`);
    return response?.data || null;
  } catch (error) {
    console.error('Error fetching client details:', error);
    return null;
  }
};

export const addNewTask = async (data, isMember) => {
  const sendUrl = isMember ? MEMBER_ADD_NEW_TASK : ADMIN_ADD_NEW_TASK;
  try {
    const response = await postMethod(sendUrl, data);
    return response;
  } catch (error) {}
};

export const updateAdminTask = async (id, data, isMember) => {
  const sendUrl = isMember ? MEMBER_UPDATE_TASK : ADMIN_UPDATE_TASK;
  try {
    const response = await putMethod(`${sendUrl}/${id}`, data);
    return response;
  } catch (error) {
    console.log('API error in updateAdminTask:', error);
    throw error;
  }
};

export const fetchTaskDetails = async (id, isMember) => {
  const sendUrl = isMember ? MEMBER_TASK_DETAILS : ADMIN_TASK_DETAILS;
  try {
    const response = await getMethod(`${sendUrl}/${id}`);
    return response;
  } catch (error) {}
};

export const saveLogTime = async (data, isMember) => {
  const sendUrl = isMember ? MEMBER_SAVE_LOG_TIME : ADMIN_SAVE_LOG_TIME;

  try {
    const response = await postMethod(sendUrl, data);
    return response;
  } catch (error) {}
};

export const fetchMemberDashboardList = async (params) => {
  try {
    const response = await getMethod(FETCH_MEMBER_DASHBOARD_LIST, params);
    return response;
  } catch (error) {
    console.error('Error fetching admin dashboard list:', error);
    throw error;
  }
};

// export const fetchAdminProjectDetails = async (id, isMember) => {
//   try {
//     const url = isMember
//       ? `${MEMBER_PROJECTS_DETAILS}/${id}/timesheet`
//       : `${ADMIN_PROJECTS_DETAILS}/${id}/timesheet`;
//     const response = await getMethod(url);
//     return response;
//   } catch (error) {}
// };

export const fetchAdminProjectDetails = async (
  id,
  isMember,
  taskStatus,
  repeatingMonth = ''
) => {
  try {
    const url = isMember
      ? `${MEMBER_PROJECTS_DETAILS}/${id}/timesheet`
      : `${ADMIN_PROJECTS_DETAILS}/${id}/timesheet`;

    const params = new URLSearchParams();
    if (taskStatus) params.append('taskStatus', taskStatus);
    if (repeatingMonth) params.append('repeatingMonth', repeatingMonth);

    const queryString = params.toString() ? `?${params.toString()}` : '';
    const response = await getMethod(`${url}${queryString}`);

    return response;
  } catch (error) {
    console.log('Error fetching project details:', error);
    return response;
  }
};

export const changeTaskStatus = async (url, data) => {
  try {
    const response = await patchMethod(url, data);

    return response;
  } catch (error) {
    console.log('Error fetching project details:', error);
    return response;
  }
};

export const fetchAdminProjectsNotes = async (id, page, isMember) => {
  try {
    // const response = await getMethod(
    //   `${ADMIN_PROJECT_NOTES}/${id}/notes?page=${page}`
    // );

    const url = isMember
      ? `${MEMBER_PROJECTS_NOTES}/${id}/notes?page=${page}`
      : `${ADMIN_PROJECT_NOTES}/${id}/notes?page=${page}`;
    const response = await getMethod(url);
    return response;
  } catch (error) {
    console.error('Error fetching project notes:', error);
    return null;
  }
};

export const adminSaveNotes = async (data) => {
  try {
    const response = await postMethod(ADMIN_SAVE_PROJECT_NOTES, data);
    return response;
  } catch (error) {}
};

export const deleteProjectNote = async (id) => {
  try {
    const response = await deleteMethod(`${ADMIN_DELETE_PROJECT_NOTE}/${id}`);
    return response;
  } catch (error) {
    return [];
  }
};

export const deleteProjectNoteFile = async (noteId, fileId) => {
  try {
    const response = await deleteMethod(
      `${ADMIN_DELETE_PROJECT_NOTE_FILES}/${noteId}/file/${fileId}`
    );
    return response;
  } catch (error) {
    return [];
  }
};

// export const fetchClientProjectDetails = async (id) => {
//   try {
//     const response = await getMethod(`${CLIENT_PROJECTS_DETAILS}/${id}`);
//     return response;
//   } catch (error) {}
// };

export const fetchClientProjectDetails = async (id, params = {}) => {
  try {
    const response = await getMethod(
      `${CLIENT_PROJECTS_DETAILS}/${id}`,
      params
    );
    return response;
  } catch (error) {
    console.error('Error in fetchClientProjectDetails:', error);
    throw error;
  }
};

export const memberAddNewTask = async (data) => {
  try {
    const response = await postMethod(MEMBER_ADD_NEW_TASK, data);
    return response;
  } catch (error) {}
};
export const memberUpdateTask = async (id, data) => {
  try {
    const response = await putMethod(`${MEMBER_UPDATE_TASK}/${id}`, data);
    return response;
  } catch (error) {
    console.error('API error in updateMemberTask:', error);
    throw error;
  }
};
export const memberFetchTask = async (id) => {
  try {
    const response = await getMethod(`${MEMBER_FETCH_TASK}/${id}`);
    return response;
  } catch (error) {}
};

export const memberDeleteTask = async (id) => {
  try {
    const response = await deleteMethod(`${MEMBER_DELETE_TASK}/${id}`);
    return response;
  } catch (error) {}
};

export const fetchMemberProjectList = async (data) => {
  try {
    const response = await getMethod(MEMBER_PROJECTS_LIST, data);
    return response?.data || [];
  } catch (error) {
    console.error('Error fetching client list:', error);
    return [];
  }
};

// add duplicate project api
export const getAdminDuplicateProject = async (id) => {
  try {
    const response = await getMethod(
      `${ADMIN_DUPLICATE_PROJECT}/${id}/duplicate`
    );
    return response?.data || [];
  } catch (error) {
    console.error('Error duplicating project', error);
    return [];
  }
};
export const fetchTaskMembers = async (id) => {
  try {
    const response = await getMethod(
      `${ADMIN_FETCH_TASK_MEMBERS}/${id}/members`
    );
    return response?.data || [];
  } catch (error) {
    console.error('Error fetching task members list:', error);
    throw error;
  }
};

export const fetchClientSettings = async (id) => {
  try {
    const response = await getMethod(`${FETCH_CLIENT_SETTING}/${id}/setting`);
    return response?.data || [];
  } catch (error) {
    console.error('Error fetching task members list:', error);
    throw error;
  }
};

export const fetchAdminTaskHours = async (params) => {
  try {
    const response = await getMethod(ADMIN_TASK_HOURS, params);
    return response;
  } catch (error) {
    console.error('Error fetching admin dashboard list:', error);
    throw error;
  }
};

export const fetchMemberTaskHours = async (params) => {
  try {
    const response = await getMethod(MEMBER_TASK_HOURS, params);
    return response;
  } catch (error) {
    console.error('Error fetching admin dashboard list:', error);
    throw error;
  }
};
