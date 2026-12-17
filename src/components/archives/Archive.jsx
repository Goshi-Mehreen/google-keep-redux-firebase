
import {
  Card,
  CardContent,
  CardActions,
  Typography,
} from "@mui/material";

import { styled } from "@mui/material/styles";

import UnarchiveOutlined from "@mui/icons-material/UnarchiveOutlined";
import { DeleteOutlined as Delete } from "@mui/icons-material";

import { useDispatch, useSelector } from "react-redux";
import { archiveNoteInFirestore } from "../services/notesService";

import {
  unarchiveNote,
  deleteArchivedNote,
} from "../../redux/notesSlice";

const StyledCard = styled(Card)`
  width: 240px;
  margin: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border: 1px solid #e0e0e0;
  border-radius: 8px;
`;

const Archive = ({ note }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const handleUnarchive = async () => {
  try {
    await archiveNoteInFirestore(user.uid, note.id, false);

    dispatch(
      unarchiveNote({
        ...note,
        isArchived: false,
      })
    );
  } catch (error) {
    console.log("Unarchive error:", error.message);
    alert("Note unarchive!");
  }
};

  return (
    <StyledCard>
      <CardContent>
        <Typography>{note.heading}</Typography>
        <Typography>{note.text}</Typography>
      </CardContent>

      <CardActions>
        <Delete
          fontSize="small"
          onClick={() => dispatch(deleteArchivedNote(note))}
        />

        <UnarchiveOutlined
          fontSize="small"
          style={{ marginLeft: "auto" }}
          onClick={handleUnarchive}
        />
      </CardActions>
    </StyledCard>
  );
};

export default Archive;
