'use client';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { fetchSettings } from '../redux/slices/userSlice';

export default function SettingsInitializer() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchSettings());

    const intervalId = setInterval(() => {
      dispatch(fetchSettings());
    }, 5 * 60 * 1000);

    return () => clearInterval(intervalId);
  }, [dispatch]);

  return null;
}
