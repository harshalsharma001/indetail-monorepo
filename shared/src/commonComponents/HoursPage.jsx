'use client';

import { CommonLayout, images } from '@in-detail/shared';
import Image from 'next/image';
import { useState } from 'react';
import HoursChart from './HoursChart';

export default function HoursPage() {
  const today = new Date();
  const currentMonth = `${today.getFullYear()}-${(today.getMonth() + 1)
    .toString()
    .padStart(2, '0')}`;

  const [selectedMonth, setSelectedMonth] = useState(currentMonth);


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
          </div>
        </div>

        <div className="w-full px-3 sm:px-8">
          <HoursChart data={data} />
        </div>
      </div>
    </CommonLayout>
  );
}
