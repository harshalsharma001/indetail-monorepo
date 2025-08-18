'use client';
import { CommonLayout, MatrixCard, MonthDropdown, ProgressBar } from '@in-detail/shared';

import { useState } from 'react';
import { IoEllipsisHorizontal, IoAttach } from 'react-icons/io5';
import FileAttachment from './FileAttachment';
import NoteEntry from './NoEntry';

const ProjectNotesPage = () => {
  const [selectedMonth, setSelectedMonth] = useState('December 2025');
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(11);
  const [attachedFiles, setAttachedFiles] = useState([
    { name: 'Growth Calendar@1x.png', size: '2.1 MB' },
    { name: 'Growth Calendar@1x.png', size: '2.1 MB', showClose: true },
    { name: 'Growth Calendar@1x.png', size: '2.1 MB', showClose: true },
  ]);

  const statsData = [
    { title: 'TEAM MEMBERS', value: '3', bgColor: '#F39200' },
    { title: 'LOGGED HOURS', value: '34', bgColor: '#269CCD' },
    { title: 'BILLABLE HOURS', value: '40', bgColor: '#2381A9' },
    { title: 'UNDER / OVER', value: '-10', bgColor: '#0B5878' },
  ];

  const handleMonthSelect = (month, index) => {
    setSelectedMonth(month);
    setSelectedMonthIndex(index);
    console.log(`Selected month: ${month}, Index: ${index}`);
  };

  const noteEntries = [
    {
      content:
        'Install Wordpress theme and plugins and setup server and prepare for content and test. Ensure all functionsInstall Wordpress theme and plugins and setup server and prepare for content and test. Ensure all functionInstall Wordpress theme and plugins and setup server and prepare for content and test. Ensure all functions in place',
      author: 'John Smith',
      date: 'Friday 26 May at 15:33',
      backgroundColor: '#E7E7E7',
      attachments: [
        { name: 'Growth Calendar@1x.png', size: '2.1 MB', showDownload: true },
      ],
    },
    {
      content:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. \n\nIt was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
      author: 'John Smith',
      date: 'Friday 26 May at 15:33',
      backgroundColor: '#E7E7E7',
      attachments: [
        { name: 'Growth Calendar@1x.png', size: '2.1 MB', showDownload: true },
        { name: 'Growth Calendar@1x.png', size: '2.1 MB', showDownload: true },
      ],
    },
    {
      content:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
      author: 'John Smith',
      date: 'Friday 26 May at 15:33',
      backgroundColor: '#FFF',
      attachments: [],
    },
  ];

  // File attachment handlers
  const handleFileSelect = (event) => {
    const files = Array.from(event.target.files);
    const newFiles = files.map((file) => ({
      name: file.name,
      size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      showClose: true,
    }));
    setAttachedFiles((prev) => [...prev, ...newFiles]);
    // Reset input value to allow selecting same file again
    event.target.value = '';
  };

  const handleAttachClick = () => {
    document.getElementById('file-input').click();
  };

  const handleRemoveFile = (index) => {
    setAttachedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <>
      <CommonLayout>
        <div className="w-full max-w-[1400px] mx-auto">
          {/* Header Section - Fully Responsive */}
          <div className="w-full px-3 sm:px-4 md:px-6 lg:px-8">
            <div className="bg-white mt-3 sm:mt-4 md:mt-6 lg:mt-8 w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4">
              <h1 className="text-lg sm:text-xl md:text-2xl lg:text-[28px] text-black font-helvetica font-normal leading-tight">
                Car Wash Club
              </h1>
              <div className="w-full sm:w-auto flex justify-end">
                <MonthDropdown
                  selectedMonth={selectedMonth}
                  onMonthSelect={handleMonthSelect}
                  className="w-full sm:w-[160px] max-w-[200px]"
                />
              </div>
            </div>
          </div>

          <MatrixCard
            metrics={matrixMetrics}
            className="px-3 sm:px-6 md:px-8 mt-4"
          />

          <div className="mb-4 pt-[20px] px-3 sm:px-6 md:px-8">
            <ProgressBar
              totalTargetHours={0}
              billableHoursPercentage={0}
              loggedHoursPercentage={0}
              // title={`${dashboarHeaderdData?.projectsCount || 0} Projects - ${
              //   dashboarHeaderdData?.tasksCount || 0
              // } Tasks`}
              title={'Car wash'}
            />
          </div>

          {/* Navigation Tabs - Responsive */}
          <div className="px-3 sm:px-4 md:px-6 lg:px-8 mt-4 sm:mt-5 md:mt-6">
            <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-4 sm:mb-6">
              <div className="flex items-center gap-2 sm:gap-4">
                <span className="text-[12px] font-Figtree text-black cursor-pointer hover:text-blue-600">
                  TIMESHEET
                </span>
                <span className="text-[12px] font-Figtree text-black">|</span>
                <span className="text-[12px] font-Figtree text-black cursor-pointer hover:text-blue-600">
                  BRIEF
                </span>
                <span className="text-[12px] font-Figtree text-black">|</span>
                <span className="text-[12px] font-Figtree text-black font-bold">
                  NOTES
                </span>
              </div>
            </div>

            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-[24px] text-black mb-3 sm:mb-4 font-helvetica font-normal">
              Notes
            </h2>
          </div>

          {/* Notes Section - Responsive */}
          <div className="px-3 sm:px-4 md:px-6 lg:px-8 pb-6 sm:pb-8">
            <div className="bg-[#F7F7F7] rounded-md p-3 sm:p-4 md:p-6">
              {/* Project Header - Responsive */}
              <div className="bg-[#2489B3] rounded px-3 sm:px-4 py-3 sm:py-2 mb-4 sm:mb-6 flex items-center justify-between min-h-[48px]">
                <div className="flex-1 min-w-0 pr-3">
                  <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-white text-[12px] sm:text-[14px] font-Figtree">
                    <span className="font-semibold">BIG WEBSITE UPDATE</span>
                    <span className="hidden sm:inline">|</span>
                    <span className="block sm:inline">
                      PR00023 | CE452637 | IN452637 | PO452637
                    </span>
                  </div>
                </div>
                <button className="flex-shrink-0 p-1 hover:bg-white/10 rounded transition-colors">
                  <IoEllipsisHorizontal className="text-white text-[20px] sm:text-[24px]" />
                </button>
              </div>

              {/* Notes List - Responsive */}
              <div className="space-y-4 sm:space-y-6 mb-4 sm:mb-6">
                {noteEntries.map((note, index) => (
                  <NoteEntry
                    key={index}
                    content={note.content}
                    author={note.author}
                    date={note.date}
                    backgroundColor={note.backgroundColor}
                    attachments={note.attachments}
                  />
                ))}
              </div>

              {/* Attached Files - Responsive */}
              <div className="space-y-2 mb-4 sm:mb-6">
                {attachedFiles.map((file, index) => (
                  <FileAttachment
                    key={index}
                    name={file.name}
                    size={file.size}
                    showClose={file.showClose}
                    onRemove={() => handleRemoveFile(index)}
                  />
                ))}
              </div>

              {/* Action Buttons - Responsive */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
                {/* Hidden file input */}
                <input
                  id="file-input"
                  type="file"
                  multiple
                  accept="*/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <button
                  onClick={handleAttachClick}
                  className="bg-[#E0F2F9] rounded px-4 py-3 sm:py-2 flex items-center justify-center gap-2 h-[44px] sm:h-[39px] sm:w-[150px] hover:bg-[#D0E8F5] transition-colors"
                >
                  <IoAttach className="text-black text-[16px]" />
                  <span className="text-black text-[14px] font-Figtree font-semibold">
                    Attach Files
                  </span>
                </button>

                <button className="bg-[#217093] rounded px-4 py-3 sm:py-2 h-[44px] sm:h-[39px] sm:w-[132px] hover:bg-[#1a5a73] transition-colors">
                  <span className="text-white text-[14px] font-Figtree font-semibold">
                    Add Note
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </CommonLayout>
    </>
  );
};

export default ProjectNotesPage;
