'use client';

import { useContext, useEffect, useRef, useState } from 'react';
import { IoEllipsisHorizontal, IoAttach, IoClose } from 'react-icons/io5';
import { PiDownloadSimpleBold } from 'react-icons/pi';
import DeleteConfirmationModal from '../DeleteConfirmationModal';
import { STATUS_CODES } from '../../utils/statusCode';
import {
  deleteProjectNote,
  deleteProjectNoteFile,
} from '../../services/APIClient';
import { UserContext } from '../../Context/UserContext';
import Toster from '../../utils/Toaster';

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

  console.log('deleteModal.type', deleteModal.type);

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

  // handle file download
  const handleDownload = (attachment) => {
    if (attachment.url) {
      const link = document.createElement('a');
      link.href = attachment.url;
      link.download = attachment.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      console.warn('No file URL found for:', attachment.name);
    }
  };
  const [showMenu, setShowMenu] = useState(false);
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

  // Confirm delete (API call here)
  // const handleConfirmDelete = async () => {
  //   try {
  //     setIsLoading(true);
  //     const response = await deleteProjectNote(deleteModal.targetId);
  //     if (response?.code === STATUS_CODES.SUCCESS) {
  //       Toster('Project Note deleted successfully.', 'success');
  //       onRefresh();
  //     }
  //   } catch (error) {
  //     Toster('Failed to delete note.', 'error');
  //   } finally {
  //     setIsLoading(false);
  //     setDeleteModal({ isOpen: false, targetId: null });
  //   }
  // };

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
          // onRemoveAttachment(deleteModal.fileId);
            onRefresh();
        }
      }
    } catch (error) {
      // Toster('Failed to delete.', 'error');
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

  return (
    <div
      className="w-full rounded-md p-3 sm:p-4 relative "
      ref={menuRef}
      style={{ backgroundColor }}
    >
      <button
        className="absolute top-2 sm:top-3 right-2 sm:right-3 p-1 hover:bg-black/10 rounded transition-colors"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <IoEllipsisHorizontal
          className={`text-[20px] sm:text-[24px] ${
            backgroundColor === '#FFF' ? 'text-white' : 'text-black'
          }`}
        />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute right-2 sm:right-3 top-10 bg-white shadow-md rounded-md border w-32 z-10">
          <button
            onClick={() => {
              onEdit?.({
                id: noteId,
                content,
                attachments,
              });
              setIsOpen(false);
            }}
            className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
          >
            Edit Note
          </button>
          <button
            onClick={() => {
              setDeleteModal({
                isOpen: true,
                targetId: noteId,
                type: 'note',
                fileId: null,
              });
              setIsOpen(false);
            }}
            className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 text-red-500"
          >
            Delete Note
          </button>
        </div>
      )}

      {/* Note content */}
      {/* <div className="text-black text-[13px] sm:text-sm font-Figtree leading-5 sm:leading-6 mb-3 sm:mb-4 pr-8 sm:pr-10 break-words">
        {content.split('\n').map((paragraph, index) => (
          <span key={index}>
            {paragraph}
            {index < content.split('\n').length - 1 && <br />}
          </span>
        ))}
      </div> */}

      <div className="text-black text-[13px] sm:text-sm font-Figtree leading-5 sm:leading-6 mb-3 sm:mb-4 pr-8 sm:pr-10 break-words">
        <span>{content}</span>
      </div>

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
              className="w-full min-h-[32px] sm:h-8 bg-[#E0F2F9] rounded flex items-center justify-between px-2 sm:px-3 py-1 sm:py-0"
            >
              {/* File name */}
              <span className="text-black text-[11px] sm:text-xs font-Figtree font-semibold break-all">
                {attachment.name} {attachment.size && `(${attachment.size})`}
              </span>

              {/* Always show icons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleDownload(attachment)}
                  className="hover:bg-gray-200 rounded p-1 transition-colors"
                >
                  <PiDownloadSimpleBold className="text-black text-[20px]" />
                </button>

                <button
                  onClick={() => onRemoveAttachment?.(index)}
                  className="hover:bg-gray-200 rounded p-1 transition-colors"
                >
                  <IoClose
                    className="text-black text-[20px]"
                    onClick={() => handleDeleteAttachment(attachment._id)}
                  />
                </button>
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
