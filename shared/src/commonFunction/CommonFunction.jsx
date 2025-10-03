'use client';
import React from 'react';

import { v4 as uuidv4 } from 'uuid';

export const getDeviceIdKey = () => {
  if (typeof window === 'undefined') return null;

  // Determine based on current hostname or a global flag
  if (window.location.hostname.includes('admin')) {
    return process.env.NEXT_PUBLIC_DEVICE_ID_KEY;
  } else {
    return process.env.NEXT_PUBLIC_DEVICE_ID_KEY;
  }
};

export function getDeviceToken() {
  if (typeof window === 'undefined') {
    return uuidv4();
  }

  let deviceToken = localStorage.getItem(process.env.NEXT_PUBLIC_DEVICE_TOKEN);
  if (!deviceToken) {
    deviceToken = (crypto.randomUUID && crypto.randomUUID()) || uuidv4();
    localStorage.setItem(process.env.NEXT_PUBLIC_DEVICE_TOKEN, deviceToken);
  }
  return deviceToken;
}

export const validationFieldMsg = (msg, theme = 'dark') => {
  const textColor = theme === 'light' ? 'text-red-500' : 'text-validation-red';
  return <p className={`${textColor} font-sans text-[12px] mt-1`}>{msg}</p>;
};

export const getCurrentMonthLabelAndIndex = () => {
  const date = new Date();
  const monthIndex = date.getMonth(); // 0 = Jan, 11 = Dec
  const year = date.getFullYear();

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

  const label = `${monthNames[monthIndex]} ${year}`;
  return { label, index: monthIndex };
};

export const formatDate = (date) => {
  if (!date) return '';

  if (typeof date === 'string') {
    date = new Date(date + '-01');
  }

  const month = date.toLocaleString('default', { month: 'long' });
  const year = date.getFullYear();
  return `${month} ${year}`;
};

export const formatToDDMMYYYY = (dateString) => {
  if (!dateString) return '';

  const date = new Date(dateString);

  if (isNaN(date.getTime())) return '';

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
};

export const formatToYYYYMMDD = (dateString) => {
  if (!dateString) return '';

  const date = new Date(dateString);

  if (isNaN(date.getTime())) return '';

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  return `${year}-${month}-${day}`;
};

export const returnColor = (value) => {
  if (String(value)?.includes('-')) {
    return 'text-[#ff0000]';
  } else if (String(value) === '00:00') {
    return 'text-[#000000]';
  } else {
    return 'text-[#2489b3]';
  }
};

export const formatNoteDate = (dateString) => {
  if (!dateString) return '';

  const date = new Date(dateString);

  const days = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];
  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];

  const dayName = days[date.getDay()];
  const day = String(date.getDate()).padStart(2, '0');
  const month = months[date.getMonth()];

  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return `${dayName} ${day} ${month} at ${hours}:${minutes}`;
};

// Convert "YYYY-MM" or valid date string to "Month YYYY"
export const formatMonthYear = (dateString) => {
  if (!dateString) return 'NA';

  try {
    if (/^\d{4}-\d{2}$/.test(dateString)) {
      dateString = dateString + '-01';
    }

    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'NA';

    const month = date.toLocaleString('default', { month: 'long' });
    const year = date.getFullYear();

    return `${month} ${year}`;
  } catch (err) {
    return 'NA';
  }
};

export const hasHtmlContent = (htmlString) => {
  if (!htmlString) return false;

  const text = htmlString?.replace(/<[^>]*>/g, '')?.trim();

  return text?.length > 0;
};

export const formatDateLong = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  const weekday = date.toLocaleDateString('en-GB', { weekday: 'long' });
  const day = date.getDate();
  const month = date.toLocaleDateString('en-GB', { month: 'long' });
  const year = date.getFullYear();
  return `${weekday}, ${day} ${month} ${year}`;
};

  // Convert "YYYY-MM" → Date
 export const parseToDate = (val) => {
    if (!val) return null;
    const [year, month] = val.split('-');
    return new Date(Number(year), Number(month) - 1);
  };

  // Convert Date → "YYYY-MM"
 export const formatToValue = (date) => {
    if (!date) return '';
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    return `${date.getFullYear()}-${month}`;
  };
