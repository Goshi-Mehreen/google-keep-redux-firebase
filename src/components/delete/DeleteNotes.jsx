import { Box, Grid } from "@mui/material";
import { styled } from "@mui/material/styles";

import DeleteNote from "./DeleteNote";

import { useSelector } from "react-redux";

const DrawerHeader = styled("div")(({ theme }) => ({
  ...theme.mixins.toolbar,
}));

const DeleteNotes = () => {
  const deleteNotes = useSelector((state) => state.notes.deleteNotes);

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

        <Grid container sx={{ marginTop: 2 }}>
          {deleteNotes.map((deleteNote) => (
            <Grid key={deleteNote.id}>
              <DeleteNote deleteNote={deleteNote} />
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default DeleteNotes;
