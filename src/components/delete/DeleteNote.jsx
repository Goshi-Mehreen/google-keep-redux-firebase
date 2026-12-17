import { Card, CardContent, CardActions, Typography } from "@mui/material";

import { styled } from "@mui/material/styles";

import {
  RestoreFromTrashOutlined as Restore,
  DeleteForeverOutlined as Delete,
} from "@mui/icons-material";

import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { restoreDeletedNote, deleteForever } from "../../redux/notesSlice";
import { useSelector } from "react-redux";

import {
  restoreNoteInFirestore,
  deleteForeverFromFirestore,
} from "../services/notesService";

const StyledCard = styled(Card)`
  width: 240px;
  margin: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border: 1px solid #e0e0e0;
  border-radius: 8px;
`;

const DeleteNote = ({ deleteNote }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  

  const removeNote = async () => {
  try {
    await deleteForeverFromFirestore(user.uid, deleteNote.id);

    dispatch(deleteForever(deleteNote));
  } catch (error) {
    console.log("Delete error:", error.message);
    alert("Note permanently delete !");
  }
};

const restoreNote = async () => {
  try {
    await restoreNoteInFirestore(user.uid, deleteNote.id);

    dispatch(
      restoreDeletedNote({
        ...deleteNote,
        isDeleted: false,
        isArchived: false,
      })
    );

    navigate("/");
  } catch (error) {
    console.log("Restore error:", error.message);
    alert("Note restore note  ");
  }
};
  
  return (
    <StyledCard>
      <CardContent>
        <Typography>{deleteNote.heading}</Typography>
        <Typography>{deleteNote.text}</Typography>
      </CardContent>

      <CardActions>
        <Delete fontSize="small" onClick={removeNote} />

        <Restore fontSize="small" onClick={restoreNote} />
      </CardActions>
    </StyledCard>
  );
};

export default DeleteNote;
