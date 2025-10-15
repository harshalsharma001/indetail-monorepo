'use client';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSettings } from '../redux/slices/userSlice';
import { PROJECT_TYPES } from '../utils/Constant';

export default function SettingsInitializer() {
  const dispatch = useDispatch();
  const { userDetail, token } = useSelector((state) => state.user);

  useEffect(() => {
    if (token && userDetail?.type !== PROJECT_TYPES.ADMIN) {
      dispatch(fetchSettings());

      const intervalId = setInterval(() => {
        dispatch(fetchSettings());
      }, 2 * 60 * 1000);

      return () => clearInterval(intervalId);
    }
  }, [dispatch, token, userDetail?.type, userDetail?.projectType]);

  return null;
}
