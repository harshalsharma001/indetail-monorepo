'use client';
import React, { useRef } from 'react';
import { DatePicker } from 'antd';
import Image from 'next/image';
import dayjs from 'dayjs';
import { images } from '../utils/Images';

const AntDatePicker = ({
  picker = 'month',
  format = 'MMMM YYYY',
  value,
  placeholder = 'Select Month',
  onChange,
  className = '',
}) => {
  const datePickerRef = useRef(null);

  return (
    <div className={`relative flex flex-col ${className}`}>
      <DatePicker
        ref={datePickerRef}
        picker={picker}
        onChange={onChange}
        placeholder={placeholder}
        format={format}
        value={value ? dayjs(value, 'YYYY-MM') : null}
        suffixIcon={null}
        className="w-[200px] sm:w-[220px] h-[36px] sm:h-[38px] px-3 pr-8 bg-[#F0F0F0] 
        text-[13px] sm:text-[14px] text-black font-normal border border-gray-200 
        hover:bg-gray-100 transition-colors duration-150"
      />

      <div
        className="absolute top-[50%] right-3 -translate-y-1/2 flex items-center justify-center cursor-pointer z-10"
        onClick={() => datePickerRef.current?.focus()}
      >
        <Image
          src={images.iconDropdownCalendar}
          alt="calendar icon"
          width={11}
          height={9}
          className="flex-shrink-0"
        />
      </div>
    </div>
  );
};

export default AntDatePicker;
