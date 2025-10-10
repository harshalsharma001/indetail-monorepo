'use client';

import React, { useCallback, useContext, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  fetchSettings as fetchSettingsAPI,
  addApprovalType,
  updateApprovalType,
  deleteApprovalType,
  saveColors,
  addUpdateHourlyRate,
  deleteHourlyRate,
  Toster,
  STATUS_CODES,
  CommonLayout,
  DeleteConfirmationModal,
  UserContext,
} from '@in-detail/shared';
import HourlyRateTab from './settings/HourlyRateTab';
import ColoursTab from './settings/ColoursTab';
import ApprovalTypesTab from './settings/ApprovalTypesTab';
import AddEditApprovalTypes from './settings/AddEditApprovalTypes';
import { updateColors } from '../../../../shared/src/redux/slices/userSlice';
import { useDispatch } from 'react-redux';

export default function AdminSetting() {
  const dispatch = useDispatch()
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
  } = useForm();

  // React Hook Form for approval types
  const {
    register: approvalRegister,
    handleSubmit: approvalSubmit,
    formState: { errors: approvalErrors },
    setValue: setApprovalValue,
    reset: resetApprovalValue,
  } = useForm();

  // State for delete confirmation modal
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    id: null,
    type: '',
  });

  const [activeTab, setActiveTab] = useState('HOURLY RATE');

  const [rates, setRates] = useState([]);

  const [colors, setColors] = useState([]);

  const [originalColors, setOriginalColors] = useState([]);

  const [approvalTypesList, setApprovalTypesList] = useState([]);

  const [editModalOpen, setEditModalOpen] = useState(false);

  const [editType, setEditType] = useState(null);

  const [selectedApprovalType, setSelectedApprovalType] = useState(null);

  const tabOptions = ['HOURLY RATE', 'COLOURS', 'APPROVAL TYPES'];

  const { setIsLoading } = useContext(UserContext);
  

  /** Returns the heading for the delete confirmation modal based on type. */
  const getDeleteMessage = () => {
    if (deleteModal.type === 'rate') return 'Hourly Rate';
    if (deleteModal.type === 'approval') return 'Approval Types';
    return '';
  };

  /* Fetches all settings (rates, approval types, colors) from the API.*/
  const fetchSettings = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await fetchSettingsAPI(true);
      const data = response?.data?.data;
      if (response?.data?.code === STATUS_CODES.SUCCESS) {
        setRates(data?.hourlyRate);
        setApprovalTypesList(data?.approvalTypes);
        setColors(data?.colors);
        setOriginalColors(data?.colors);
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    } finally {
      setIsLoading(false);
    }
  }, [setIsLoading]);

  /* Adds or updates an hourly rate via API, then refreshes settings. */
  const addUpdateHourlyRateHandler = useCallback(
    async (rate, id) => {
      try {
        setIsLoading(true);
        const postData = new FormData();
        postData.append('hourlyRate', rate);
        const response = await addUpdateHourlyRate(postData);
        if (response.code === STATUS_CODES.SUCCESS) {
          fetchSettings();
          reset();
          Toster('Hourly rate added successfully.', 'success');
        }
      } catch (error) {
      } finally {
        setIsLoading(false);
      }
    },
    [fetchSettings, reset, setIsLoading]
  );

  /** Handles hourly rate form submission.*/
  const onSubmit = (data) => {
    addUpdateHourlyRateHandler(data?.hourlyRate?.trim(), '');
  };

  /** Handles approval type form submission.*/
  const onSubmitApproval = (data) => {
    handleAddApprovalType(data?.approvalType?.trim());
  };

  /* Adds or updates an approval type via API, then refreshes settings.*/
  const handleAddApprovalType = useCallback(
    async (val, id) => {
      try {
        setIsLoading(true);
        const postData = new FormData();
        postData.append('approvalType', val);
        const response = id
          ? await updateApprovalType(postData, id)
          : await addApprovalType(postData);
        if (response.code === STATUS_CODES.SUCCESS) {
          fetchSettings();
          Toster(
            id
              ? 'Approval type updated successfully.'
              : 'Approval type added successfully.',
            'success'
          );
          setEditModalOpen(false);
          resetApprovalValue();
        }
      } catch (error) {
      } finally {
        setIsLoading(false);
      }
    },
    [
      fetchSettings,
      setIsLoading,
      updateApprovalType,
      addApprovalType,
      resetApprovalValue,
    ]
  );

  /* Deletes an approval type via API, then refreshes settings.*/
  const deleteApproval = async () => {
    try {
      setIsLoading(true);
      const response = await deleteApprovalType(deleteModal.id);
      if (response.code === STATUS_CODES.SUCCESS) {
        fetchSettings();
        Toster('Approval type deleted successfully.', 'success');
        handleCloseModal();
      }
    } catch (error) {
    } finally {
      
      setIsLoading(false);
    }
  };

  /* Deletes an hourly rate via API, then refreshes settings. */
  const deleteHourleRate = async () => {
    try {
      setIsLoading(true);
      const response = await deleteHourlyRate(deleteModal.id);
      if (response.code === STATUS_CODES.SUCCESS) {
        fetchSettings();
        Toster('Hourly rate deleted successfully.', 'success');
        handleCloseModal();
      }
    } catch (error) {
      // Optionally handle error
    } finally {
      setIsLoading(false);
    }
  };

  /** Opens the delete confirmation modal for a given id and type.*/
  const handleOpenDeleteModal = (id, type) => {
    setDeleteModal({ isOpen: true, id, type });
  };

  /** Closes the delete confirmation modal.*/
  const handleCloseModal = () => {
    setDeleteModal({ isOpen: false, id: null, type: '' });
  };

  /** Handles confirmation of delete action based on type.*/
  const handleConfirmDelete = () => {
    if (deleteModal.type === 'rate') {
      deleteHourleRate();
    } else if (deleteModal.type === 'approval') {
      deleteApproval();
    }
  };

  /** Updates a color in the colors state array.*/
  const updateColor = (keyToUpdate, newColor) => {
    setColors((prevColors) =>
      prevColors.map((item) =>
        item.key === keyToUpdate ? { ...item, color: newColor } : item
      )
    );
  };

  /** Saves the current colors to the API*/
  const handleSaveColours = async () => {
    const postColors = colors.map((item) => ({
      id: item._id,
      color: item.color,
    }));
    const postData = new FormData();
    postData.append('colors', JSON.stringify(postColors));
    try {
      setIsLoading(true);
      const response = await saveColors(postData);
      if (response.code === STATUS_CODES.SUCCESS) {
        fetchSettings();

         // ✅ Update Redux colors dynamically
      const colorsObject = colors.reduce((acc, item) => {
        if (item.key && item.color) {
          acc[item.key] = item.color;
        }
        return acc;
      }, {});
      dispatch(updateColors(colorsObject));


        Toster('Colours saved successfully.', 'success');
        handleCloseModal();
      }
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch settings on mount
  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const handleCancelColours = () => {
    const hasChanged =
      JSON.stringify(colors) !== JSON.stringify(originalColors);
    if (hasChanged) {
      setColors(originalColors);
    }
  };

  return (
    <CommonLayout>
      <DeleteConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={handleCloseModal}
        onConfirm={handleConfirmDelete}
        headingName={getDeleteMessage()}
      />
      <div className="mx-auto w-full">
        <div className="flex w-full px-3 sm:px-8 ">
          <div className="bg-whiteflex flex-col mt-3  sm:mt-3  w-full    ">
            <div
              className="sm:text-[28px] text-[20px] text-black !font-helvetica"
              style={{ fontWeight: 400 }}
            >
              Settings
            </div>
            <div className="flex gap-1 mt-4 mb-6 text-[12px] font-Figtree font-medium">
              {tabOptions.map((tab, index) => (
                <React.Fragment key={tab}>
                  <span
                    onClick={() => setActiveTab(tab)}
                    className={`cursor-pointer rounded px-3 py-1 ${
                      activeTab === tab
                        ? 'bg-blueShade text-white'
                        : 'text-black'
                    } transition duration-200`}
                  >
                    {tab}
                  </span>
                  {index !== tabOptions.length - 1 && (
                    <span className="text-black mx-1 my-1">|</span>
                  )}
                </React.Fragment>
              ))}
            </div>
            {activeTab === 'HOURLY RATE' && (
              <HourlyRateTab
                rates={rates}
                formProps={{
                  register,
                  errors,
                  handleSubmit,
                  onSubmit,
                }}
                onDelete={handleOpenDeleteModal}
              />
            )}
            {activeTab === 'COLOURS' && (
              <ColoursTab
                colors={colors}
                onColorChange={updateColor}
                onSave={handleSaveColours}
                onCancel={handleCancelColours}
              />
            )}
            {activeTab === 'APPROVAL TYPES' && (
              <ApprovalTypesTab
                approvalTypes={approvalTypesList}
                formProps={{
                  register: approvalRegister,
                  errors: approvalErrors,
                  handleSubmit: approvalSubmit,
                  onSubmit: onSubmitApproval,
                }}
                onEdit={(approvalType) => {
                  setEditType('approval');
                  setSelectedApprovalType(approvalType);
                  setEditModalOpen(true);
                }}
                onDelete={handleOpenDeleteModal}
              />
            )}
            <div className="h-3" />
          </div>
        </div>
      </div>
      {editModalOpen && (
        <AddEditApprovalTypes
          open={editModalOpen}
          onClose={() => setEditModalOpen(false)}
          editType={editType}
          selectedApprovalType={selectedApprovalType}
          setSelectedApprovalType={setSelectedApprovalType}
          onSave={handleAddApprovalType}
        />
      )}
    </CommonLayout>
  );
}
