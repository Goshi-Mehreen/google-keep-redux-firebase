
import { Box, TextField, ClickAwayListener } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { v4 as uuid } from "uuid";

import { addNote } from "../../redux/notesSlice";
import { addNoteToFirestore } from "../services/notesService";

const Container = styled(Box)`
  display: flex;
  flex-direction: column;
  width: 600px;
  max-width: 100%;
  box-shadow:
    0 1px 2px 0 rgb(60 64 67 / 30%),
    0 2px 6px 2px rgb(60 64 67 / 15%);
  padding: 10px 15px;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
  margin: auto;
  min-height: 30px;
`;

const note = {
  id: "",
  heading: "",
  text: "",
};

const Form = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const [showTextField, setShowTextField] = useState(false);
  const [addNoteState, setAddNoteState] = useState({
    ...note,
    id: uuid(),
  });

  const containerRef = useRef(null);

  const onTextAreaClick = () => {
    setShowTextField(true);

    if (containerRef.current) {
      containerRef.current.style.minHeight = "70px";
    }
  };

  const handleClickAway = async () => {
    if (!addNoteState.heading.trim() && !addNoteState.text.trim()) {
      setShowTextField(false);
      setAddNoteState({ ...note, id: uuid() });

      if (containerRef.current) {
        containerRef.current.style.minHeight = "30px";
      }
      return;
    }

    try {
      const noteId = await addNoteToFirestore(user.uid, addNoteState);

      dispatch(
        addNote({
          ...addNoteState,
          id: noteId,
        })
      );

      setAddNoteState({ ...note, id: uuid() });
      setShowTextField(false);

      if (containerRef.current) {
        containerRef.current.style.minHeight = "30px";
      }
    } catch (error) {
      console.error("Note save error:", error);
      alert("Note save nahi hua!");
    }
  };

  const onTextChange = (e) => {
    setAddNoteState({
      ...addNoteState,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <ClickAwayListener onClickAway={handleClickAway}>
      <Container ref={containerRef}>
        {showTextField && (
          <TextField
            placeholder="Title"
            variant="standard"
            slotProps={{
              input: { disableUnderline: true },
            }}
            style={{ marginBottom: "10px" }}
            onChange={onTextChange}
            name="heading"
            value={addNoteState.heading}
          />
        )}

        <TextField
          placeholder="Take a note...."
          multiline
          maxRows={Infinity}
          variant="standard"
          slotProps={{
            input: { disableUnderline: true },
          }}
          style={{ marginBottom: "10px" }}
          onClick={onTextAreaClick}
          onChange={onTextChange}
          name="text"
          value={addNoteState.text}
        />
      </Container>
    </ClickAwayListener>
  );
};

export default Form;
