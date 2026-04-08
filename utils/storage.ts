export interface Note {
  id: string;
  dateRange: {
    start: string;
    end: string;
  };
  content: string;
  createdAt: string;
}

const STORAGE_KEY = "calendar_notes";

/**
 * Get all notes from localStorage
 */
export const getNotes = (): Note[] => {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error reading notes:", error);
    return [];
  }
};

/**
 * Save a new note
 */
export const saveNote = (note: Omit<Note, "id" | "createdAt">): Note => {
  const newNote: Note = {
    ...note,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  const notes = getNotes();
  notes.push(newNote);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  return newNote;
};

/**
 * Delete a note by ID
 */
export const deleteNote = (id: string): void => {
  const notes = getNotes();
  const filtered = notes.filter((note) => note.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

/**
 * Get notes for a specific date range
 */
export const getNotesForRange = (start: Date, end: Date): Note[] => {
  const notes = getNotes();
  return notes.filter((note) => {
    const noteStart = new Date(note.dateRange.start);
    const noteEnd = new Date(note.dateRange.end);
    return noteStart <= end && noteEnd >= start;
  });
};