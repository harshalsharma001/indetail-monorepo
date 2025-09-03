'use client';
import { CommonLayout } from '../../layout/CommonLayout';
import { ContextualPopup } from '../../commonComponents/contextualPopup';
import { deleteAdminClient, fetchClientList } from '../../services/APIClient';
import { DeleteConfirmationModal } from '../../commonComponents/DeleteConfirmationModal';
import { images } from '../../utils/Images';
import { Pagination } from '../../commonComponents/Pagination.jsx';
import { PROJECT_TYPES } from '../../utils/Constant';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import { STATUS_CODES } from '../../utils/statusCode';
import Toster from '../../utils/Toaster';
import { UserContext } from '../../Context/UserContext';
import {
  fetchMemberClientList,
  getClientLinkCode,
} from '../../services/APIClient';
import { useSelector } from 'react-redux';
import { MdAccessTime } from 'react-icons/md';
import { MdOutlineEditOff } from 'react-icons/md';

export default function AdminClient() {
  const { setIsLoading } = useContext(UserContext);
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    clientId: null,
  });

  const router = useRouter();
  const [activeTab, setActiveTab] = useState('ACTIVE');
  const [clientsList, setClientsList] = useState([]);
  const [limit] = useState(50);
  const [offset, setOffset] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);

  const userType = useSelector((state) => state.user.userDetail?.type);
  const isAdmin = userType === PROJECT_TYPES.ADMIN;

  const [copied, setCopied] = useState(false);

  // function for copy link
  const handleCopy = async (item) => {
    try {
      const link = `https://clients.in-detail.com/${item.clientLinkCode}`;
      await navigator.clipboard.writeText(link);
      setCopied(true);

      setTimeout(() => setCopied(false), 2000);
      Toster('Link copied to clipboard', 'success');
    } catch (err) {
      console.error('Failed to copy link:', err);
      Toster('Failed to copy link', 'error');
    }
  };

  const handleOpenDeleteModal = (memberName, clientId) => {
    setDeleteModal({
      isOpen: true,
      memberName,
      clientId,
    });
  };

  const handleCloseModal = () => {
    setDeleteModal({
      isOpen: false,
      memberName: '',
      clientId: null,
    });
  };

  const handleConfirmDelete = async () => {
    try {
      setIsLoading(true);
      const formData = new FormData();
      formData.append('clientId', deleteModal.clientId);
      const response = await deleteAdminClient(deleteModal.clientId, formData);
      if (response?.code === STATUS_CODES.SUCCESS) {
        Toster(`Client deleted successfully`, 'success');
        await getClientList();
      }
    } catch (error) {
    } finally {
      handleCloseModal();
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setOffset(0);
  }, [activeTab]);

  const handlePageChange = ({ selected }) => {
    setOffset(selected);
  };

  // function for regenrated link
  // const fetchClientLinkCode = useCallback(
  //   async (clientId) => {
  //     try {
  //       setIsLoading(true);
  //       const response = await getClientLinkCode(clientId);

  //       if (response?.code === STATUS_CODES.SUCCESS) {
  //         const linkCode = response?.data?.clientLinkCode;

  //         if (linkCode) {
  //           const baseUrl = process.env.NEXT_PUBLIC_CLIENT_SERVER_LINK;

  //           const url = `${baseUrl}${linkCode}`;

  //           await navigator.clipboard.writeText(url);
  //           setCopied(true);

  //           setTimeout(() => setCopied(false), 2000);

  //           Toster('Link regenerated & copied to clipboard', 'success');
  //         }
  //       } else {
  //         response.code && toast.error(STATUS_MSG[response.code]);
  //       }
  //     } catch (error) {
  //       console.error('Error fetching clients:', error);
  //       Toster('Failed to regenerate link', 'error');
  //     } finally {
  //       setIsLoading(false);
  //     }
  //   },
  //   [setIsLoading]
  // );

  const fetchClientLinkCode = useCallback(
    async (clientId) => {
      try {
        setIsLoading(true);
        const response = await getClientLinkCode(clientId);

        if (response?.code === STATUS_CODES.SUCCESS) {
          const linkCode = response?.data?.clientLinkCode;

          if (linkCode) {
            // ✅ Update clientsList with new clientLinkCode
            setClientsList((prev) =>
              prev.map((client) =>
                client.clientId === clientId
                  ? { ...client, clientLinkCode: linkCode }
                  : client
              )
            );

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

  const getClientList = useCallback(async () => {
    try {
      setIsLoading(true);
      let status = 'all';
      if (activeTab === 'ACTIVE') status = '1';
      else if (activeTab === 'INACTIVE') status = '0';

      const params = {
        status,
        page: offset + 1,
      };

      const response = isAdmin
        ? await fetchClientList(params)
        : await fetchMemberClientList(params);

      if (response?.code === STATUS_CODES.SUCCESS) {
        setClientsList(response.data.clientList);
        setTotalRecords(response.data.totalCounts || 0);
      } else {
        setClientsList([]);
      }
    } catch (error) {
      console.error('Error fetching clients:', error);
      setClientsList([]);
    } finally {
      setIsLoading(false);
    }
  }, [activeTab, offset, isAdmin]);

  useEffect(() => {
    getClientList();
  }, [getClientList, offset]);

  return (
    <CommonLayout>
      <DeleteConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={handleCloseModal}
        onConfirm={handleConfirmDelete}
        headingName={'Client'}
      />

      <div className="mx-auto w-full bg-white">
        <div className="flex w-full px-3 sm:px-8">
          <div className="flex flex-col w-full bg-white">
            {/* Header */}
            <div className="mt-3 sm:mt-3 w-full flex justify-between items-center">
              <div
                className="sm:text-[28px] text-[20px] text-black font-helvetica"
                style={{ fontWeight: 400 }}
              >
                Clients
              </div>

              {isAdmin && (
                <div
                  className="flex items-center cursor-pointer"
                  onClick={() => router.push('/clients/add-client')}
                >
                  <div className="w-[118px] h-[36px] bg-ghostWhite rounded flex justify-between p-3 items-center">
                    <span
                      className="sm:text-[14px] text-[12px] text-black"
                      style={{ fontWeight: 400 }}
                    >
                      Add Client
                    </span>
                    <Image
                      src={images.iconAdd}
                      alt="add client icon"
                      width={18}
                      height={18}
                      className="ml-1"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Tabs */}
            {isAdmin && (
              <div className=" flex items-center gap-2 text-[12px] font-figtree font-medium mt-4">
                <button
                  onClick={() => setActiveTab('ACTIVE')}
                  className={`px-3 py-1 rounded-[4px]  transition duration-200 ${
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
                  className={`px-3 py-1 rounded-[4px] transition duration-200 ${
                    activeTab === 'INACTIVE'
                      ? 'bg-blueShade text-white'
                      : 'text-black'
                  }`}
                >
                  INACTIVE
                </button>
              </div>
            )}

            {/* Client List */}
            <div className="h-4" />
            {clientsList.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 sm:py-16 text-center">
                <div className="text-gray-400 text-lg sm:text-xl mb-2">
                  No clients found
                </div>
                <div className="text-gray-500 text-sm">
                  Add clients first to get started
                </div>
              </div>
            ) : (
              clientsList?.map((item, index) => (
                <div
                  key={index}
                  className="mt-2 flex m-1 rounded-md px-3 py-2 items-center bg-nuteralGrey justify-between"
                >
                  <div className="font-Figtree font-bold text-[14px] rounded-md p-2 text-[#000000]">
                    {item.name} -{' '}
                    <span className="font-normal text-[14px] ">
                      {item.defaultHourlyRate}
                    </span>
                  </div>

                  {isAdmin && (
                    <div className="flex items-center justify-center cursor-pointer">
                      <ContextualPopup
                        triggerIcon={
                          <Image
                            src={images.iconLink}
                            alt="Link"
                            width={18}
                            height={8}
                            className="ml-1.5 cursor-pointer hover:opacity-80 transition-opacity"
                          />
                        }
                        options={[
                          {
                            label: copied ? 'Copied!' : 'Copy Link',
                            icon: (
                              <MdAccessTime className="w-[14px] h-[14px]" />
                            ),
                            onClick: () => handleCopy(item),
                          },
                          {
                            label: 'Regenerate Link',
                            icon: (
                              <MdOutlineEditOff className="w-[14px] h-[14px]" />
                            ),
                            onClick: () => fetchClientLinkCode(item.clientId),
                          },
                        ]}
                      />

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
                                `/clients/add-client?clientId=${item.clientId}`
                              ),
                          },

                          {
                            label: 'Add Client',
                            icon: (
                              <Image
                                src={images.iconAddProject}
                                alt="Add icon"
                                width={14}
                                height={14}
                              />
                            ),
                            onClick: () => router.push(`/clients/add-client`),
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
                            onClick: () =>
                              handleOpenDeleteModal(item.name, item.clientId),
                          },
                        ]}
                      />
                    </div>
                  )}
                </div>
              ))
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
    </CommonLayout>
  );
}
