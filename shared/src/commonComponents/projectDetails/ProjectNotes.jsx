'use client';
import {
  CommonTextEditor,
  STATUS_CODES,
  Toster,
  UserContext,
} from '@in-detail/shared';

import { useContext, useState } from 'react';
import NoteEntry from './NoteEntry';
import { formatNoteDate } from '../../commonFunction/CommonFunction';
import { adminSaveNotes } from '../../services/APIClient';
import { stripHtmlTags } from '../../utils/ValidationSchema';

const ProjectNotesPage = ({
  notesData,
  projectDetails,
  onRefresh,
  projectId,
  isMember,
}) => {
  const [showEditor, setShowEditor] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const { setIsLoading } = useContext(UserContext);

  const hasHtmlContent = (htmlString) => {
    if (!htmlString) return false; // null, undefined, empty string

    // Remove HTML tags
    const text = htmlString?.replace(/<[^>]*>/g, '')?.trim();

    // Check if there is any text left
    return text?.length > 0;
  };

  // function for handle save notes
  const handleSaveNote = async (noteText, files = []) => {
    const haveText = hasHtmlContent(noteText);
    if (!haveText) {
      Toster('Please add note', 'error');
      return;
    }
    // console.log('noteText', noteText);
    // const projectId = notesData?.[0]?.projectId || '';
    // console.log('projectIdprojectId', projectId);

    const formData = new FormData();
    formData.append('projectId', projectId);
    formData.append('text', noteText);
    files.forEach((file) => {
      formData.append('files', file);
    });
    if (editingNote?._id) {
      formData.append('noteId', editingNote._id);
    }
    try {
      setIsLoading(true);
      let response;
      response = await adminSaveNotes(formData);
      if (response?.code === STATUS_CODES.SUCCESS) {
        Toster(
          editingNote ? 'Note updated successfully' : 'Note saved successfully',
          'success'
        );
        onRefresh();
        setShowEditor(false);
      }
    } catch (error) {
      console.error('Client save error:', error);
    } finally {
      setIsLoading(false);
    }
    setShowEditor(false);
    setEditingNote(null);
  };

  return (
    <>
      {notesData?.length > 0 ? (
        <div className="w-full max-w-[1400px] mx-auto">
          <h2 className="text-lg sm:text-xl md:text-2xl lg:text-[24px] text-black mb-3 sm:mb-4 font-helvetica font-normal">
            Notes
          </h2>

          <div className="pb-6 sm:pb-8">
            <div className="bg-[#2489B3] px-3 sm:px-4 py-3 sm:py-2 flex items-center justify-between min-h-[48px]">
              <div className="flex-1 min-w-0 pr-3">
                <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-white text-[12px] sm:text-[14px] font-Figtree">
                  <span className="font-semibold">
                    {projectDetails?.projectTitle}
                  </span>
                  {projectDetails.projectNumber && (
                    <span className="text-[11px] font-semibold bg-[#269CCD] rounded-[3px] px-[13px] py-[2px]">
                      PR{projectDetails.projectNumber}
                    </span>
                  )}

                  {projectDetails.estimate && (
                    <span className="text-[11px] font-semibold bg-[#F39200] rounded-[3px] px-[13px] py-[2px]">
                      CE{projectDetails.estimate}
                    </span>
                  )}

                  {projectDetails.invoice && (
                    <span className="text-[11px] font-semibold bg-[#8DA411] rounded-[3px] px-[13px] py-[2px]">
                      IN{projectDetails.invoice}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="bg-[#F7F7F7] rounded-md p-3 sm:p-4 md:p-4">
              <div className="space-y-4 sm:space-y-6 mb-4 sm:mb-6">
                {notesData?.map((note, index) => (
                  <div key={note._id}>
                    <NoteEntry
                      noteId={note._id}
                      content={stripHtmlTags(note.text)}
                      author={note.addedBy}
                      date={formatNoteDate(note.addedAt)}
                      backgroundColor={note.backgroundColor}
                      attachments={note.files?.map((file) => ({
                        _id: file._id,
                        name: file.name,
                        size: file.size
                          ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
                          : '',
                        url: file.url || '',
                        showDownload: true,
                        showClose: true,
                      }))}
                      onEdit={() => {
                        setEditingNote(note);
                        setShowEditor(true);
                      }}
                      onRefresh={() => {
                        onRefresh();
                        setShowEditor(false);
                        setEditingNote(null);
                      }}
                    />

                    {showEditor && editingNote?._id === note._id && (
                      <div className="mt-3 mb-5">
                        <CommonTextEditor
                          onSave={handleSaveNote}
                          onCancel={() => {
                            setShowEditor(false);
                            setEditingNote(null);
                          }}
                          initialText={editingNote?.text || ''}
                          initialFiles={editingNote?.files || []}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
              {/* Add Note Editor (only for add case) */}
              {showEditor && !editingNote && (
                <div className="mt-4 mb-5">
                  <CommonTextEditor
                    onSave={handleSaveNote}
                    onCancel={() => {
                      setShowEditor(false);
                    }}
                  />
                </div>
              )}

              {/* ✅ Add Note Button when notes exist */}
              {!isMember && !showEditor && (
                <div className="flex justify-end mt-4">
                  <button
                    className="bg-[#217093] rounded px-4 py-2 h-[39px] w-[132px] hover:bg-[#1a5a73] transition-colors"
                    onClick={() => {
                      setEditingNote(null);
                      setShowEditor(true);
                    }}
                  >
                    <span className="text-white text-[14px] font-Figtree font-semibold">
                      Add Note
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-6">
          {/* <p className="text-center text-gray-500 text-sm py-6">
            NO NOTES FOUND
          </p> */}
          <div className="flex justify-end mt-4">
            {!isMember && !showEditor && (
              <button
                className="bg-[#217093] rounded px-4 py-2 h-[39px] w-[132px] hover:bg-[#1a5a73] transition-colors"
                onClick={() => setShowEditor(true)}
              >
                <span className="text-white text-[14px] font-Figtree font-semibold">
                  Add Note
                </span>
              </button>
            )}
          </div>

          {/* Editor also works when no notes */}
          {showEditor && (
            <div className="mt-4 mb-5">
              <CommonTextEditor
                onSave={handleSaveNote}
                onCancel={() => {
                  setShowEditor(false);
                }}
              />
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default ProjectNotesPage;
