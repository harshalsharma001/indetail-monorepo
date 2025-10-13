import { CommonButton, ContextualPopup, images } from '@in-detail/shared';
import React from 'react';
import { cleanInputSpaces } from '../../../../../shared/src/utils/ValidationSchema';
import Image from 'next/image';

const ApprovalTypesTab = ({ approvalTypes, formProps, onEdit, onDelete }) => {
  const { register, errors, handleSubmit, onSubmit } = formProps;

  return (
    <>
      {approvalTypes?.map((approvalType, idx) => (
        <div
          key={idx}
          className="bg-nuteralGrey w-full rounded-md p-3 my-1.5 flex justify-between"
        >
          <div className="text-black text-[14px] font-Figtree font-semibold">
            {approvalType?.value}
          </div>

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
                  onClick: () => onEdit(approvalType),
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
                  onClick: () => onDelete(approvalType._id, 'approval'),
                },
              ]}
            />

          {/* {approvalType?.isDeleted ? (
            <span className="text-red-500 font-medium ml-5">Deleted</span>
          ) : (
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
                  onClick: () => onEdit(approvalType),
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
                  onClick: () => onDelete(approvalType._id, 'approval'),
                },
              ]}
            />
          )} */}
        </div>
      ))}
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="bg-nuteralGrey w-full rounded-md my-1.5 flex p-2">
          <div className="max-w-[400px] w-full flex justify-between gap-4">
            <div>
              <input
                type="text"
                maxLength={30}
                onInput={cleanInputSpaces}
                {...register('approvalType', {
                  required: 'Please enter approval type',
                  minLength: {
                    value: 2,
                    message: 'Approval type must be at least 2 characters',
                  },
                })}
                placeholder="Input Type"
                className="text-black text-[12.5px] font-Figtree font-normal outline-none px-3 py-2 rounded w-full bg-white placeholder:font-normal placeholder:text-gray-600"
              />
              {errors.approvalType && (
                <span className="text-red-500 text-xs">
                  {errors.approvalType.message}
                </span>
              )}
            </div>

            <CommonButton
              label="SAVE TYPE"
              type="submit"
              bgColor="bg-blueShade"
              textColor="text-white"
              width="150px"
              px="16px"
              py="8px"
              fontSize="14px"
              className="h-min"
            />
          </div>
        </div>
      </form>
    </>
  );
};

export default ApprovalTypesTab;
