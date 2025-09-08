'use client';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  useDebounce,
  fetchProjectList,
  UserContext,
  STATUS_CODES,
  Pagination,
} from '@in-detail/shared';
import { fetchMemberProjectList } from '../services/APIClient';

export default function ProjectList({
  title,
  projectType,
  addProjectRoute,
  LayoutComponent,
  images,
  cardBgClass = 'bg-nuteralGrey',
  infoBarClass = 'bg-blue text-white',
  isMember,
}) {
  const router = useRouter();
  const { setIsLoading } = useContext(UserContext);
  const [projectList, setProjectList] = useState([]);
  const [activeTab, setActiveTab] = useState('ACTIVE');
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedInput = useDebounce(searchQuery, 500);
  const [limit] = useState(50);
  const [offset, setOffset] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);

  const getProjectList = useCallback(async () => {
    try {
      setIsLoading(true);
      let status = 'all';
      if (activeTab === 'ACTIVE') status = '1';
      else if (activeTab === 'INACTIVE') status = '0';

      let params = {
        status,
        search: debouncedInput,
        projectType,
        page: offset + 1,
      };
      // const response = await fetchProjectList(params);

      const response = isMember
        ? await fetchMemberProjectList(params)
        : await fetchProjectList(params);

      if (response?.code === STATUS_CODES.SUCCESS) {
        setProjectList(response.data?.projectList);
        setTotalRecords(response?.data?.totalCounts || 0);
      } else {
        setProjectList([]);
      }
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  }, [activeTab, debouncedInput, offset, projectType, setIsLoading]);

  useEffect(() => {
    getProjectList();
  }, [getProjectList, offset]);

  useEffect(() => {
    setOffset(0);
  }, [debouncedInput, activeTab]);

  const handleProjectClick = (id) => {
    // router.push(`${addProjectRoute}?id=${id}`);
    router.push(`${addProjectRoute}?id=${id}&type=${projectType}`);
  };
  const handleProjectClickForDetails = (id) => {
    router.push(`/project-details/${id}`);
  };
  const handlePageChange = ({ selected }) => {
    setOffset(selected);
  };

  return (
    <LayoutComponent>
      <div className="mx-auto w-full">
        <div className="flex w-full px-3 sm:px-8 ">
          <div className="bg-white flex flex-col mt-3 sm:mt-3 w-full">
            <div className="flex justify-between items-center w-full ">
              <div
                className="sm:text-[28px] text-[18px] text-black !font-helvetica"
                style={{ fontWeight: 400 }}
              >
                {title}
              </div>
              <div className="flex items-center gap-2">
                <div className="relative bg-versionGray rounded-md">
                  <div className="w-[12px] h-[12px] sm:w-[14px] sm:h-[14px] absolute left-3 top-1/2 transform -translate-y-1/2 text-black text-[13px] font-figtree ">
                    <Image
                      src={images.iconSearch}
                      alt="icon search"
                      fill
                      className="object-contain ml-1.5"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-versionGray rounded-md pl-10 pr-4 py-2 focus:outline-none focus:ring-0 placeholder-black text-black text-[13px] font-figtree w-36"
                  />
                </div>

                {!isMember && (
                  <button
                    onClick={() =>
                      router.push(`${addProjectRoute}?type=${projectType}`)
                    }
                    className="flex items-center gap-2 px-2 sm:px-4 py-2 bg-ghostWhite text-black rounded-md text-[13px] font-helvetica "
                  >
                    <span>Add Project</span>
                    <div className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px] relative">
                      <Image
                        src={images.iconAdd}
                        alt="icon add"
                        fill
                        className="object-contain ml-0.5 sm:ml-1.5"
                      />
                    </div>
                  </button>
                )}
              </div>
            </div>
            {/* Tabs Section */}
            <div className="flex items-center gap-2 text-[12px] font-figtree font-medium mt-4 ">
              <button
                onClick={() => setActiveTab('ACTIVE')}
                className={`px-3 py-1 rounded transition duration-200 ${
                  activeTab === 'ACTIVE'
                    ? 'bg-blueShade text-white'
                    : 'text-black'
                }`}
              >
                ACTIVE
              </button>
              <span className="text-black">|</span>
              <button
                onClick={() => setActiveTab('INACTIVE')}
                className={`px-3 py-1 rounded transition duration-200 ${
                  activeTab === 'INACTIVE'
                    ? 'bg-blueShade text-white'
                    : 'text-black'
                }`}
              >
                INACTIVE
              </button>
            </div>
            <div className="h-6" />
            {/* Project Cards */}
            <div className="space-y-4 mt-[8px]">
              {projectList?.map((project) => (
                <div
                  key={project?.projectId}
                  className={`${cardBgClass} rounded-lg pr-4 pb-4 pt-4 pl-0 cursor-pointer`}
                  // onClick={() => {
                  //   if (!isMember) handleProjectClick(project?.projectId);
                  // }}

                  onClick={() => {
                    if (
                      !isMember &&
                      (!project?.baseProjectId ||
                        project?.baseProjectId === null)
                    ) {
                      // handleProjectClick(project?.projectId);
                      handleProjectClick(
                        project?.projectId,
                        project?.projectType
                      );
                    }
                  }}
                >
                  {/* <h3 className="text-[23px] font-helvetica font-normal text-black ml-4 mb-3 uppercase ">
                    {project?.clientName}
                  </h3> */}
                  <h3
                    className="text-[23px] font-helvetica font-normal text-black ml-4 mb-3 uppercase 
             break-words whitespace-normal max-w-full"
                  >
                    {project?.clientName}
                  </h3>

                  <div
                    className={`${infoBarClass} px-4 py-2 flex flex-wrap gap-4 items-center`}
                  >
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        handleProjectClickForDetails(project?.projectId);
                      }}
                      className="text-[14px] font-figtree font-bold uppercase"
                    >
                      {project?.projectTitle}
                    </span>

                    <div className="flex gap-3 font-semibold">
                      {project?.projectNumber && (
                        <span className="text-[12px] text-[white] bg-[#269CCD] rounded-[3px] py-[3px] px-1">
                          PR{project?.projectNumber}
                        </span>
                      )}

                      {project?.estimate && (
                        <span className="text-[12px] text-[white] bg-[#F39200] rounded-[3px] py-[3px] px-1">
                          CE{project?.estimate}
                        </span>
                      )}

                      {project?.invoice && (
                        <span className="text-[12px] text-[white] bg-[#8DA411] rounded-[3px] py-[3px] px-1">
                          IN{project?.invoice}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {projectList?.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 font-figtree">No projects found</p>
              </div>
            )}
          </div>
        </div>
        <div className="flex w-full px-3 sm:px-8 ">
          <Pagination
            totalRecords={totalRecords}
            limit={limit}
            offset={offset}
            onPageChange={handlePageChange}
          />
        </div>
      </div>
    </LayoutComponent>
  );
}
