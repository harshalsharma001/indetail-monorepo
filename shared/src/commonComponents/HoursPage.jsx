'use client';

import {
  CommonLayout,
  fetchMembersList,
  images,
  PROJECT_TYPES,
  STATUS_CODES,
  UserContext,
} from '@in-detail/shared';
import Image from 'next/image';
import { useCallback, useContext, useEffect, useRef, useState } from 'react';
import HoursChart from './HoursChart';
import Select, { components } from 'react-select';
import {
  fetchAdminTaskHours,
  fetchMemberTaskHours,
} from '../services/APIClient';
import { FiUsers } from 'react-icons/fi';
import { RiUser3Line } from 'react-icons/ri';
import { useSelector } from 'react-redux';
// import DatePicker from 'react-datepicker';
import { formatToValue, parseToDate } from '../commonFunction/CommonFunction';
import { DatePicker } from 'antd';
import dayjs from 'dayjs';
import 'antd/dist/reset.css';

export default function HoursPage() {
  const today = new Date();
  const currentMonth = `${today.getFullYear()}-${(today.getMonth() + 1)
    .toString()
    .padStart(2, '0')}`;
  const datePickerRef = useRef(null);

  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [teamMembers, setTeamMembers] = useState([]);
  const { setIsLoading } = useContext(UserContext);
  const [selectedMember, setSelectedMember] = useState('Combined Team Hours');
  const [days, setDays] = useState([]);
  const [dailyBilable, setDailyBilable] = useState(null);
  const [totalBilable, setTotalBilable] = useState(null);
  const [totalLogged, setTotalLogged] = useState(null);
  const [totalVariance, setTotalVariance] = useState(null);

  const userType = useSelector((state) => state.user.userDetail?.type);
  const isAdmin = userType === PROJECT_TYPES.ADMIN;

  // const handleMonthSelect = (value) => {
  //   if (!value) {
  //     setSelectedMonth(currentMonth);
  //   } else {
  //     setSelectedMonth(value);
  //   }
  // };

  const handleMonthSelect = (date) => {
    if (!date) {
      setSelectedMonth(currentMonth);
    } else {
      const formattedMonth = dayjs(date).format('YYYY-MM');
      setSelectedMonth(formattedMonth);
    }
  };

  // fetch members list
  const getMembersList = useCallback(async () => {
    if (!isAdmin) return;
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
    { value: '', label: 'Combined Team Hours' },
    ...teamMembers?.map((member) => ({
      value: member.memberId,
      label: `${member.firstName} ${member.surname}`,
    })),
  ];

  const getAdminTaskHours = async () => {
    try {
      setIsLoading(true);

      const params = {
        monthYear: selectedMonth,
        ...(selectedMember?.value !== 'combined' && selectedMember?.value
          ? { memberId: selectedMember.value }
          : {}),
      };

      let response;

      if (userType === PROJECT_TYPES.ADMIN) {
        response = await fetchAdminTaskHours(params);
      } else {
        response = await fetchMemberTaskHours(params);
      }

      if (response?.data?.code === STATUS_CODES.SUCCESS) {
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
  }, [selectedMonth, selectedMember]);

  // Custom option with icon
  const CustomOption = (props) => {
    const Icon = props.label === 'Combined Team Hours' ? FiUsers : RiUser3Line;

    return (
      <components.Option {...props}>
        <div className="flex items-center gap-2">
          <Icon />
          <span>{props.label}</span>
        </div>
      </components.Option>
    );
  };

  // Custom selected value with icon
  const CustomSingleValue = (props) => {
    const Icon =
      props.data.label === 'Combined Team Hours' ? FiUsers : RiUser3Line;

    return (
      <components.SingleValue {...props}>
        <div className="flex items-center gap-2">
          <Icon />
          <span>{props.data.label}</span>
        </div>
      </components.SingleValue>
    );
  };

  return (
    <CommonLayout>
      <div className="mx-auto w-full">
        <div className="flex w-full px-3 sm:px-8">
          <div className="mt-3 w-full  flex justify-between items-center">
            <div className="sm:text-[28px] text-[30px] text-black font-bold">
              Team Hours Overview
            </div>

            <div className="flex">
              {/* <div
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
              </div> */}

              <div className="relative flex flex-col">
                {/* <DatePicker
                ref={datePickerRef}
                selected={parseToDate(selectedMonth)}
                onChange={(date) => handleMonthSelect(formatToValue(date))}
                dateFormat="MMMM yyyy"
                showMonthYearPicker
                placeholderText="Select Month"
                onKeyDown={(e) => e.preventDefault()}
                todayButton="This Month"
                className="w-full h-[36px] sm:h-[38px] px-3 pr-8 bg-[#F0F0F0] text-[13px] sm:text-[14px] text-black font-normal border border-gray-200 hover:bg-gray-100 transition-colors duration-150"
              /> */}

                <DatePicker
                  ref={datePickerRef}
                  picker="month"
                  onChange={handleMonthSelect}
                  placeholder="Select Month"
                  format="MMMM YYYY"
                  value={selectedMonth ? dayjs(selectedMonth, 'YYYY-MM') : null}
                  suffixIcon={null}
                  className="w-[200px] sm:w-[220px] h-[36px] sm:h-[38px] px-3 pr-8 bg-[#F0F0F0] 
    text-[13px] sm:text-[14px] text-black font-normal border border-gray-200 
    hover:bg-gray-100 transition-colors duration-150"
                />
                <div
                  className="absolute top-[50%] right-3 -translate-y-1/2 flex items-center justify-center cursor-pointer z-10"
                  onClick={() => datePickerRef.current.setOpen(true)}
                >
                  <Image
                    src={images.iconDropdownCalendar}
                    alt="dropdown icon"
                    width={11}
                    height={9}
                    className="flex-shrink-0"
                  />
                </div>
              </div>

              {isAdmin && (
                <div className="w-64 ml-3">
                  <Select
                    options={memberOptions}
                    value={selectedMember}
                    onChange={setSelectedMember}
                    placeholder="Combined Team Hours"
                    isClearable={false}
                    components={{
                      Option: CustomOption,
                      SingleValue: CustomSingleValue,
                    }}
                  />
                </div>
              )}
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
            selectedMonth={selectedMonth}
            selectedMember={selectedMember}
          />
        </div>
      </div>
    </CommonLayout>
  );
}
