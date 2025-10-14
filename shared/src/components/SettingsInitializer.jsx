'use client';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSettings } from '../redux/slices/userSlice';

export default function SettingsInitializer() {
  const dispatch = useDispatch();
  const { userDetail, token } = useSelector((state) => state.user);


  useEffect(() => {
    if (token && userDetail?.type) {
      dispatch(fetchSettings());

      const intervalId = setInterval(() => {
        dispatch(fetchSettings());
      },  2 * 60 * 1000);

      return () => clearInterval(intervalId);
    }
  }, [dispatch, token, userDetail?.type]);

  return null;
}
