// shared/api/apiInstance.js

import axios from 'axios';
import { STATUS_MSG } from '../utils/statusMsg';
import { STATUS_CODES } from '../utils/statusCode';
import Toster, { TOSTER_MSG } from '../utils/Toaster';
import { v4 as uuidv4 } from 'uuid';

// Generate or retrieve Device ID
const getDeviceId = () => {
  if (typeof window === 'undefined') return null;

  const key = process.env.NEXT_PUBLIC_DEVICE_ID_KEY;
  let id = localStorage.getItem(key);

  if (!id) {
    id = uuidv4();
    localStorage.setItem(key, id);
  }

  return id;
};

// Generate or retrieve Device Token
const getDeviceToken = () => {
  if (typeof window === 'undefined') return uuidv4();

  const key = process.env.NEXT_PUBLIC_DEVICE_TOKEN;
  let token = localStorage.getItem(key);

  if (!token) {
    token = uuidv4();
    localStorage.setItem(key, token);
  }

  return token;
};

const API_BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
const API_PROXY_URL = process.env.NEXT_PUBLIC_API_PROXY_URL;
// Axios instance
export const apiInstance = axios.create({
  baseURL: API_PROXY_URL,
  headers: {
    'api-key': process.env.NEXT_PUBLIC_API_KEY,
    'device-id': getDeviceId(),
    'device-type': process.env.NEXT_PUBLIC_DEVICE_TYPE,
    'device-token': getDeviceToken(),
  },
});

// Interceptors
export const setupInterceptors = (store) => {
  apiInstance.interceptors.request.use(
    (config) => {
      const token = store.getState()?.user?.userDetail?.token;
      if (token) config.headers['access-token'] = token;
      return config;
    },
    (error) => Promise.reject(error)
  );

  apiInstance.interceptors.response.use(
    (response) => response,
    (error) => {
      const errData = error?.response?.data;
      const code = errData?.code;
      const message = STATUS_MSG[code];

      if (code === STATUS_CODES.VALIDATION_ERROR) {
        Toster(errData?.message, 'error');
      } else if (
        code === STATUS_CODES.INVALID_TOKEN ||
        code === STATUS_CODES.TOKEN_IS_REQUIRED ||
        code === STATUS_CODES.UNAUTHORIZED
      ) {
        Toster(TOSTER_MSG.SESSION_EXPIRED, 'error');

        setTimeout(() => {
          if (window.location.pathname !== '/') {
            window.location.href = '/';
          }
        }, 800);
        // setTimeout(() => (window.location.href = '/'), 800);
      } else if (code === STATUS_CODES.ACCOUNT_INACTIVE) {
        Toster(TOSTER_MSG.ACCOUNT_INACTIVE, 'error');
        setTimeout(() => {
          if (window.location.pathname !== '/') {
            window.location.href = '/';
          }
        }, 800);
        // setTimeout(() => (window.location.href = '/'), 800);
      } else if (
        code === STATUS_CODES.EXCEED_LIMIT ||
        code === STATUS_CODES.NOT_SUBSCRIBED
      ) {
        return error.response;
      } else {
        Toster(message || errData?.message || 'Something went wrong', 'error');
         return error?.response;
      }

      return Promise.reject(errData || error);
    }
  );
};

//  Utility API functions
export const getMethod = async (url, params) => {
  const response = await apiInstance.get(url, { params });
  return response;
};

export const postMethod = async (url, data) => {
  try {
    const response = await apiInstance.post(url, data);
    return response.data;
  } catch (error) {
    return error.response;
  }
};

export const putMethod = async (url, data) => {
  const response = await apiInstance.put(url, data);
  return response.data;
};

export const deleteMethod = async (url) => {
  const response = await apiInstance.delete(url);
  return response.data;
};

export const patchMethod = async (url, data) => {
  try {
    const response = await apiInstance.patch(url, data);
    return response.data;
  } catch (error) {
    return error;
  }
};
