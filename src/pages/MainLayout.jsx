import React from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import {
  AppBar,
  Box,
  Button,
  Container,
  Toolbar,
  Typography,
} from "@mui/material";

// This component combines yourProtectedRoute logic with a main layout
export default function MainLayout() {
  const navigate = useNavigate();

  // Simple auth check - adjust as needed
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            My App
          </Typography>

          {/* Navigation Links */}
          <Button color="inherit" onClick={() => navigate("/")}>
            Home
          </Button>
          <Button color="inherit" onClick={() => navigate("/contacts")}>
            Contacts
          </Button>
          <Button color="inherit" onClick={() => navigate("/students")}>
            Students
          </Button>
          <Button color="inherit" onClick={() => navigate("/faculty")}>
            Faculty
          </Button>
          <Button color="inherit" onClick={() => navigate("/about")}>
            About
          </Button>

          {/* Logout Button */}
          <Button color="warning" variant="contained" onClick={handleLogout} sx={{ ml: 2 }}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      {/* Page content gets rendered here */}
      <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
        <Outlet />
      </Container>
    </Box>
  );
}