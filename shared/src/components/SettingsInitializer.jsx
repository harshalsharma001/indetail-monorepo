'use client';
import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSettings } from '../redux/slices/userSlice';

export default function SettingsInitializer() {
  const dispatch = useDispatch();

  const { token } = useSelector((state) => state.user);
   const isInitialized = useRef(false); 

 useEffect(() => {
   // only run once when logged in and not already initialized
   if (!token || isInitialized.current) return;

   isInitialized.current = true;
   dispatch(fetchSettings(true));
  }, [dispatch, token]);

  return null;
}
