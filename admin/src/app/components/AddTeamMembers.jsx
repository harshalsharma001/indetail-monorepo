'use client';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import Image from 'next/image';
import { FiEdit } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  CommonLayout,
  DeleteConfirmationModal,
  TextInput,
  Toster,
  UserContext,
  addMember,
  deleteMember,
  fetchMemberDetails,
  fetchSettings,
  updateMemberDetails,
  STATUS_CODES,
  STATUS_MSG,
} from '@in-detail/shared';
import { BiHide } from 'react-icons/bi';
import { BiShow } from 'react-icons/bi';

export default function AddTeamMembers() {
  const [profileImage, setProfileImage] = useState(null);
  const [profileImageFile, setProfileImageFile] = useState(null);
  const [isActive, setIsActive] = useState(true);
  const { setIsLoading } = useContext(UserContext);
  const { register, handleSubmit, formState, reset, setValue } = useForm({
    defaultValues: {
      firstName: '',
      surname: '',
      timeSheetInitials: '',
      emailaddress: '',
      password: '',
      hourlyRate: '',
      targetHours: '',
    },
  });
  const [hourlyRate, setHourlyRate] = useState([]);
  const [rate, setRate] = useState('');
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
  });
  const [passwordType, setPasswordType] = useState('password');

  const handleDelete = (memberName) => {
    setDeleteModal({
      isOpen: true,
    });
  };

  const handleCloseModal = () => {
    setDeleteModal({
      isOpen: false,
    });
  };

  const handleConfirmDelete = () => {
    handleDeleteMember();
  };

  const getSettingsRate = useCallback(async () => {
    try {
      const response = await fetchSettings();
      if (response?.data?.code === STATUS_CODES.SUCCESS) {
        setHourlyRate(response?.data?.data?.hourlyRate || []);
      } else {
      }
    } catch (error) {}
  }, []);

  useEffect(() => {
    getSettingsRate();
  }, []);

  const searchParams = useSearchParams();
  const source = searchParams.get('source');
  const isFromAdmin = source === 'add';
  const id = searchParams.get('id');
  const router = useRouter();

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    setProfileImageFile(file);
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = (data) => {
    console.log('Form Data:', { ...data, isActive, profileImage });
  };

  const handleCancel = () => {
    router.push('/team-members/team-member-list');
  };

  const addTeamMember = useCallback(
    async (values) => {
      try {
        setIsLoading(true);

        const formData = new FormData();
        formData.append('firstName', values.firstName);
        formData.append('surname', values.surname);
        formData.append('timeSheetInitials', values.timeSheetInitials);
        formData.append('email', values.emailaddress);
        formData.append('password', values.password);
        formData.append('profileIcon', profileImageFile);
        formData.append('hourlyRate', values.hourlyRate);
        formData.append('targetHours', values.targetHours);
        formData.append('isActive', isActive ? 1 : 0);

        const response = await addMember(formData);
        console.log('check add response', response);
        if (response?.code === STATUS_CODES.SUCCESS) {
          toast.success('Team member added successfully!');
          // reset();
          // setProfileImage(null);
          router.push('/team-members/team-member-list');
        } else {
          // response?.code && toast.error(STATUS_MSG[response.code]);
        }

        setIsLoading(false);
      } catch (error) {
        console.error('Error adding team member:', error);
        setIsLoading(false);
      }
    },
    [isActive, profileImageFile]
  );
  const fetchTeamMemberDetails = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await fetchMemberDetails(id);

      if (response?.status === STATUS_CODES.SUCCESS) {
        const memberData = response?.data?.data?.member;
        setValue('firstName', memberData.firstName || '');
        setValue('surname', memberData.surname || '');
        setValue('timeSheetInitials', memberData.timeSheetInitials || '');
        setValue('emailaddress', memberData.email || '');
        setValue('password', memberData.password || '');
        setValue('hourlyRate', memberData.hourlyRate || '');
        setRate(memberData.hourlyRate?.toString() || '');
        setValue('targetHours', memberData.targetHours || '');
        setIsActive(memberData.isActive);
        setProfileImage(memberData.profileIcon);
      } else {
        response?.code && toast.error(STATUS_MSG[response.code]);
        router.push('/dashboard');
      }

      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching team member');
      setIsLoading(false);
    }
  }, []);

  const updateTeamMemberDetails = useCallback(
    async (values) => {
      try {
        setIsLoading(true);
        const formData = new FormData();
        formData.append('firstName', values.firstName);
        formData.append('surname', values.surname);
        formData.append('timeSheetInitials', values.timeSheetInitials);
        formData.append('email', values.emailaddress);
        formData.append('password', values.password);
        formData.append('profileIcon', profileImageFile);
        formData.append('hourlyRate', values.hourlyRate);
        formData.append('targetHours', values.targetHours);
        formData.append('isActive', isActive ? 1 : 0);

        const response = await updateMemberDetails(id, formData);

        if (response?.code === STATUS_CODES.SUCCESS) {
          toast.success('Team member updated successfully!');
          router.push('/team-members/team-member-list');
        } else {
          response?.code && toast.error(STATUS_MSG[response.code]);
        }
      } catch (error) {
        console.error('Error updating team member:', error);
      } finally {
        setIsLoading(false);
      }
    },
    [id, profileImageFile, isActive]
  );

  useEffect(() => {
    if (!isFromAdmin) {
      fetchTeamMemberDetails();
    }
  }, [fetchTeamMemberDetails, isFromAdmin]);

  const handleDeleteMember = async () => {
    try {
      setIsLoading(true);
      const response = await deleteMember(id);
      if (response?.code === STATUS_CODES.SUCCESS) {
        Toster('Team member deleted successfully.', 'success');
        handleCancel();
      } else {
        response.code && toast.error(STATUS_MSG[response.code]);
      }
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <CommonLayout>
      <div className="w-full">
        {/* Main Content */}
        <div className="flex">
          {/* Main Form Area */}
          <div className="flex-1 px-3 sm:px-8 ">
            <div className="mb-[20px]">
              <h1
                className=" mt-4 sm:mt-4 text-[20px] sm:text-[24px] lg:text-[28px] font-normal text-black mb-[10px]"
                style={{
                  fontFamily:
                    'HelveticaNeue, -apple-system, Roboto, Helvetica, sans-serif',
                }}
              >
                Team Members
              </h1>
              <div
                className="text-[12px] font-medium text-black"
                style={{
                  fontFamily:
                    'Figtree, -apple-system, Roboto, Helvetica, sans-serif',
                }}
              >
                MANAGE PROFILE
              </div>
            </div>

            {/* Form Container */}
            <div className="bg-[#F5F5F5] rounded-[6px] p-4 sm:p-6 w-full max-w-[904px] relative mt-4">
              <form onSubmit={handleSubmit(onSubmit)}>
                {/* Member Details Header */}
                <div className="mb-6">
                  <h2
                    className="text-[14px] font-bold text-[#217093] mb-6"
                    style={{
                      fontFamily:
                        'Figtree, -apple-system, Roboto, Helvetica, sans-serif',
                    }}
                  >
                    PROFILE
                  </h2>
                </div>

                {/* First Name */}
                <div className="mb-[22px] w-full max-w-[600px]">
                  <TextInput
                    label="First Name"
                    RegisterName="firstName"
                    register={register}
                    formState={formState}
                    placeholder="Input First Name"
                    type="text"
                    theme="light"
                  />
                </div>

                {/* Surname */}
                <div className="mb-[30px] w-full max-w-[600px]">
                  <TextInput
                    label="Surname"
                    RegisterName="surname"
                    register={register}
                    formState={formState}
                    placeholder="Input Surname"
                    type="text"
                    theme="light"
                  />
                </div>
                {/* Timesheet initials */}
                <div className="mb-[30px] w-full max-w-[600px]">
                  <TextInput
                    label="Timesheet Initials"
                    RegisterName="timeSheetInitials"
                    register={register}
                    formState={formState}
                    placeholder="Input Timesheet Initials"
                    type="text"
                    theme="light"
                  />
                </div>

                {/* {isFromAdmin && ( */}
                <h1 className="mb-2 text-[14px] font-bold text-[#217093]">
                  EMAIL AND PASSWORD
                </h1>
                {/* )} */}

                {/* Email */}
                <div className="mb-[30px] w-full max-w-[600px]">
                  <TextInput
                    label="Email"
                    RegisterName="emailaddress"
                    register={register}
                    formState={formState}
                    placeholder="Input Email"
                    type="text"
                    theme="light"
                  />
                </div>
                {/* {isFromAdmin && ( */}
                {/* {isFromAdmin && ( */}
                <div className="mb-[30px] w-full max-w-[600px] relative">
                  <TextInput
                    label="Password"
                    RegisterName="password"
                    register={register}
                    formState={formState}
                    placeholder="Input Password"
                    type={passwordType}
                    theme="light"
                    className=""
                  />
                  <div
                    onClick={() =>
                      setPasswordType((pre) =>
                        pre == 'text' ? 'password' : 'text'
                      )
                    }
                  >
                    {passwordType == 'password' ? (
                      <BiHide
                        size={20}
                        className="text-gray-500 cursor-pointer absolute top-[34px] right-2"
                      />
                    ) : (
                      <BiShow
                        size={20}
                        className="text-gray-500 cursor-pointer absolute top-[34px] right-2"
                      />
                    )}
                  </div>
                </div>
                {/* )} */}
                {/* Password */}

                {/* Profile Icon Section */}
                <div className="mb-6">
                  <label
                    className="block text-[13px] font-medium text-black mb-2"
                    style={{
                      fontFamily:
                        'Figtree, -apple-system, Roboto, Helvetica, sans-serif',
                    }}
                  >
                    Profile Icon
                  </label>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    {/* Avatar + Edit Icon Overlay */}
                    <div className="relative w-[80px] h-[80px]">
                      <label
                        htmlFor="profile-upload"
                        className="cursor-pointer block w-full h-full"
                      >
                        <div className="w-full h-full bg-[#0B0B0B] rounded-full flex items-center justify-center overflow-hidden flex-shrink-0 relative">
                          {profileImage ? (
                            <Image
                              src={profileImage}
                              alt="Profile"
                              fill
                              sizes="(max-width: 80px) 100vw, 80px"
                              className="object-cover rounded-full"
                            />
                          ) : (
                            <FiEdit className="text-white w-5 h-5" />
                          )}
                        </div>

                        {/* Edit icon overlay (always visible) */}
                        {/* <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-full">
                          <FiEdit className="text-white w-5 h-5" />
                        </div> */}
                      </label>
                    </div>

                    {/* Hidden File Input + Upload Button */}
                    <div>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        id="profile-upload"
                      />
                      <label
                        htmlFor="profile-upload"
                        className="inline-block bg-[#E7E7E7] text-black px-4 py-2 rounded-[4px] cursor-pointer text-[14px] font-bold"
                        style={{
                          fontFamily:
                            'Figtree, -apple-system, Roboto, Helvetica, sans-serif',
                        }}
                      >
                        Upload
                      </label>
                    </div>
                  </div>
                </div>

                {/* Hourly Rate and Target Hours */}
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-6 w-full max-w-[600px]">
                  {/* Hourly Rate Dropdown */}
                  <div className="w-full sm:w-[290px]">
                    <label
                      htmlFor="hourlyRate"
                      className="block text-[13px] font-medium text-black mb-2 font-[Figtree, -apple-system, Roboto, Helvetica, sans-serif]"
                    >
                      Hourly Rate
                    </label>
                    <div className="relative">
                      <select
                        id="hourlyRate"
                        aria-label="Hourly Rate"
                        className="w-full h-[38px] bg-[#E7E7E7] text-[13px] font-normal text-black rounded-[4px] px-[12px] appearance-none outline-none pr-8 cursor-pointer font-[HelveticaNeue, -apple-system, Roboto, Helvetica, sans-serif] "
                        {...register('hourlyRate', {
                          required: 'Hourly rate is required',
                        })}
                        value={rate}
                        onChange={(e) => {
                          setRate(e.target.value);
                          setValue('hourlyRate', e.target.value);
                        }}
                      >
                        <option value="">Select Hourly Rate</option>
                        {/* {[
                          15, 20, 25, 30, 35, 40, 45, 50, 60, 75, 100, 125, 150,
                        ].map((rate) => (
                          <option key={rate} value={rate}>
                            {rate}/hour
                          </option>

                        ))} */}
                        {hourlyRate.map((val) => {
                          return (
                            <option key={val?._id} value={val?.value}>
                              {val?.value}
                            </option>
                          );
                        })}
                      </select>
                      {/* Custom Arrow */}
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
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
                    {formState.errors.hourlyRate && (
                      <p className="text-red-500 text-xs mt-1">
                        {formState.errors.hourlyRate.message}
                      </p>
                    )}
                  </div>

                  {/* Target Hours Dropdown */}
                  <div className="w-full sm:w-[290px]">
                    <label
                      htmlFor="targetHours"
                      className="block text-[13px] font-medium text-black mb-2 font-[Figtree, -apple-system, Roboto, Helvetica, sans-serif]"
                    >
                      Target Hours (Select)
                    </label>
                    <div className="relative">
                      <select
                        id="targetHours"
                        aria-label="Target Hours"
                        className="w-full h-[38px] bg-[#E7E7E7] text-[13px] font-normal text-black rounded-[4px] px-[12px] appearance-none outline-none pr-8 cursor-pointer font-[HelveticaNeue, -apple-system, Roboto, Helvetica, sans-serif]"
                        {...register('targetHours', {
                          required: 'Target hours is required',
                        })}
                      >
                        <option value="">Select Target Hours</option>
                        {Array.from({ length: 150 }, (_, i) => i + 1).map(
                          (hour) => (
                            <option key={hour} value={hour}>
                              {hour} {hour > 1 ? 'hours' : 'hour'}
                            </option>
                          )
                        )}
                      </select>
                      {/* Custom Arrow */}
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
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
                    {formState.errors.targetHours && (
                      <p className="text-red-500 text-xs mt-1">
                        {formState.errors.targetHours.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* User is Active Switch */}
                <div className="mb-6 w-full max-w-[600px]">
                  <div className="flex items-center rounded-[4px]  py-3 h-[38px]">
                    <button
                      type="button"
                      onClick={() => setIsActive(!isActive)}
                      className={`relative inline-flex h-8 w-16 items-center rounded-full transition-colors duration-200 ease-in-out focus:outline-none ${
                        isActive ? 'bg-[#cae3a5]' : 'bg-gray-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-8 w-8 transform rounded-full border border-gray-200 bg-white shadow-lg transition-transform duration-200 ease-in-out ${
                          isActive ? 'translate-x-8' : 'translate-x-0'
                        }`}
                      />
                    </button>

                    <label
                      htmlFor="isActive"
                      className="text-[13px] font-medium text-black cursor-pointer ml-3"
                      style={{
                        fontFamily:
                          'Figtree, -apple-system, Roboto, Helvetica, sans-serif',
                      }}
                    >
                      <span className="font-medium">
                        {isActive ? 'ACTIVE' : 'INACTIVE'}
                      </span>{' '}
                      - User is {isActive ? 'active' : 'inactive'}
                    </label>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row justify-between pt-[10px] w-full max-w-[600px] gap-4">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="bg-[#E7E7E7] text-black px-6 py-2 rounded-[4px] text-[14px] font-bold"
                      style={{
                        fontFamily:
                          'Figtree, -apple-system, Roboto, Helvetica, sans-serif',
                      }}
                    >
                      CANCEL
                    </button>
                    {!isFromAdmin && (
                      <button
                        type="button"
                        onClick={handleDelete}
                        className="bg-white text-black px-6 py-2 rounded-[4px] text-[14px] font-bold border border-gray-200"
                        style={{
                          fontFamily:
                            'Figtree, -apple-system, Roboto, Helvetica, sans-serif',
                        }}
                      >
                        DELETE
                      </button>
                    )}
                  </div>

                  {isFromAdmin ? (
                    <button
                      type="submit"
                      onClick={handleSubmit(addTeamMember)}
                      className="bg-[#217093] text-white px-8 py-2 rounded-[4px] text-[14px] font-bold"
                      style={{
                        fontFamily:
                          'Figtree, -apple-system, Roboto, Helvetica, sans-serif',
                      }}
                    >
                      SAVE PROFILE
                    </button>
                  ) : (
                    <button
                      type="submit"
                      onClick={handleSubmit(updateTeamMemberDetails)}
                      className="bg-[#217093] text-white px-8 py-2 rounded-[4px] text-[14px] font-bold"
                      style={{
                        fontFamily:
                          'Figtree, -apple-system, Roboto, Helvetica, sans-serif',
                      }}
                    >
                      SAVE PROFILE
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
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
