'use client';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { STATUS_CODES } from '../../utils/statusCode';
import { STATUS_MSG } from '../../utils/statusMsg';
import { CommonLayout } from '../../layout/CommonLayout';
import { ValidationSchema } from '../../utils/ValidationSchema';
import { sanitizeHtmlTags } from '../../utils/ValidationSchema';
import {
  adminAddClient,
  adminUpdateClient,
  fetchClientDetails,
  fetchMembersList,
  fetchSettings,
} from '../../services/APIClient';
import Toster from '../../utils/Toaster';
import { UserContext } from '../../Context/UserContext';

export default function AddClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setIsLoading } = useContext(UserContext);

  const clientId = searchParams.get('clientId');
  const [clientDetails, setClientDetail] = useState();
  const [hourlyRate, setHourlyRate] = useState([]);
  const [rate, setRate] = useState('');
  const [teamMembers, setTeamMembers] = useState([]);
  const [selectedMembers, setSelectedMembers] = useState([]);

  console.log('teamMembers', teamMembers);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      isActive: true,
    },
  });

  const getSettingsRate = useCallback(async () => {
    try {
      const response = await fetchSettings(false);
      if (response?.data?.code === STATUS_CODES.SUCCESS) {
        setHourlyRate(response?.data?.data?.hourlyRate || []);
      } else {
      }
    } catch (error) {}
  }, []);

  useEffect(() => {
    getSettingsRate();
    getMembersList();
  }, []);

  const getMembersList = useCallback(async () => {
    try {
      setIsLoading(true);

      const params = {
        status: '2',
        page: 0,
      };

      const response = await fetchMembersList(params);

      if (
        response?.code === STATUS_CODES.SUCCESS &&
        Array.isArray(response?.data?.memberList)
      ) {
        setTeamMembers(response?.data?.memberList);
      } else {
        setTeamMembers([]);
        response.code && toast.error(STATUS_MSG[response.code]);
      }
    } catch (error) {
      console.error('Error in getMembersList', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // // Get client list with useCallback
  const getClientDetails = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await fetchClientDetails(clientId);
      if (response?.code === STATUS_CODES.SUCCESS && response.data) {
        const client = response.data?.clientDetails;

        // Set state (optional)
        setClientDetail(client);
        setValue('clientName', client.name);
        setValue('hourlyRate', client.defaultHourlyRate?.toString() || '');
        setRate(client.defaultHourlyRate?.toString() || '');
        setValue('notes', client.notes);
        setValue('isActive', client.isActive);

        setSelectedMembers(client.teamMembers || []); // Set selected members
      } else {
        setClientDetail(null);
      }
    } catch (error) {
      console.error('Error fetching client:', error);
    } finally {
      setIsLoading(false);
    }
  }, [clientId, reset]);

  useEffect(() => {
    if (clientId) {
      getClientDetails();
    }
  }, [getClientDetails, clientId]);

  const onSubmit = async (formDataValues) => {
    const formData = new FormData();
    formData.append('name', formDataValues.clientName);
    formData.append('defaultHourlyRate', formDataValues.hourlyRate);
    formData.append('notes', formDataValues.notes);
    formData.append('isActive', formDataValues.isActive ? 'true' : 'false');
    formData.append('teamMembers', selectedMembers.join(',')); // Join selected members as a comma-separated string

    if (clientId) {
      formData.append('id', clientId);
    }

    try {
      setIsLoading(true);
      let response;

      if (clientId) {
        response = await adminUpdateClient(clientId, formData);
        if (response?.code === STATUS_CODES.SUCCESS) {
          Toster('Client updated successfully', 'success');
        }
      } else {
        response = await adminAddClient(formData);
        if (response?.code === STATUS_CODES.SUCCESS) {
          Toster('Client added successfully', 'success');
        }
      }

      if (response?.code === STATUS_CODES.SUCCESS) {
        router.push('/clients/clients-admin');
      }
    } catch (error) {
      console.error('Client save error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <CommonLayout>
      {/* <div className="w-full h-[10px] top-[4.4rem] fixed z-40  bg-[var(--color-gray-soft)]" /> */}
      <div className="mx-auto w-full  px-3 sm:px-8  bg-white ">
        <div>
          <div className="flex flex-col w-full ">
            <div className="bg-white mt-[12px] w-full  flex flex-col justify-between ">
              <div
                className="sm:text-[28px] text-[20px] text-black !font-helvetica"
                style={{ fontWeight: 400 }}
              >
                Clients{' '}
              </div>
              <div>
                <div className=" mt-3 font-Medium text-[12px] text-black font-Figtree ">
                  {' '}
                  ADD OR EDIT CLIENT BELOW
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="bg-nuteralGrey rounded-md p-4 mt-4 w-full mx-auto grid grid-cols-12">
                <div className="col-span-12 md:col-span-8">
                  {/* Client Name */}
                  <div className="">
                    <label
                      htmlFor="clientName"
                      className="font-Medium text-[13px] text-[#000000] font-Figtree "
                    >
                      Client Name
                    </label>
                    <input
                      id="clientName"
                      type="text"
                      placeholder="Input Client Name"
                      {...register('clientName', {
                        ...ValidationSchema.clientName,
                        ...sanitizeHtmlTags(),
                      })}
                      onKeyDown={(e) => {
                        if (e.key === ' ' && e.currentTarget.value === '') {
                          e.preventDefault();
                        }
                      }}
                      className="w-full border border-white rounded px-4 py-2 text-[13px] text-black bg-white font-normal font-Figtree focus:outline-none"
                      style={{
                        fontFamily:
                          'Figtree, -apple-system, Roboto, Helvetica, sans-serif',
                        fontSize: '13px',
                        fontWeight: 400,
                      }}
                    />

                    {errors.clientName && (
                      <p className="text-red-600 text-[12px]">
                        {errors.clientName.message}
                      </p>
                    )}
                  </div>

                  {/* Default Hourly Rate */}
                  <div className="mt-4">
                    <label
                      htmlFor="hourlyRate"
                      className="font-Medium text-[13px] text-[#000000] font-Figtree "
                    >
                      Default Hourly Rate
                    </label>
                    <div className="relative">
                      <select
                        id="hourlyRate"
                        {...register('hourlyRate', ValidationSchema.hourlyRate)}
                        value={rate}
                        onChange={(e) => {
                          setRate(e.target.value);
                          setValue('hourlyRate', e.target.value);
                        }}
                        className="appearance-none mt-1 w-full rounded px-3 py-2 focus:outline-none text-[13px] bg-softGray text-black font-Figtree font-normal cursor-pointer"
                        style={{
                          fontSize: '13px',
                          fontWeight: 400,
                          fontFamily:
                            'Figtree, -apple-system, Roboto, Helvetica, sans-serif',
                        }}
                      >
                        <option value="">Select Rate</option>
                        {/* <option value="100">100</option>
                      <option value="500">500</option>
                      <option value="1000">1000</option> */}

                        {hourlyRate.map((val) => {
                          return (
                            <option key={val?._id} value={val?.value}>
                              {val?.value}
                            </option>
                          );
                        })}
                      </select>

                      {/* Custom Arrow */}
                      <div className="absolute right-3 top-5 transform -translate-y-1/2 pointer-events-none">
                        <svg
                          width="11"
                          height="9"
                          viewBox="0 0 11 9"
                          fill="none"
                        >
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M5.25 9L0 0L10.5 0L5.25 9Z"
                            fill="#D1D1D1"
                          />
                        </svg>
                      </div>
                    </div>

                    {errors.hourlyRate && (
                      <p className="text-red-600 text-[12px]">
                        {errors.hourlyRate.message}
                      </p>
                    )}
                  </div>

                  {/* Notes */}
                  <div className="mt-4">
                    <label
                      htmlFor="notes"
                      className="font-Medium text-[13px] text-[#000000] font-Figtree "
                    >
                      Notes
                    </label>
                    <textarea
                      id="notes"
                      rows={4}
                      placeholder="Client Notes..."
                      {...register('notes', {
                        ...ValidationSchema.notes,
                        ...sanitizeHtmlTags(),
                      })}
                      // {...register('notes', sanitizeHtmlTags())}
                      className="w-full border border-white rounded px-4 py-2 text-[13px] text-black bg-white font-normal font-Figtree focus:outline-none"
                      style={{
                        fontFamily:
                          'Figtree, -apple-system, Roboto, Helvetica, sans-serif',
                        fontSize: '13px',
                        fontWeight: 400,
                      }}
                      // className="w-full mt-1 p-2 rounded text-[13px] bg-[var(--color-white)] text-[var(--color-black)] focus:outline-none"
                    />
                    {errors.notes && (
                      <p className="text-red-600 text-[12px]">
                        {errors.notes.message}
                      </p>
                    )}
                  </div>

                  {/* Is Active */}
                  <div className="bg-lightGreen p-2 rounded flex items-center gap-2 my-4">
                    <input
                      type="checkbox"
                      id="clientActive"
                      {...register('isActive')}
                      className="cursor-pointer"
                    />
                    <label
                      htmlFor="clientActive"
                      className="font-Medium text-[13px] text-[#000000] font-Figtree cursor-pointer"
                    >
                      Client is Active
                    </label>
                  </div>

                  {/* Team Members */}
                  <div>
                    <p className="text-[13px] font-Figtree text-black font-medium mt-3 mb-2">
                      Team Members{' '}
                      <span className="font-normal">
                        (who can see the client board)
                      </span>
                    </p>

                    {/* <div className=" grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {teamMembers.map((member, i) => {
                        const isChecked = selectedMembers.includes(
                          member.memberId
                        );

                        return (
                          <div
                            key={member.memberId}
                            className="flex items-center gap-2 bg-softGray rounded px-3 py-2 break-words"
                          >
                            <input
                              type="checkbox"
                              id={`person${i}`}
                              checked={isChecked}
                              onChange={() => {
                                setSelectedMembers(
                                  (prev) =>
                                    isChecked
                                      ? prev.filter(
                                          (id) => id !== member.memberId
                                        ) 
                                      : [...prev, member.memberId]
                                );
                              }}
                            />
                            <label
                              htmlFor={`person${i}`}
                              className="font-Medium text-[13px] text-[#000000] font-Figtree cursor-pointer break-words"
                            >
                              {member.firstName} {member.surname}

                              
                            </label>
                          </div>
                        );
                      })}

                      {teamMembers.length === 0 && (
                        <p className="text-[13px] text-gray-500">
                          No team members available, please add some.
                        </p>
                      )}
                    </div> */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {teamMembers.map((member, i) => {
                        // ✅ Agar clientId nahi hai aur member deleted hai → skip
                        if (!clientId && member.isDeleted) {
                          return null;
                        }

                        let memberName = `${member.firstName} ${member.surname}`;

                        // ✅ Agar clientId hai aur member deleted hai
                        if (clientId && member.isDeleted) {
                          if (selectedMembers.includes(member.memberId)) {
                            memberName = '--'; // Deleted but assigned
                          } else {
                            return null; // Deleted aur assign bhi nahi → skip
                          }
                        }

                        const isChecked = selectedMembers.includes(
                          member.memberId
                        );

                        return (
                          <div
                            key={member.memberId}
                            className="flex items-center gap-2 bg-softGray rounded px-3 py-2 break-words"
                          >
                            <input
                              type="checkbox"
                              id={`person${i}`}
                              checked={isChecked}
                              onChange={() => {
                                setSelectedMembers((prev) =>
                                  isChecked
                                    ? prev.filter(
                                        (id) => id !== member.memberId
                                      )
                                    : [...prev, member.memberId]
                                );
                              }}
                            />
                            <label
                              htmlFor={`person${i}`}
                              className="font-Medium text-[13px] text-[#000000] font-Figtree cursor-pointer break-words"
                            >
                              {memberName}
                            </label>
                          </div>
                        );
                      })}

                      {teamMembers.length === 0 && (
                        <p className="text-[13px] text-gray-500">
                          No team members available, please add some.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-between gap-4 pt-6">
                    <button
                      type="button"
                      className="bg-softGray px-8 py-2 rounded text-[14px] font-Figtree text-black font-semibold"
                      onClick={() => router.push('/clients/clients-admin')}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-blueShade px-8 py-2 rounded text-[14px] font-Figtree text-white font-semibold"
                    >
                      {clientId ? 'Update Client' : 'Save Client'}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>

          <div className="h-5" />
        </div>
      </div>
    </CommonLayout>
  );
}
