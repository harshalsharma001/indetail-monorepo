'use client';
import { IoClose } from 'react-icons/io5';
import CommonButton from './CommonButton';

const DeleteConfirmationModal = ({
  isOpen,
  onClose,
  onConfirm,
  headingName,
}) => {
  if (!isOpen) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-center items-center bg-[#00000080] bg-opacity-50 px-4"
      onClick={handleOverlayClick}
    >
      <div className="bg-white rounded-md shadow-lg w-[400px] max-w-[90vw] p-7 relative">
        <CommonButton
          label={<IoClose className="text-[20px]" />}
          onClick={onClose}
          bgColor=""
          className="absolute top-1 right-2 text-mediumGray hover:text-black transition-colors cursor-pointer p-0"
        />

        <div className="text-center mt-2">
          <p className="text-[19px] font-Figtree text-[#217093] mb-6 leading-5 font-medium">
            Delete <span className="font-semibold">{headingName}</span> – Are
            you
            <span className="font-semibold"> SURE</span> ?
          </p>

          <div className="flex gap-3 justify-center pt-5">
            <CommonButton
              label="CANCEL"
              onClick={onClose}
              bgColor="bg-softGray"
              textColor="text-black"
              px="24px"
              py="8px"
              fontSize="14px"
              className="rounded font-Figtree font-semibold hover:bg-mediumGray transition-colors cursor-pointer"
            />

            <CommonButton
              label="DELETE"
              onClick={onConfirm}
              bgColor="bg-[#217093]"
              textColor="text-white"
              width="148px"
              height="39px"
              fontSize="14px"
              className="rounded-[4px] font-bold flex items-center justify-center hover:bg-[#1a5a78] transition-colors cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;
export { DeleteConfirmationModal };
