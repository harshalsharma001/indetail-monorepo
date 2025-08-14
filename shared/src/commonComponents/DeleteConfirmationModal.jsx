'use client';
import { IoClose } from 'react-icons/io5';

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
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-1 right-2 curs text-mediumGray hover:text-black transition-colors cursor-pointer"
        >
          <IoClose className="text-[20px]" />
        </button>

        {/* Modal Content */}
        <div className="text-center mt-2">
          <p className="text-[19px] font-Figtree text-[#217093] mb-6 leading-5 font-medium">
            Delete <span className="font-semibold">{headingName}</span> – Are
            you
            <span className="font-semibold"> SURE</span>?
          </p>

          {/* Action Buttons */}
          <div className="flex gap-3 justify-center pt-5">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-softGray text-black rounded font-Figtree text-[14px] font-semibold hover:bg-mediumGray transition-colors cursor-pointer"
            >
              CANCEL
            </button>
            <button
              onClick={onConfirm}
              className="w-[148px] h-[39px] bg-[#217093] rounded-[4px] text-[14px] font-bold text-white hover:bg-[#1a5a78] transition-colors flex items-center justify-center cursor-pointer"
            >
              DELETE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;
export { DeleteConfirmationModal };
