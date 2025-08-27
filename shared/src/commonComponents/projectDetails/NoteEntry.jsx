'use client';

import { useContext, useEffect, useRef, useState } from 'react';
import { IoClose } from 'react-icons/io5';
import { PiDownloadSimpleBold } from 'react-icons/pi';
import DeleteConfirmationModal from '../DeleteConfirmationModal';
import { STATUS_CODES } from '../../utils/statusCode';
import {
  deleteProjectNote,
  deleteProjectNoteFile,
} from '../../services/APIClient';
import { UserContext } from '../../Context/UserContext';
import Toster from '../../utils/Toaster';
import ContextualPopup from '../contextualPopup';
import { images } from '../../utils/Images';
import Image from 'next/image';
import { PROJECT_TYPES } from '../../utils/Constant';
import { useSelector } from 'react-redux';

const NoteEntry = ({
  noteId,
  content,
  author,
  date,
  attachments = [],
  backgroundColor = '#E7E7E7',
  onRemoveAttachment,
  onEdit,
  onRefresh,
}) => {
  const { setIsLoading } = useContext(UserContext);

  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    targetId: null,
    fileId: null,
    type: 'note',
  });

  // Open delete modal for attachment
  const handleDeleteAttachment = (fileId) => {
    setDeleteModal({
      isOpen: true,
      targetId: noteId,
      fileId,
      type: 'file',
    });
  };

  const handleCloseModal = () => {
    setDeleteModal({
      isOpen: false,
      targetId: null,
    });
  };

  const handleDownload = (attachment) => {
    if (attachment.url) {
      const link = document.createElement('a');
      link.href = attachment.url;
      link.setAttribute('download', attachment.name || 'file');
      link.setAttribute('target', '_blank');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      console.warn('No file URL found for:', attachment.name);
    }
  };

  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Confirm delete
  const handleConfirmDelete = async () => {
    try {
      setIsLoading(true);

      if (deleteModal.type === 'note') {
        const response = await deleteProjectNote(deleteModal.targetId);
        if (response?.code === STATUS_CODES.SUCCESS) {
          Toster('Project Note deleted successfully.', 'success');
          onRefresh();
        }
      } else if (deleteModal.type === 'file') {
        const response = await deleteProjectNoteFile(
          deleteModal.targetId,
          deleteModal.fileId
        );
        if (response?.code === STATUS_CODES.SUCCESS) {
          Toster('Attachment deleted successfully.', 'success');
          onRefresh();
        }
      }
    } catch (error) {
    } finally {
      setIsLoading(false);
      setDeleteModal({
        isOpen: false,
        targetId: null,
        fileId: null,
        type: 'note',
      });
    }
  };
  const userType = useSelector((state) => state.user.userDetail?.type);
  const isAdmin = userType === PROJECT_TYPES.ADMIN;

  return (
    <div
      className="w-full rounded-md p-3 sm:p-4 relative "
      ref={menuRef}
      style={{ backgroundColor }}
    >
      {isAdmin && (
        <div className="absolute top-2 sm:top-3 right-2 sm:right-3">
          <ContextualPopup
            triggerIcon={
              <Image
                src={images.iconMenuBlack}
                alt="menu icon black"
                width={24}
                height={24}
                className="ml-1"
              />
            }
            options={[
              {
                label: 'Edit Note',
                icon: (
                  <Image
                    src={images.iconAddTask}
                    alt="edit icon"
                    width={14}
                    height={14}
                  />
                ),
                onClick: () =>
                  onEdit?.({
                    id: noteId,
                    content,
                    attachments,
                  }),
              },
              {
                label: 'Delete Note',
                icon: (
                  <Image
                    src={images.iconDelete}
                    alt="delete icon"
                    width={14}
                    height={14}
                  />
                ),
                onClick: () =>
                  setDeleteModal({
                    isOpen: true,
                    targetId: noteId,
                    type: 'note',
                    fileId: null,
                  }),
              },
            ]}
          />
        </div>
      )}

      {content && (
        <div className="text-black text-[13px] sm:text-sm font-Figtree leading-5 sm:leading-6 mb-3 sm:mb-4 pr-8 sm:pr-10 break-words">
          <span>{content}</span>
        </div>
      )}

      {/* Author + Date */}
      <div className="text-[#2381A9] text-[12px] sm:text-[13px] font-Figtree font-semibold leading-5 mb-3 sm:mb-2 break-words">
        <span className="block sm:inline">{author}</span>
        <span className="hidden sm:inline"> | </span>
        <span className="block sm:inline text-[11px] sm:text-[13px]">
          {date}
        </span>
      </div>

      {/* Attachments */}
      {attachments.length > 0 && (
        <div className="space-y-2">
          {attachments.map((attachment, index) => (
            <div
              key={index}
              className="w-full pt-[3px] pb-[3px] bg-[#E0F2F9] rounded flex items-center justify-between px-2 sm:px-3 py-1 sm:py-0"
            >
              {/* File name */}
              <span className="text-black text-[11px] sm:text-xs font-Figtree font-semibold break-all">
                {attachment.name} {attachment.size && `(${attachment.size})`}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDownload(attachment)}
                  className="hover:bg-gray-200 rounded p-1 transition-colors"
                >
                  <PiDownloadSimpleBold className="text-black text-[20px]" />
                </button>

                {isAdmin && (
                  <button
                    onClick={() => onRemoveAttachment?.(index)}
                    className="hover:bg-gray-200 rounded p-1 transition-colors"
                  >
                    <IoClose
                      className="text-black text-[20px]"
                      onClick={() => handleDeleteAttachment(attachment._id)}
                    />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <DeleteConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={handleCloseModal}
        onConfirm={handleConfirmDelete}
        headingName={
          deleteModal.type === 'note' ? 'Project Note' : 'Attachment'
        }
      />
    </div>
  );
};

export default NoteEntry;
