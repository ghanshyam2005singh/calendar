"use client";

import { useState } from "react";
import { Trash2, Plus } from "lucide-react";
import { Note } from "@/utils/storage";

interface NotesSectionProps {
  dateRange: {
    start: Date | null;
    end: Date | null;
  };
  notes: Note[];
  onAddNote: (content: string) => Note | null;
  onDeleteNote: (id: string) => void;
  isRangeSelected: boolean;
}

export default function NotesSection({
  dateRange,
  notes,
  onAddNote,
  onDeleteNote,
  isRangeSelected,
}: NotesSectionProps) {
  const [noteInput, setNoteInput] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  const handleAddNote = () => {
    if (!noteInput.trim()) return;
    if (!dateRange.start || !dateRange.end) return;

    const newNote = onAddNote(noteInput);
    if (newNote) {
      setNoteInput("");
      setIsAdding(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && e.ctrlKey) {
      handleAddNote();
    }
  };

  return (
    <div className="w-full bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-800 dark:to-gray-900 rounded-lg border-2 border-dashed border-amber-300 dark:border-amber-700 p-6">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          📝 Notes
        </h3>
        {isRangeSelected && (
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Add notes for your selected date range
          </p>
        )}
        {!isRangeSelected && (
          <p className="text-sm text-gray-500 dark:text-gray-500 italic">
            Select a date range to add notes
          </p>
        )}
      </div>

      {/* Add Note Form */}
      {isRangeSelected && (
        <div className="mb-6">
          <div className="flex flex-col gap-2">
            <textarea
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Write your note here... (Ctrl+Enter to save)"
              disabled={!dateRange.start || !dateRange.end}
              className="w-full p-3 rounded-lg border border-amber-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none h-24"
            />
            <div className="flex gap-2">
              <button
                onClick={handleAddNote}
                disabled={!noteInput.trim() || !dateRange.start || !dateRange.end}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
              >
                <Plus size={16} />
                Save Note
              </button>
              {noteInput && (
                <button
                  onClick={() => setNoteInput("")}
                  className="px-4 py-2 bg-gray-300 dark:bg-gray-600 text-gray-900 dark:text-white rounded-lg hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Notes List */}
      <div className="space-y-3">
        {notes.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <p>No notes yet</p>
            <p className="text-sm">Select dates and add your first note!</p>
          </div>
        ) : (
          notes.map((note) => (
            <div
              key={note.id}
              className="bg-white dark:bg-gray-700 rounded-lg p-4 border-l-4 border-blue-500 shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Note date range */}
              <div className="flex items-start justify-between mb-2">
                <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                  {new Date(note.dateRange.start).toLocaleDateString(
                    "en-US",
                    { month: "short", day: "numeric" }
                  )}{" "}
                  →{" "}
                  {new Date(note.dateRange.end).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </div>
                <button
                  onClick={() => onDeleteNote(note.id)}
                  className="p-1 hover:bg-red-100 dark:hover:bg-red-900 text-red-600 dark:text-red-400 rounded transition-colors"
                  title="Delete note"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              {/* Note content */}
              <p className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed break-words">
                {note.content}
              </p>

              {/* Created time */}
              <div className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                {new Date(note.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}