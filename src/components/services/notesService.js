import {
  collection,
  addDoc,
  serverTimestamp,
  getDocs,
  updateDoc,
  doc,
  deleteDoc,
} from "firebase/firestore";

import { db } from "../../firebase";

// Add new note
export const addNoteToFirestore = async (uid, note) => {
  const notesRef = collection(db, "users", uid, "notes");

  const docRef = await addDoc(notesRef, {
    ...note,
    createdAt: serverTimestamp(),
  });

  return docRef.id;
};


// Get all notes
export const getNotesFromFirestore = async (uid) => {
  const notesRef = collection(db, "users", uid, "notes");

  const snapshot = await getDocs(notesRef);

  const notes = snapshot.docs.map((doc) => {
    const data = doc.data();

    return {
      ...data,
      id: doc.id,
      createdAt: data.createdAt?.toDate
        ? data.createdAt.toDate().toISOString()
        : null,
    };
  });

  return notes;
};


export const updateNoteInFirestore = async (uid, note) => {
  const noteRef = doc(db, "users", uid, "notes", note.id);

  await updateDoc(noteRef, {
    heading: note.heading,
    text: note.text,
  });
};

export const archiveNoteInFirestore = async (uid, noteId, isArchived) => {
  const noteRef = doc(db, "users", uid, "notes", noteId);

  await updateDoc(noteRef, {
    isArchived: isArchived,
  });
};

export const deleteNoteFromFirestore = async (uid, noteId) => {
  const noteRef = doc(db, "users", uid, "notes", noteId);

  await updateDoc(noteRef, {
    isDeleted: true,
    isArchived: false,
  });
};

// Restore deleted note
export const restoreNoteInFirestore = async (uid, noteId) => {
  const noteRef = doc(db, "users", uid, "notes", noteId);

  await updateDoc(noteRef, {
    isDeleted: false,
    isArchived: false,
  });
};

// Permanently delete note
export const deleteForeverFromFirestore = async (uid, noteId) => {
  const noteRef = doc(db, "users", uid, "notes", noteId);

  await deleteDoc(noteRef);
};
