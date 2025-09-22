'use client';

import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useContext, useEffect, useState } from 'react';
import { images } from '@in-detail/shared';
import { STATUS_CODES } from '../../../../shared/src/utils/statusCode';
import { fetchClientProjects } from '../../../../shared/src/services/APIClient';
import { UserContext } from '../../../../shared/src/Context/UserContext';
import { useDispatch } from 'react-redux';
import { fetchSettings } from '../../../../shared/src/redux/slices/userSlice';

export default function ClientBoard({ id }) {
  const clientId = id;
  const dispatch = useDispatch();
  const { setIsLoading } = useContext(UserContext);
  const router = useRouter();
  const path = usePathname();

  const handleClick = (projectId) => {
    router.push(`/projects/${projectId}`);
  };

  const [projectData, setProjectData] = useState({
    clientName: '',
    active: [],
    inactive: [],
  });

  const getClientProjects = useCallback(async (clientLinkCode) => {
    try {
      setIsLoading(true);
      const response = await fetchClientProjects(clientLinkCode);
      if (response?.code === STATUS_CODES.SUCCESS && response.data) {
        setProjectData({
          clientName: response.data.clientName || '',
          active: response.data.activeProjects || [],
          inactive: response.data.inActiveProjects || [],
        });
      } else {
        response.code && toast.error(STATUS_MSG[response.code]);
      }
    } catch (error) {
      console.error('Error fetching client:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // useEffect(() => {
  //   dispatch(fetchSettings());
  // }, [dispatch]);

  useEffect(() => {
    if (clientId) {
      getClientProjects(clientId);
    }
  }, [clientId, getClientProjects]);

  return (
    <div className="min-h-screen bg-white p-4 sm:p-6">
      <div className="flex flex-col md:flex-row gap-8 md:items-start">
        {/* Left: Logo */}
        <div className="flex justify-center md:justify-start">
          <Image
            src={images.clientLogo}
            alt="Logo"
            width={171}
            height={222}
            className="object-contain"
          />
        </div>

        {/* Right: Content */}
        <div className="flex-1">
          <div className="mt-6 md:mt-12 text-[24px] sm:text-[31px] font-Figtree font-normal text-[#000000] mb-4 sm:mb-6 text-center md:text-left">
            {projectData.clientName}
          </div>

          <div className="space-y-6">
            {/* Active Projects */}
            <div>
              <div className="text-[18px] sm:text-[19px] font-Figtree font-semibold text-[#F39200] mb-3">
                ACTIVE
              </div>
              <div className="space-y-3">
                {projectData?.active?.length > 0 ? (
                  projectData?.active?.map((project, i) => (
                    <div
                      key={project._id}
                      onClick={() => handleClick(project._id)}
                      className="bg-[#218DB2] text-white px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <div className="font-bold text-[16px] uppercase">
                          {project.projectTitle ? project.projectTitle : 'NA'}
                        </div>
                        <div className="flex gap-2 flex-wrap">
                          {project.projectNumber && (
                            <span className="text-[11px] font-semibold bg-[#269CCD] rounded-[3px] px-[13px] py-[2px]">
                              PR{project.projectNumber}
                            </span>
                          )}
                          {project.estimate && (
                            <span className="text-[11px] font-semibold bg-[#F39200] rounded-[3px] px-[13px] py-[2px]">
                              CE{project.estimate}
                            </span>
                          )}
                          {project.invoice && (
                            <span className="text-[11px] font-semibold bg-[#8DA411] rounded-[3px] px-[13px] py-[2px]">
                              IN{project.invoice}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* <div className="flex justify-end">
                        <Image
                          src={images.iconMenuWhite}
                          alt="menu_Icon"
                          width={24}
                          height={24}
                        />
                      </div> */}
                    </div>
                  ))
                ) : (
                  <p>No active projects</p>
                )}
              </div>
            </div>

            {/* Inactive Projects */}
            <div>
              <div className="text-[18px] sm:text-[19px] font-Figtree font-semibold text-[#F39200] mb-3">
                INACTIVE
              </div>
              <div className="space-y-3">
                {projectData?.inactive?.length > 0 ? (
                  projectData?.inactive?.map((project, i) => (
                    <div
                      key={project._id}
                      onClick={() => handleClick(project._id)}
                      className="bg-[#218DB2] text-white px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <div className="font-bold text-[16px] uppercase">
                          {project.projectTitle ? project.projectTitle : 'NA'}
                        </div>
                        <div className="flex gap-2 flex-wrap">
                          {project.projectNumber && (
                            <span className="text-[11px] font-semibold bg-[#269CCD] rounded-[3px] px-[13px] py-[2px]">
                              PR{project.projectNumber}
                            </span>
                          )}
                          {project.estimate && (
                            <span className="text-[11px] font-semibold bg-[#F39200] rounded-[3px] px-[13px] py-[2px]">
                              CE{project.estimate}
                            </span>
                          )}
                          {project.invoice && (
                            <span className="text-[11px] font-semibold bg-[#8DA411] rounded-[3px] px-[13px] py-[2px]">
                              IN{project.invoice}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* <div className="flex justify-end">
                        <Image
                          src={images.iconMenuWhite}
                          alt="menu_Icon"
                          width={24}
                          height={24}
                        />
                      </div> */}
                    </div>
                  ))
                ) : (
                  <p>No inactive projects</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
