'use client'
import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { images } from "../utils/Images";

const months = [
  "January 2025",
  "February 2025",
  "March 2025",
  "April 2025",
  "May 2025",
  "June 2025",
  "July 2025",
  "August 2025",
  "September 2025",
  "October 2025",
  "November 2025",
  "December 2025",
];

const MonthDropdown = ({ selectedMonth, onMonthSelect, className = "" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleSelect = (month, index) => {
    onMonthSelect(month, index);
    setIsOpen(false);
  };

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className={`relative ${className}`}>
      {/* Dropdown button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full h-[36px] sm:h-[38px] px-3 bg-[#F0F0F0] text-[13px] sm:text-[14px] text-black font-normal  border border-gray-200 hover:bg-gray-100 transition-colors duration-150 flex items-center justify-between cursor-pointer"
      >
        <span className="truncate pr-2">{selectedMonth}</span>
        <Image
          src={images.iconDropdownCalendar}
          alt="dropdown icon"
          width={11}
          height={9}
          className="flex-shrink-0"
        />
      </button>

      {/* Dropdown list */}
      {isOpen && (
        <ul className="absolute z-50 mt-1 w-full max-h-60 overflow-auto bg-white border border-gray-200 rounded-lg shadow-lg">
          {months.map((month, index) => (
            <li key={month}>
              <button
                onClick={() => handleSelect(month, index)}
                className={`w-full text-left px-1 py-3 text-sm hover:bg-blue-50 focus:bg-blue-100 transition-colors cursor-pointer ${
                  selectedMonth === month
                    ? "bg-blue-100 text-blue-600 font-medium"
                    : "text-gray-800"
                }`}
              >
                {month}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MonthDropdown;
