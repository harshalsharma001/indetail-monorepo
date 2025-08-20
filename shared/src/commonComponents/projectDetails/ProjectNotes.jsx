'use client';
import {
  CommonTextEditor,
  STATUS_CODES,
  Toster,
  UserContext,
} from '@in-detail/shared';

import { useContext, useState } from 'react';
import { IoEllipsisHorizontal, IoAttach } from 'react-icons/io5';
import NoteEntry from './NoteEntry';
import { formatNoteDate } from '../../commonFunction/CommonFunction';
import { adminSaveNotes } from '../../services/APIClient';
import { stripHtmlTags } from '../../utils/ValidationSchema';

const ProjectNotesPage = ({ notesData, onRefresh }) => {
  const [showEditor, setShowEditor] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  const { setIsLoading } = useContext(UserContext);

  // console.log('notesData +++++', notesData);

  const handleSaveNote = async (noteText, files = []) => {
    const projectId = notesData?.[0]?.projectId || '';
    const formData = new FormData();

    console.log('projectId++', projectId);

    formData.append('projectId', projectId);
    formData.append('text', noteText);

    // add files from editor
    files.forEach((file) => {
      formData.append('files', file);
    });

    // Edit case only → send noteId
    if (editingNote?._id) {
      formData.append('noteId', editingNote._id);
    }

    // formData.append('noteId', );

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
      }
    } catch (error) {
      console.error('Client save error:', error);
    } finally {
      setIsLoading(false);
    }
    setShowEditor(false);
    setEditingNote(null);
  };

  const noteEntries = [
    {
      content:
        'Install Wordpress theme and plugins and setup server and prepare for content and test. Ensure all functionsInstall Wordpress theme and plugins and setup server and prepare for content and test. Ensure all functionInstall Wordpress theme and plugins and setup server and prepare for content and test. Ensure all functions in place',
      author: 'John Smith',
      date: 'Friday 26 May at 15:33',
      backgroundColor: '#E7E7E7',
      attachments: [
        { name: 'Growth Calendar@1x.png', size: '2.1 MB', showDownload: true },
      ],
    },
    {
      content:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. \n\nIt was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
      author: 'John Smith',
      date: 'Friday 26 May at 15:33',
      backgroundColor: '#E7E7E7',
      attachments: [
        { name: 'Growth Calendar@1x.png', size: '2.1 MB', showDownload: true },
        { name: 'Growth Calendar@1x.png', size: '2.1 MB', showDownload: true },
      ],
    },
    {
      content:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
      author: 'John Smith',
      date: 'Friday 26 May at 15:33',
      backgroundColor: '#FFF',
      attachments: [],
    },
  ];

  return (
    <>
      {notesData?.length > 0 ? (
        <div className="w-full max-w-[1400px] mx-auto">
          <h2 className="text-lg sm:text-xl md:text-2xl lg:text-[24px] text-black mb-3 sm:mb-4 font-helvetica font-normal">
            Notes
          </h2>

          <div className="pb-6 sm:pb-8">
            {/* Project Header - Responsive */}
            <div className="bg-[#2489B3] px-3 sm:px-4 py-3 sm:py-2 flex items-center justify-between min-h-[48px]">
              <div className="flex-1 min-w-0 pr-3">
                <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-white text-[12px] sm:text-[14px] font-Figtree">
                  <span className="font-semibold">BIG WEBSITE UPDATE</span>
                  <span className="hidden sm:inline">|</span>
                  <span className="block sm:inline">
                    PR00023 | CE452637 | IN452637 | PO452637
                  </span>
                </div>
              </div>
              <button className="flex-shrink-0 p-1 hover:bg-white/10 rounded transition-colors">
                <IoEllipsisHorizontal className="text-white text-[20px] sm:text-[24px]" />
              </button>
            </div>
            <div className="bg-[#F7F7F7] rounded-md p-3 sm:p-4 md:p-4">
              {/* Notes List - Responsive */}
              <div className="space-y-4 sm:space-y-6 mb-4 sm:mb-6">
                {notesData?.map((note, index) => (
                  <div key={note._id}>
                    <NoteEntry
                      noteId={note._id}
                      content={stripHtmlTags(note.text)}
                      author={note.author}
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
                      onRefresh={onRefresh}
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

              {/* Action Buttons - Responsive */}
              {!showEditor && !editingNote && (
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 sm:gap-4">
                  <button
                    className="bg-[#217093] rounded px-4 py-3 sm:py-2 h-[44px] sm:h-[39px] sm:w-[132px] hover:bg-[#1a5a73] transition-colors"
                    onClick={() => setShowEditor(true)}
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
        <p className="text-center text-gray-500 text-sm py-6">NO NOTES FOUND</p>
      )}
    </>
  );
};

export default ProjectNotesPage;
