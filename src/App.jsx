import { useState } from "react";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

// Import new layout and pages
import MainLayout from "./pages/MainLayout"; // Replaces ProtectedRoute
import HomePage from "./pages/Homepage";
import LoginPage from "./pages/auth/LoginPage";
import SignupPage from "./pages/auth/SignupPage";
import ListContact from "./pages/contact/ListContact";
import AddContact from "./pages/contact/AddContact";
import AboutPage from "./pages/about/Aboutpage";

// Import new Student/Faculty pages
import ListStudent from "./pages/student/ListStudent";
import AddStudent from "./pages/student/AddStudent";
import ListFaculty from "./pages/faculty/ListFaculty";
import AddFaculty from "./pages/faculty/AddFaculty";

import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />}></Route>
        <Route path="/register" element={<SignupPage />}></Route>

        {/*  Protected Routes wrapped by MainLayout */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />

          {/* Contact Routes */}
          <Route path="/contacts" element={<ListContact />} />
          <Route path="/contact/add" element={<AddContact />} />
          <Route path="/contact/edit/:id" element={<AddContact />} />

          {/*  Student Routes */}
          <Route path="/students" element={<ListStudent />} />
          <Route path="/student/add" element={<AddStudent />} />
          <Route path="/student/edit/:id" element={<AddStudent />} />

          {/* Faculty Routes */}
          <Route path="/faculty" element={<ListFaculty />} />
          <Route path="/faculty/add" element={<AddFaculty />} />
          <Route path="/faculty/edit/:id" element={<AddFaculty />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;