'use client';

import {
  AntDatePicker,
  CommonLayout,
  fetchMembersList,
  PROJECT_TYPES,
  STATUS_CODES,
  UserContext,
} from '@in-detail/shared';
import { useCallback, useContext, useEffect , useState } from 'react';
import HoursChart from './HoursChart';
import Select, { components } from 'react-select';
import {
  fetchAdminTaskHours,
  fetchMemberTaskHours,
} from '../services/APIClient';
import { FiUsers } from 'react-icons/fi';
import { RiUser3Line } from 'react-icons/ri';
import { useSelector } from 'react-redux';
import dayjs from 'dayjs';
import 'antd/dist/reset.css';

export default function HoursPage() {
  const today = new Date();
  const currentMonth = `${today.getFullYear()}-${(today.getMonth() + 1)
    .toString()
    .padStart(2, '0')}`;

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
              <AntDatePicker
                picker="month"
                value={selectedMonth}
                onChange={handleMonthSelect}
              />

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
