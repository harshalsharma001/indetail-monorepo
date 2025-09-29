'use client';

import {
  CommonLayout,
  fetchMembersList,
  images,
  STATUS_CODES,
  UserContext,
} from '@in-detail/shared';
import Image from 'next/image';
import { useCallback, useContext, useEffect, useState } from 'react';
import HoursChart from './HoursChart';
import Select from 'react-select';
import { fetchAdminTaskHours } from '../services/APIClient';

export default function HoursPage() {
  const today = new Date();
  const currentMonth = `${today.getFullYear()}-${(today.getMonth() + 1)
    .toString()
    .padStart(2, '0')}`;

  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [teamMembers, setTeamMembers] = useState([]);
  const { setIsLoading } = useContext(UserContext);

  const [selectedMember, setSelectedMember] = useState('combined');
  const [days, setDays] = useState([]);
  const [dailyBilable, setDailyBilable] = useState(null);
  const [totalBilable, setTotalBilable] = useState(null);
  const [totalLogged, setTotalLogged] = useState(null);
  const [totalVariance, setTotalVariance] = useState(null);




  const handleMonthSelect = (value) => {
    if (!value) {
      setSelectedMonth(currentMonth);
    } else {
      setSelectedMonth(value);
    }
  };

  const data = Array.from({ length: 15 }, (_, i) => {
    const day = i + 1;
    return {
      date: `2025-08-${day.toString().padStart(2, '0')}`,
      logged: Math.floor(Math.random() * 10) + 1, // random 1-10 hrs
      billable: Math.floor(Math.random() * 10) + 1, // random 1-10 hrs
    };
  });

  // fetch members list
  const getMembersList = useCallback(async () => {
    try {
      setIsLoading(true);

      let params = { status: 1 };

      const response = await fetchMembersList(params);

      if (response?.code === STATUS_CODES.SUCCESS) {
        setTeamMembers(response?.data?.memberList || []);
      } else {
        setTeamMembers([]);
        response?.code && toast.error(STATUS_MSG[response.code]);
      }

      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    getMembersList();
  }, [getMembersList]);

  const memberOptions = [
    { value: 'all', label: 'Combined Team Hours' }, // custom option first
    ...teamMembers.map((member) => ({
      value: member.memberId, // change key name as per your API
      label: `${member.firstName} ${member.surname}`, // full name
    })),
  ];

  const getAdminTaskHours = async () => {
    try {
      setIsLoading(true);
      const params = {
        monthYear: selectedMonth,
        // memberId: "",
      };
      const response = await fetchAdminTaskHours(params);
      if (response?.data?.code === STATUS_CODES.SUCCESS) {
        console.log('check response', response?.data?.data);

        setDays(response?.data?.data?.days);
        setDailyBilable(response?.data?.data?.dailyBillableAverage);
        setTotalBilable(response?.data?.data?.totalBillable);
        setTotalLogged(response?.data?.data?.totalLogged);
        setTotalVariance(response?.data?.data?.totalVariance);
      } else {
      }
    } catch (error) {
      console.error('Error fetching dashboard list:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (selectedMonth) {
      getAdminTaskHours();
    }
  }, [selectedMonth]);

  return (
    <CommonLayout>
      <div className="mx-auto w-full">
        <div className="flex w-full px-3 sm:px-8">
          <div className="mt-3 w-full  flex justify-between items-center">
            <div
              className="sm:text-[28px] text-[20px] text-black !font-helvetica"
              style={{ fontWeight: 400 }}
            >
              Team Hours Overview
            </div>

            <div className="flex">
              <div
                className="flex flex-col relative"
                onClick={() =>
                  document.getElementById('month-input')?.showPicker?.()
                }
              >
                <div className="pointer-events-none absolute bg-[#F0F0F0] h-[20px] w-[20px] top-[10px] right-[12px] flex justify-center items-center">
                  <Image
                    src={images.iconDropdownCalendar}
                    alt="dropdown icon"
                    width={11}
                    height={9}
                    className="flex-shrink-0"
                  />
                </div>

                <input
                  id="month-input"
                  type="month"
                  value={selectedMonth || ''}
                  onChange={(e) => handleMonthSelect(e.target.value)}
                  className="w-full h-[36px] sm:h-[38px] px-3 bg-[#F0F0F0] text-[13px] sm:text-[14px] text-black font-normal border border-gray-200 hover:bg-gray-100 transition-colors duration-150 flex items-center justify-between cursor-pointer"
                />
              </div>

              <div className="w-64 ml-3">
                <Select
                  options={memberOptions}
                  value={selectedMember}
                  onChange={setSelectedMember}
                  // isLoading={isLoading}
                  placeholder="Combined Team Hours"
                  isClearable
                />
              </div>
            </div>
          </div>
        </div>

        <div className="w-full px-3 sm:px-8">
          <HoursChart
            days={days}
            dailyBilable={dailyBilable}
            totalBilable={totalBilable}
            totalLogged={totalLogged}
            totalVariance={totalVariance}
          />
        </div>
      </div>
    </CommonLayout>
  );
}
