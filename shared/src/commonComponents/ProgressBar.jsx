'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React from 'react';
import { useSelector } from 'react-redux';
import { STATUS_COLORS } from '../utils/ColorConstant';

const ProgressBar = ({
  billableHoursPercentage = 0,
  totalTargetHours = 0,
  loggedHoursPercentage = 0,
  totalMemberBillableHours,
  showUser = false,
  userName = '',
  userImage = '',
  redirectTo = '',
  title = '',
}) => {
  const router = useRouter();
  const colors = useSelector((state) => state.user.colors);

  console.log('ProgressBar colors+++', colors);

  const handleClick = () => {
    if (redirectTo) {
      router.push(redirectTo);
    }
  };

  function convertToDecimal(value) {
    if (typeof value === 'string' && value?.includes(':')) {
      const [hours, minutes] = value?.split(':')?.map(Number);
      return hours + minutes / 60;
    }

    return parseFloat(value);
  }

  return (
    <div
      onClick={handleClick}
      className={`w-full p-3 sm:p-4 rounded-md border border-[#DEDEDE] ${
        redirectTo ? 'cursor-pointer hover:shadow-md' : ''
      } transition-all duration-200`}
      style={{
        background:
          'linear-gradient(180deg, rgba(243, 243, 243, 1) 0%, rgba(226, 226, 226, 1) 100%)',
      }}
    >
      <div className="flex flex-col sm:flex-row sm:justify-between text-[12px] sm:text-[13px] text-black font-Figtree font-medium mb-3 gap-2 sm:gap-0">
        {showUser ? (
          <div className="flex items-center gap-2">
            <Image
              src={userImage}
              width={30}
              height={30}
              alt={userName}
              className="w-8 h-8 rounded-full object-cover mr-2"
            />
            <span className="truncate">{userName}</span>
          </div>
        ) : (
          <span className="text-[13px] font-normal text-[#000000]">
            {title}
          </span>
        )}
        <span className="text-left sm:text-right text-[11px] sm:text-[13px]">
          {totalMemberBillableHours} of {convertToDecimal(totalTargetHours)}{' '}
          billable hours completed
        </span>
      </div>

      <div className="w-full bg-white h-3 sm:h-[13px] rounded-md overflow-hidden">
        {/* <div
          className="h-full bg-[#2489B3] rounded-md transition-all duration-500 ease-out"
          style={{
            width: `${convertToDecimal(billableHoursPercentage)?.toFixed(0)}%`,
          }}
        /> */}

        <div
          className="h-full rounded-md transition-all duration-500 ease-out"
          style={{
            width: `${convertToDecimal(billableHoursPercentage)?.toFixed(0)}%`,
            backgroundColor: colors?.progressBar || STATUS_COLORS.PROGRESS_BAR,
          }}
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:justify-between mt-3 text-[12px] sm:text-[13px] font-Figtree font-medium gap-1 sm:gap-0">
        <span className="text-blueShade">
          {convertToDecimal(totalTargetHours)} Hours -{' '}
          {convertToDecimal(billableHoursPercentage)?.toFixed(0)}% Complete
        </span>
        <span className="text-blueShade text-left sm:text-right">
          {convertToDecimal(loggedHoursPercentage)?.toFixed(0)}% Logged vs
          Billable
        </span>
      </div>
    </div>
  );
};

export default ProgressBar;
