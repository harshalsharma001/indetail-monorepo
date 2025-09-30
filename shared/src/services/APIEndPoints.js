// APIEndpoints.js

const ADMIN_BASE = '/admin';
export const ADMIN_USER_LOGIN = `${ADMIN_BASE}/login`;
export const ADMIN_CLIENT_LIST = `${ADMIN_BASE}/client`;
export const ADMIN_ADD_CLIENT = `${ADMIN_BASE}/client`;
export const ADMIN_UPDATE_CLIENT = `${ADMIN_BASE}/client`;
export const ADMIN_DELETE_CLIENT = `${ADMIN_BASE}/client`;
export const ADMIN_CLIENT_DETAILS = `${ADMIN_BASE}/client`;

export const ADMIN_PROJECT_LIST = `${ADMIN_BASE}/project`;
export const ADMIN_ADD_PROJECT = `${ADMIN_BASE}/project`;
export const ADMIN_UPDATE_PROJECT = `${ADMIN_BASE}/project`;
export const ADMIN_DELETE_PROJECT = `${ADMIN_BASE}/project`;

export const FETCH_MEMBERS_LIST = `${ADMIN_BASE}/member`;
export const ADD_MEMBER = `${ADMIN_BASE}/member`;
export const DELETE_MEMBER = `${ADMIN_BASE}/member`;
export const FETCH_MEMBER_DETAILS = `${ADMIN_BASE}/member`;
export const UPDATE_MEMBER_DETAILS = `${ADMIN_BASE}/member`;
export const FETCH_SETTING = `${ADMIN_BASE}/setting`;
export const ADD_UPDATE_COLOR = `${ADMIN_BASE}/setting/saveColors`;
export const ADD_UPDATE_HOURLY_RATE = `${ADMIN_BASE}/setting/hourlyRate`;
export const SETTINGS_APPROVAL_TYPE = `${ADMIN_BASE}/setting/approvalType`;
export const SETTINGS_SAVE_COLORS = `${ADMIN_BASE}/setting/colors`;
export const ADMIN_LOGOUT = `${ADMIN_BASE}/profile/logout`;
export const ADMIN_GENERATE_CLIENT_LINK_CODE = `${ADMIN_BASE}/client`;

export const ADMIN_DASHBOARD_LIST = `${ADMIN_BASE}/profile/dashboard`;
export const ADMIN_DASHBOARD_MEMBER_DETAILS = `${ADMIN_BASE}/profile/member`;
export const ADMIN_ADD_NEW_TASK = `${ADMIN_BASE}/task`;
export const ADMIN_UPDATE_TASK = `${ADMIN_BASE}/task`;
export const ADMIN_TASK_DETAILS = `${ADMIN_BASE}/task`;
export const ADMIN_SAVE_LOG_TIME = `${ADMIN_BASE}/task/log`;

export const DELETE_TASK = `${ADMIN_BASE}/task`;
export const DELETE_LOG = `${ADMIN_BASE}/task/log`;

// export const ADMIN_MEMBER_PROJECT_LIST = `${ADMIN_BASE}/project`;

export const ADMIN_PROJECTS_DETAILS = `${ADMIN_BASE}/project`;
export const ADMIN_PROJECT_NOTES = `${ADMIN_BASE}/project`;
export const ADMIN_SAVE_PROJECT_NOTES = `${ADMIN_BASE}/project/notes`;
export const ADMIN_DELETE_PROJECT_NOTE = `${ADMIN_BASE}/project/note`;
export const ADMIN_DELETE_PROJECT_NOTE_FILES = `${ADMIN_BASE}/project/notes`;

export const ADMIN_DUPLICATE_PROJECT = `${ADMIN_BASE}/project`;

export const ADMIN_FETCH_TASK_MEMBERS = `${ADMIN_BASE}/task`;
export const ADMIN_TASK_HOURS = `${ADMIN_BASE}/task/hours`;

//==========member side apis==========
const MEMBER_BASE = 'member';
export const MEMBER_TASK_DETAILS = `${MEMBER_BASE}/task`;

export const DELETE_LOG_MEMBER = `${MEMBER_BASE}/task/log`;
export const DELETE_TASK_MEMBER = `${MEMBER_BASE}/task`;
export const MEMBER_SAVE_LOG_TIME = `${MEMBER_BASE}/task/log`;
export const MEMBER_USER_LOGIN = `${MEMBER_BASE}/auth/login`;
export const MEMBER_LOGOUT = `${MEMBER_BASE}/profile/logout`;
export const FETCH_MEMBER_PROFILE = `${MEMBER_BASE}/profile`;
export const UPDATE_MEMBER_PROFILE = `${MEMBER_BASE}/profile`;
export const FETCH_MEMBER_CLIENT_LIST = `${MEMBER_BASE}/client`;
export const FETCH_MEMBER_DASHBOARD_LIST = `${MEMBER_BASE}/profile/dashboard`;
export const MEMBER_FETCH_TASK = `${MEMBER_BASE}/task`;
export const MEMBER_DELETE_TASK = `${MEMBER_BASE}/task`;
export const MEMBER_UPDATE_TASK = `${MEMBER_BASE}/task`;
export const MEMBER_ADD_NEW_TASK = `${MEMBER_BASE}/task`;

export const MEMBER_PROJECTS_NOTES = `${MEMBER_BASE}/project`;
export const MEMBER_PROJECTS_DETAILS = `${MEMBER_BASE}/project`;
export const MEMBER_PROJECTS_LIST = `${MEMBER_BASE}/project`;

export const MEMBER_TASK_HOURS = `${MEMBER_BASE}/task/hours`;


//client side api======
const CLIENT_BASE = '/client';
export const CLIENT_PROJECTS = `${CLIENT_BASE}`;
export const CLIENT_PROJECTS_DETAILS = `${CLIENT_BASE}/project`;
export const FETCH_CLIENT_SETTING = `${CLIENT_BASE}`;
