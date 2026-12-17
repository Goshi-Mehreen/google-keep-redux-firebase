
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";

import { styled } from "@mui/material/styles";

import {
  ArchiveOutlined as Archive,
  DeleteOutlined as Delete,
  EditOutlined as Edit,
} from "@mui/icons-material";

import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";

import {
  updateNoteInFirestore,
  deleteNoteFromFirestore,
  archiveNoteInFirestore,
} from "../services/notesService";

import {
  archiveNote,
  deleteNote,
  editNote,
} from "../../redux/notesSlice";

const StyledCard = styled(Card)({
  width: 240,
  margin: 8,
  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
  border: "1px solid #e0e0e0",
  borderRadius: 8,
});

const Note = ({ note }) => {
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);

  const [open, setOpen] = useState(false);
  const [heading, setHeading] = useState(note.heading || "");
  const [text, setText] = useState(note.text || "");

  // Edit Note
  const handleSave = async () => {
    try {
      await updateNoteInFirestore(user.uid, {
        ...note,
        heading,
        text,
      });

      dispatch(
        editNote({
          ...note,
          heading,
          text,
        })
      );

      setOpen(false);
    } catch (error) {
      console.log("Update error:", error.message);
      alert("Note update nahi hua!");
    }
  };


  // Archive Note
  const handleArchive = async () => {
    try {
      await archiveNoteInFirestore(user.uid, note.id, true);

      dispatch(
        archiveNote({
          ...note,
          isArchived: true,
        })
      );
    } catch (error) {
      console.log("Archive error:", error.message);
      alert("Note archive nahi hua!");
    }
  };

  // Delete Note
  const handleDelete = async () => {
    try {
      await deleteNoteFromFirestore(user.uid, note.id);

      dispatch(
        deleteNote({
          ...note,
          isDeleted: true,
          isArchived: false,
        })
      );
    } catch (error) {
      console.log("Delete error:", error.message);
      alert("Note delete nahi hua!");
    }
  };

  return (
    <>
      <StyledCard>
        <CardContent>
          <Typography variant="h6">
            {note.heading}
          </Typography>

          <Typography>
            {note.text}
          </Typography>
        </CardContent>

        <CardActions>
          <Edit
            fontSize="small"
            onClick={() => setOpen(true)}
            sx={{ cursor: "pointer" }}
          />

          <Archive
            fontSize="small"
            onClick={handleArchive}
            sx={{ cursor: "pointer" }}
          />

          <Delete
            fontSize="small"
            onClick={handleDelete}
            sx={{ cursor: "pointer" }}
          />
        </CardActions>
      </StyledCard>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Edit Note</DialogTitle>

        <DialogContent>
          <TextField
            fullWidth
            margin="dense"
            label="Title"
            value={heading}
            onChange={(e) => setHeading(e.target.value)}
          />

          <TextField
            fullWidth
            margin="dense"
            label="Note"
            multiline
            rows={4}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)}>
            Cancel
          </Button>

          <Button onClick={handleSave}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Note;
