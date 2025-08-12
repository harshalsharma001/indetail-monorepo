'use client';
import Image from 'next/image';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  CommonLayout,
  ContextualPopup,
  DeleteConfirmationModal,
  images,
  Pagination,
  Toster,
  deleteMember,
  fetchMembersList,
  UserContext,
  STATUS_MSG,
  STATUS_CODES,
} from '@in-detail/shared';

export default function TeamMemberComp() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('ACTIVE');
  const { setIsLoading } = useContext(UserContext);
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    id: null,
  });

  const [teamMembers, setTeamMembers] = useState([]);
  const [limit] = useState(50);
  const [offset, setOffset] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);

  const handleDelete = (memberName) => {
    setDeleteModal({
      isOpen: true,
      id: memberName.memberId,
    });
  };

  const handleCloseModal = () => {
    setDeleteModal({
      isOpen: false,
    });
  };

  const getMembersList = useCallback(async () => {
    try {
      setIsLoading(true);

      let status = 'all';
      if (activeTab === 'ACTIVE') status = '1';
      else if (activeTab === 'INACTIVE') status = '0';

      let params = {
        status: status,
        page: offset + 1,
      };
      const response = await fetchMembersList(params);

      if (response?.code === STATUS_CODES.SUCCESS) {
        setTeamMembers(response?.data?.memberList || []);
        setTotalRecords(response?.data?.totalCounts || 0);
      } else {
        setTeamMembers([]);
        response.code && toast.error(STATUS_MSG[response.code]);
      }
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
    }
  }, [activeTab, offset]);

  useEffect(() => {
    getMembersList();
  }, [getMembersList, offset]);

  useEffect(() => {
    setOffset(0);
  }, [activeTab]);

  const handleDeleteMember = async () => {
    try {
      setIsLoading(true);
      const response = await deleteMember(deleteModal.id);

      if (response?.code === STATUS_CODES.SUCCESS) {
        getMembersList();
        Toster('Team member deleted successfully.', 'success');
        handleCloseModal();
      } else {
        response.code && toast.error(STATUS_MSG[response.code]);
      }
    } catch (error) {
    } finally {
      setIsLoading(false);
        handleCloseModal();
    }
  };

  const handleConfirmDelete = () => {
    handleDeleteMember();
  };

  const handlePageChange = ({ selected }) => {
    setOffset(selected);
  };

  return (
    <CommonLayout>
      <div className="w-full max-w-[1400px] mx-auto">
        {/* Main Content - Responsive */}
        <div className="w-full px-3 sm:px-8">
          <div className="bg-white flex flex-col  w-full">
            {/* Header - Responsive */}
            <div className="flex mt-4 sm:mt-4 flex-col sm:flex-row justify-between items-start sm:items-center w-full mb-[18px] sm:mb-[18px] gap-3 sm:gap-0">
              <h1 className="text-lg sm:text-xl md:text-2xl lg:text-[28px] text-black font-helvetica font-normal leading-tight">
                Team Members
              </h1>
              <button
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-3 sm:py-2 bg-ghostWhite text-black rounded-md text-[13px] sm:text-[13px] font-helvetica hover:bg-gray-200 transition-colors"
                onClick={() =>
                  router.push('/team-members/team-member-profile?source=add')
                }
              >
                <span>Add Member</span>
                <div className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px] relative flex-shrink-0">
                  <Image
                    src={images.iconAdd}
                    alt="icon add"
                    fill
                    className="object-contain"
                  />
                </div>
              </button>
            </div>

            {/* Tabs - Responsive */}
            <div className="flex items-center gap-2 text-[12px] font-figtree font-medium mb-4 sm:mb-6">
              <button
                onClick={() => setActiveTab('ACTIVE')}
                className={`px-3  py-1 rounded transition duration-200 ${
                  activeTab === 'ACTIVE'
                    ? 'bg-blueShade text-white'
                    : 'text-black hover:bg-gray-100'
                }`}
              >
                ACTIVE
              </button>

              <span className="text-black">|</span>

              <button
                onClick={() => setActiveTab('INACTIVE')}
                className={`px-3 sm:px-4 py-1 rounded transition duration-200 ${
                  activeTab === 'INACTIVE'
                    ? 'bg-blueShade text-white'
                    : 'text-black hover:bg-gray-100'
                }`}
              >
                INACTIVE
              </button>
            </div>

            {/* Team Member List - Responsive */}
            <div className="flex flex-col gap-2 sm:gap-3">
              {teamMembers?.map((member, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center bg-nuteralGrey px-3 sm:px-4 py-3 rounded-md text-sm text-black font-figtree hover:bg-gray-100 transition-colors"
                >
                  <span className="truncate pr-3 font-semibold">
                    {member.firstName} {member.surname}
                  </span>
                  <div className="flex-shrink-0">
                    <ContextualPopup
                      triggerIcon={
                        <Image
                          src={images.iconMenuBlack}
                          alt="menu icon black"
                          width={24}
                          height={24}
                          className="ml-5"
                        />
                      }
                      options={[
                        {
                          label: 'Edit',
                          icon: (
                            <Image
                              src={images.iconAddTask}
                              alt="edit icon"
                              width={14}
                              height={14}
                            />
                          ),
                          onClick: () =>
                            router.push(
                              `/team-members/team-member-profile?source=edit&id=${member.memberId}`
                            ),

                          // onClick: () => handleEdit(member, index),
                        },
                        {
                          label: 'Delete',
                          icon: (
                            <Image
                              src={images.iconDelete}
                              alt="delete icon"
                              width={14}
                              height={14}
                            />
                          ),
                          onClick: () => handleDelete(member),
                        },
                      ]}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State - Show when no members */}
            {teamMembers.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 sm:py-16 text-center">
                <div className="text-gray-400 text-lg sm:text-xl mb-2">
                  No team members found
                </div>
                <div className="text-gray-500 text-sm">
                  Add your first team member to get started
                </div>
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
      <DeleteConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={handleCloseModal}
        onConfirm={handleConfirmDelete}
        headingName={'Team member'}
      />
    </CommonLayout>
  );
}
