'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import CommonLayout from '../layout/CommonLayout';
import MonthDropdown from '../commonComponents/MonthDropdown';
import MatrixCard from '../commonComponents/MatrixCard';
import ProgressBar from '../commonComponents/ProgressBar';

export default function Dashboard() {
  const router = useRouter();
  // useEffect(() => {
  //   const authToken = Cookies.get("authToken");
  //   console.log("authToken", authToken);

  //   if (!authToken) {
  //     router.push("/authStack/login");
  //   }
  // }, []);
  const [selectedMonth, setSelectedMonth] = useState('December 2025');
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(11);

  const handleMonthSelect = (month, index) => {
    setSelectedMonth(month);
    setSelectedMonthIndex(index);
  };

  return (
    <CommonLayout>
      <div className="mx-auto w-full">
        <div className="flex w-full px-3 sm:px-8 ">
          <div className="mt-5  sm:mt-6  w-full  flex justify-between items-center">
            <div
              className="sm:text-[28px] text-[20px] text-black !font-helvetica"
              style={{ fontWeight: 400 }}
            >
              {selectedMonth} Timesheet
            </div>

            <MonthDropdown
              selectedMonth={selectedMonth}
              onMonthSelect={handleMonthSelect}
              className="mb-4"
            />
          </div>
        </div>

        <MatrixCard
          metrics={[
            { title: 'TEAM MEMBERS', value: 3, themeColor: 'orange' },
            { title: 'LOGGED HOURS', value: '34:15', themeColor: 'blue' },
            { title: 'BILLABLE HOURS', value: '40:00', themeColor: 'blue' },
            { title: 'UNDER', value: '5:45', themeColor: 'darkBlue' },
          ]}
        />

        {/* Progress Bar */}
        <div className="mb-4 pt-[15px]">
          <ProgressBar
            totalHours={44}
            completedHours={32}
            loggedPercent={82.5}
            billablePercent={83}
          />
        </div>

        <div
          className="text-[25px] text-black !font-helvetica px-3 sm:px-8 mt-5"
          style={{ fontWeight: 400 }}
        >
          Team Members
        </div>
       
      
       
        <div className="w-10 h-10" />
      </div>
    </CommonLayout>
  );
}
