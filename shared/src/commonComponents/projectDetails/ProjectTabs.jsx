'use client';

import { images } from '../../utils/Images';
import Image from 'next/image';
import ContextualPopup from '../contextualPopup';
import { useCallback, useContext, useState } from 'react';
import { MdAccessTime } from 'react-icons/md';
import { MdOutlineEditOff } from 'react-icons/md';
import { getClientLinkCode } from '../../services/APIClient';
import { STATUS_CODES } from '../../utils/statusCode';
import Toster from '../../utils/Toaster';
import { UserContext } from '../../Context/UserContext';

const ProjectTabs = ({
  activeTab,
  setActiveTab,
  onStatusChange,
  projectDetails,
  currentStatus,
}) => {
  const tabs = ['TIMESHEET', 'BRIEF', 'NOTES'];
  const { setIsLoading } = useContext(UserContext);
  const [copied, setCopied] = useState(false);

  const statuses = [
    { label: 'All Tasks', value: '', color: '#ffffff' },
    { label: 'Pending', value: 'pending', color: '#e0f2f9' },
    { label: 'In Progress', value: 'in-progress', color: '#EAEAEA' },
    { label: 'Completed', value: 'completed', color: '#E6EFB5' },
    { label: 'Invoiced', value: 'invoiced', color: '#CFDEE5' },
  ];

  // function for copy link
  const handleCopy = async (projectDetails) => {
    try {
      const link = `https://clients.in-detail.com/${projectDetails.clientLinkCode}`;
      await navigator.clipboard.writeText(link);
      setCopied(true);

      setTimeout(() => setCopied(false), 2000);
      Toster('Link copied to clipboard', 'success');
    } catch (err) {
      console.error('Failed to copy link:', err);
      Toster('Failed to copy link', 'error');
    }
  };

  // function for regenrated link
  const fetchClientLinkCode = useCallback(
    async (clientId) => {
      try {
        setIsLoading(true);
        const response = await getClientLinkCode(clientId);

        if (response?.code === STATUS_CODES.SUCCESS) {
          const linkCode = response?.data?.clientLinkCode;

          if (linkCode) {
            const baseUrl = process.env.NEXT_PUBLIC_CLIENT_SERVER_LINK;

            const url = `${baseUrl}${linkCode}`;

            await navigator.clipboard.writeText(url);
            setCopied(true);

            setTimeout(() => setCopied(false), 2000);

            Toster('Link regenerated & copied to clipboard', 'success');
          }
        } else {
          response.code && toast.error(STATUS_MSG[response.code]);
        }
      } catch (error) {
        console.error('Error fetching clients:', error);
        Toster('Failed to regenerate link', 'error');
      } finally {
        setIsLoading(false);
      }
    },
    [setIsLoading]
  );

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
                  ? 'font-bold border-dashboard-blue-primary text-black'
                  : 'font-normal border-transparent text-black hover:text-dashboard-blue-primary'
              }`}
              style={{ fontSize: '12px' }}
            >
              {tab}
              {index < tabs.length - 1 && (
                <span className="ml-4 text-black">|</span>
              )}
            </button>
          ))}
        </div>

        {/* Task Status Filter */}
        {activeTab === 'TIMESHEET' && (
          <div className="flex-1 flex justify-center items-center flex-wrap gap-x-4 gap-y-2">
            {/* <button
              onClick={() => onStatusChange(null)}
              className={`text-xs ${
                currentStatus === null
                  ? 'font-bold text-black'
                  : 'font-normal text-gray-700'
              }`}
            >
              All Tasks
            </button> */}

            {statuses.map(({ label, value, color }) => {
              const isActive = currentStatus === value;
              return (
                <button
                  key={value}
                  onClick={() => onStatusChange(value)}
                  className="flex items-center gap-2"
                >
                  <div
                    className={`w-4 h-4 rounded-full border border-[#c4c4c4] flex items-center justify-center`}
                    style={{ backgroundColor: color }}
                  >
                    {isActive && (
                      <div className="w-2 h-2 rounded-full bg-black" />
                    )}
                  </div>
                  <span
                    className={`text-xs ${
                      isActive ? 'font-semibold text-black' : 'text-gray-700'
                    }`}
                  >
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        )}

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
              onClick: () => handleCopy(projectDetails),
            },
            {
              label: 'Regenerate Link',
              icon: <MdOutlineEditOff className="w-[14px] h-[14px]" />,
              onClick: () => fetchClientLinkCode(projectDetails?.clientId),
            },
          ]}
        />
      </div>
    </div>
  );
};

export default ProjectTabs;
