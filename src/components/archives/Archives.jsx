
import { Box, Grid } from "@mui/material";
import { styled } from "@mui/material/styles";

import Archive from "./Archive";

import { useSelector } from "react-redux";

const DrawerHeader = styled("div")(({ theme }) => ({
  ...theme.mixins.toolbar,
}));

const Archives = () => {
  const archiveNotes = useSelector(
    (state) => state.notes.archiveNotes
  );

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
          {archiveNotes.map((archive) => (
            <Grid key={archive.id}>
              <Archive note={archive} />
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default Archives;
