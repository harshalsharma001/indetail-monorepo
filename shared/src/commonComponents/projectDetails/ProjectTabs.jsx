'use client';

import { images } from '../../utils/Images';
import Image from 'next/image';
import ContextualPopup from '../contextualPopup';
import { useState } from 'react';
import { MdAccessTime } from 'react-icons/md';
import { MdOutlineEditOff } from 'react-icons/md';

const ProjectTabs = ({ activeTab, setActiveTab, onStatusChange }) => {
  const tabs = ['TIMESHEET', 'BRIEF', 'NOTES'];
  const [copied, setCopied] = useState(false);

  const statuses = [
    { label: 'Pending', value: 'pending', color: '#e0f2f9' },
    { label: 'In Progress', value: 'in-progress', color: '#EAEAEA' },
    { label: 'Completed', value: 'completed', color: '#E6EFB5' },
    { label: 'Invoiced', value: 'invoiced', color: '#CFDEE5' },
  ];

  console.log("onStatusChange",onStatusChange)

  return (
    <div>
      <div className="flex items-center justify-between gap-6 mt-6 mb-6  px-3 sm:px-8 sm:mt-0 flex-wrap">
        <div className="flex flex-wrap">
          {tabs.map((tab, index) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-2 py-2 text-[12px] font-Figtree transition-colors  ${
                activeTab === tab
                  ? 'font-bold border-dashboard-blue-primary text-[var(--color-black)]'
                  : 'font-normal border-transparent text-[var(--color-black)] hover:text-dashboard-blue-primary'
              }`}
              style={{ fontSize: '12px' }}
            >
              {tab}
              {index < tabs.length - 1 && (
                <span className="ml-4 text-[var(--color-black)]">|</span>
              )}
            </button>
          ))}
        </div>

        {/* <div className="flex-1 flex justify-center items-center flex-wrap gap-x-4 gap-y-2">
          <span className="text-black text-xs font-normal">All Tasks</span>
          {[
            { label: 'Pending', color: '#e0f2f9' },
            { label: 'In Progress', color: '#EAEAEA' },
            { label: 'Completed', color: '#E6EFB5' },
            { label: 'Invoiced', color: '#CFDEE5' },
          ].map(({ label, color }) => (
            <div key={label} className="flex items-center gap-2">
              <div
                className="w-4 h-4 rounded-full border border-[#c4c4c4]"
                style={{ backgroundColor: color }}
              />
              <span className="text-black text-xs">{label}</span>
            </div>
          ))}
        </div> */}

        {/* Task Status Filter */}
        <div className="flex-1 flex justify-center items-center flex-wrap gap-x-4 gap-y-2">
          <button
            onClick={() => onStatusChange(null)} // reset filter
            className="text-black text-xs font-normal"
          >
            All Tasks
          </button>
          {statuses.map(({ label, value, color }) => (
            <button
              key={value}
              onClick={() => onStatusChange(value)}
              className="flex items-center gap-2"
            >
              <div
                className="w-4 h-4 rounded-full border border-[#c4c4c4]"
                style={{ backgroundColor: color }}
              />
              <span className="text-black text-xs">{label}</span>
            </button>
          ))}
        </div>

        {/* <button className="flex items-center justify-center gap-2 font-normal text-[12px] font-Figtree text-[#000000]">
          <Image
            src={images.iconClientLink}
            alt="icon client link"
            className="w-[18px] h-[8px] ml-1.5"
          />
          <span>Client Link</span>
        </button> */}

        <ContextualPopup
          triggerIcon={
            <button className="flex items-center justify-center gap-2 font-normal text-[12px] font-Figtree text-[#000000]">
              <Image
                src={images.iconClientLink}
                alt="icon client link"
                className="w-[18px] h-[8px] ml-1.5"
              />
              <span>Client Link</span>
            </button>
          }
          options={[
            {
              label: copied ? 'Copied!' : 'Copy Link',
              icon: <MdAccessTime className="w-[14px] h-[14px]" />,
              // onClick: () => handleCopy(item),
            },
            {
              label: 'Regenerate Link',
              icon: <MdOutlineEditOff className="w-[14px] h-[14px]" />,
              // onClick: () => fetchClientLinkCode(item.clientId),
            },
          ]}
        />
      </div>
    </div>
  );
};

export default ProjectTabs;
