import React from "react";
import { Box } from "@mui/material";
import { Routes, Route } from "react-router-dom";

import SwipeDrawer from "./SwipeDrawer";
import Notes from "./notes/Notes";
import DeleteNotes from "./delete/DeleteNotes";
import Archives from "./archives/Archives";

const Home = () => {
  return (
    <Box sx={{ display: "flex", width: "100%" }}>
      <SwipeDrawer />

      <Routes>
        <Route path="/" element={<Notes />} />
        <Route path="/archive" element={<Archives />} />
        <Route path="/delete" element={<DeleteNotes />} />
      </Routes>
    </Box>
  );
};

export default Home;
