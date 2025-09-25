'use client';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSettings } from '../redux/slices/userSlice';

export default function SettingsInitializer() {
  const dispatch = useDispatch();

  const userDetail = useSelector((state) => state.user.userDetail);

  useEffect(() => {
    if (!userDetail || !userDetail?.type) return;

    dispatch(fetchSettings());

    const intervalId = setInterval(() => {
      dispatch(fetchSettings());
    }, 5 * 60 * 1000);

    return () => clearInterval(intervalId);
  }, [dispatch, userDetail]);

  return null;
}

