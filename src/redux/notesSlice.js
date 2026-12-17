import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  notes: [],
  archiveNotes: [],
  deleteNotes: [],
};

const notesSlice = createSlice({
  name: "notes",
  initialState,

  reducers: {

  addNote: (state, action) => {
    state.notes.push(action.payload);
  },

 setNotes: (state, action) => {
  state.notes = action.payload.filter(
    (note) => !note.isArchived && !note.isDeleted
  );

  state.archiveNotes = action.payload.filter(
    (note) => note.isArchived && !note.isDeleted
  );

  state.deleteNotes = action.payload.filter(
    (note) => note.isDeleted
  );
},


    editNote: (state, action) => {
      const index = state.notes.findIndex(
        (note) => note.id === action.payload.id,
      );

      if (index !== -1) {
        state.notes[index] = action.payload;
      }
    },

    archiveNote: (state, action) => {
      state.notes = state.notes.filter((note) => note.id !== action.payload.id);

      state.archiveNotes.push(action.payload);
    },

    deleteNote: (state, action) => {
      state.notes = state.notes.filter((note) => note.id !== action.payload.id);

      state.deleteNotes.push(action.payload);
    },

    restoreNote: (state, action) => {
      state.deleteNotes = state.deleteNotes.filter(
        (note) => note.id !== action.payload.id,
      );

      state.notes.push(action.payload);
    },
    reorderNotes: (state, action) => {
      state.notes = action.payload;
    },
    unarchiveNote: (state, action) => {
      state.archiveNotes = state.archiveNotes.filter(
        (note) => note.id !== action.payload.id,
      );

      state.notes.unshift(action.payload);
    },

    deleteArchivedNote: (state, action) => {
      state.archiveNotes = state.archiveNotes.filter(
        (note) => note.id !== action.payload.id,
      );

      state.deleteNotes.unshift(action.payload);
    },
    restoreDeletedNote: (state, action) => {
      state.deleteNotes = state.deleteNotes.filter(
        (note) => note.id !== action.payload.id,
      );

      state.notes.unshift(action.payload);
    },

    deleteForever: (state, action) => {
      state.deleteNotes = state.deleteNotes.filter(
        (note) => note.id !== action.payload.id,
      );
    },
  },
});

export const {
  addNote,
  setNotes,
  editNote,
  archiveNote,
  deleteNote,
  restoreNote,
  reorderNotes,
  unarchiveNote,
  deleteArchivedNote,
  restoreDeletedNote,
  deleteForever,
} = notesSlice.actions;

export default notesSlice.reducer;
