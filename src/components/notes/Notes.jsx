
import { Box } from "@mui/material";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

import { styled } from "@mui/material/styles";

import Form from "./Form";
import Note from "./Note";
import EmptyNotes from "./EmptyNotes";

import { useDispatch, useSelector } from "react-redux";
import { reorderNotes } from "../../redux/notesSlice";

const DrawerHeader = styled("div")(({ theme }) => ({
  ...theme.mixins.toolbar,
}));

const Notes = () => {
  const dispatch = useDispatch();

  const notes = useSelector((state) => state.notes.notes);

  // Remove duplicate notes
  const uniqueNotes = Array.from(
    new Map(notes.map((note) => [note.id, note])).values()
  );

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const items = Array.from(uniqueNotes);

    const [reorderedItem] = items.splice(result.source.index, 1);

    items.splice(result.destination.index, 0, reorderedItem);

    dispatch(reorderNotes(items));
  };

  return (
    <Box sx={{ display: "flex", width: "100%" }}>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: "100%",
        }}
      >
        <DrawerHeader />

        <Box
  sx={{
    width: "100%",
    display: "flex",
    justifyContent: "center",
    mb: 3,
  }}
>
  <Form />
</Box>

        {uniqueNotes.length > 0 ? (
          <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="notes">
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "16px",
                    marginTop: "16px",
                  }}
                >
                  {uniqueNotes.map((note, index) => (
                    <Draggable
                      key={String(note.id)}
                      draggableId={String(note.id)}
                      index={index}
                    >
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          style={provided.draggableProps.style}
                        >
                          <Note note={note} />
                        </div>
                      )}
                    </Draggable>
                  ))}

                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        ) : (
          <EmptyNotes />
        )}
      </Box>
    </Box>
  );
};

export default Notes;
