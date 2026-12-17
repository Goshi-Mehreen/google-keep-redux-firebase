
import * as React from "react";
import { styled } from "@mui/material/styles";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
} from "@mui/material";

import { Menu } from "@mui/icons-material";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

import { auth } from "../firebase";
import logo from "../assets/google-Keep.png";

const Header = styled(AppBar)`
  z-index: 1201;
  background-color: #fff;
  height: 70px;
  box-shadow: inset 0 -1px 0 0 #dadce0;
  position: fixed;
`;

const Heading = styled(Typography)`
  color: #5f6368;
  font-size: 24px;
  margin-left: 15px;
`;

const HeaderBar = ({ open, handleDrawer }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/welcome");
    } catch (error) {
      console.log("Logout error:", error.message);
    }
  };

  return (
    <Header open={open}>
      <Toolbar sx={{ minHeight: "70px !important" }}>
        <IconButton
          onClick={handleDrawer}
          edge="start"
          sx={{ marginRight: "20px" }}
        >
          <Menu />
        </IconButton>

        <img
          src={logo}
          alt="Logo"
          style={{
            width: "40px",
            height: "40px",
            marginRight: "10px",
          }}
        />

        <Heading>Keep</Heading>

        <div style={{ marginLeft: "auto" }}>
          <Button
            variant="contained"
            onClick={handleLogout}
            sx={{
              backgroundColor: "#facc15",
              color: "#1f2937",
              fontWeight: 600,
              textTransform: "none",
              borderRadius: "8px",
              boxShadow: "none",
              "&:hover": {
                backgroundColor: "#eab308",
                boxShadow: "none",
              },
            }}
          >
            Logout
          </Button>
        </div>
      </Toolbar>
    </Header>
  );
};

export default HeaderBar;
