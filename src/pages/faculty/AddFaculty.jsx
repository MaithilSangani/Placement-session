import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Grid,
  Paper,
  Stack,
} from "@mui/material";
import * as yup from "yup";
// ⭐ No more axios import
import { useNavigate, useParams } from "react-router-dom";

// ⭐ Define the base URL
const MOCK_API_URL = "https://66a9bf9e613eced4eba61459.mockapi.io";

const validationSchema = yup.object({
  faculty_name: yup.string().required("Faculty name is required"),
  email: yup.string().email("Enter a valid email").required("Email is required"),
  department: yup.string().required("Department is required"),
});

export default function AddFaculty() {
  const [data, setData] = useState({
    faculty_name: "",
    email: "",
    department: "",
    position: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  // Fetch existing faculty for edit mode
  useEffect(() => {
    if (!id) return;
    setLoading(true);

    // ⭐ Use fetch to get data for editing
    fetch(`${MOCK_API_URL}/faculty/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch faculty");
        }
        return res.json();
      })
      .then((faculty) => {
        setData({
          faculty_name: faculty.faculty_name || "",
          email: faculty.email || "",
          department: faculty.department || "",
          position: faculty.position || "",
        });
      })
      .catch((err) => console.error("Failed to fetch faculty:", err))
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => {
    setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  // Submit handler
  const handleSave = async () => {
    setErrors({});
    try {
      await validationSchema.validate(data, { abortEarly: false });
    } catch (validationErr) {
      const parsed = {};
      if (validationErr.inner && validationErr.inner.length) {
        for (const err of validationErr.inner) parsed[err.path] = err.message;
      }
      setErrors(parsed);
      return;
    }

    setLoading(true);
    try {
      // ⭐ Determine URL and Method
      const isEdit = Boolean(id);
      const url = isEdit
        ? `${MOCK_API_URL}/faculty/${id}`
        : `${MOCK_API_URL}/faculty`;
        
      const method = isEdit ? "PUT" : "POST";

      // ⭐ Use fetch with options for POST/PUT
      const response = await fetch(url, {
        method: method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to save faculty");
      }

      navigate("/faculty");
    } catch (err) {
      console.error("Save failed:", err);
      setErrors({ _server: "Failed to save faculty. Try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 800, mx: "auto", mt: 6, mb: 6, px: 2 }}>
      <Paper elevation={8} sx={{ p: { xs: 2, md: 4 }, borderRadius: 3 }}>
        <Stack spacing={3}>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            {id ? "Edit Faculty" : "Add New Faculty"}
          </Typography>

          {errors._server && (
            <Typography color="error" variant="body2">
              {errors._server}
            </Typography>
          )}

          <Grid container spacing={2}>
            {/* ... (Form fields remain unchanged) ... */}
            <Grid item xs={12} md={6}>
              <TextField
                label="Faculty Name"
                name="faculty_name"
                fullWidth
                value={data.faculty_name}
                onChange={handleChange}
                error={Boolean(errors.faculty_name)}
                helperText={errors.faculty_name}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                label="Email"
                name="email"
                fullWidth
                value={data.email}
                onChange={handleChange}
                error={Boolean(errors.email)}
                helperText={errors.email}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                label="Department"
                name="department"
                fullWidth
                value={data.department}
                onChange={handleChange}
                error={Boolean(errors.department)}
                helperText={errors.department}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                label="Position"
                name="position"
                fullWidth
                value={data.position}
                onChange={handleChange}
              />
            </Grid>
          </Grid>

          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1, mt: 2 }}>
            <Button variant="outlined" onClick={() => navigate("/faculty")} disabled={loading}>
              Cancel
            </Button>
            <Button variant="contained" onClick={handleSave} disabled={loading}>
              {id ? "Update Faculty" : "Create Faculty"}
            </Button>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
}