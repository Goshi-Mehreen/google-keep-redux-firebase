import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { useDispatch } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";

import { auth } from "./firebase";
import { setUser, logoutUser } from "./redux/authSlice";

import Home from "./components/Home";
import Signup from "./components/auth/Signup";
import Login from "./components/auth/Login";
import Welcome from "./components/auth/Welcome";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import PublicRoute from "./components/auth/PublicRoute";

import { getNotesFromFirestore } from "./components/services/notesService";
import { setNotes } from "./redux/notesSlice";

const App = () => {
  const dispatch = useDispatch();

 useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, async (user) => {
    if (user) {
      dispatch(
        setUser({
          uid: user.uid,
          email: user.email,
        })
      );

      // Firebase se notes fetch
      const notes = await getNotesFromFirestore(user.uid);

      // Redux mein notes set
      dispatch(setNotes(notes));

    } else {
      dispatch(logoutUser());
      dispatch(setNotes([]));
    }
  });

  return () => unsubscribe();
}, [dispatch]);

  return (
    <Routes>
      <Route path="/welcome" element={<Welcome />} />
      <Route
        path="/signup"
        element={
          <PublicRoute>
            <Signup />
          </PublicRoute>
        }
      />

      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default App;
