// src/pages/ListStudent.jsx
import React, { useEffect, useState } from "react";
import {
  Button,
  Paper,
  Snackbar,
  Box,
  Typography,
  Container,
  Divider,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { useNavigate } from "react-router-dom";

const MOCK_API_URL = "https://66a9bf9e613eced4eba61459.mockapi.io";

function ListStudent() {
  const [data, setData] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [snack, setSnack] = useState({ open: false, message: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${MOCK_API_URL}/student`);
      const jsonData = await response.json();
      setData(jsonData || []);
    } catch {
      setSnack({ open: true, message: "Failed to load students" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSelectionChange = (s) => {
    // s can be an array (v6) or other forms in different MUI versions
    if (!s) return setSelectedIds([]);
    if (Array.isArray(s)) {
      setSelectedIds(s);
    } else if (s?.ids instanceof Set) {
      setSelectedIds(Array.from(s.ids));
    } else {
      // fallback: try to coerce to array
      setSelectedIds(Array.isArray(s) ? s : [s]);
    }
  };

  const handleCloseSnack = () => setSnack({ ...snack, open: false });

  const handleDeleteSelected = async () => {
    if (!selectedIds.length) return;
    setLoading(true);
    try {
      await Promise.all(
        selectedIds.map((id) =>
          fetch(`${MOCK_API_URL}/student/${id}`, { method: "DELETE" })
        )
      );
      setSnack({ open: true, message: "Selected deleted" });
      fetchStudents();
      setSelectedIds([]);
    } catch {
      setSnack({ open: true, message: "Delete failed" });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAll = async () => {
    if (!data.length) return;
    if (!window.confirm("Delete ALL students?")) return;
    setLoading(true);
    try {
      await Promise.all(
        data.map((row) =>
          fetch(`${MOCK_API_URL}/student/${row.id}`, { method: "DELETE" })
        )
      );
      setSnack({ open: true, message: "All deleted" });
      fetchStudents();
      setSelectedIds([]);
    } catch {
      setSnack({ open: true, message: "Delete all failed" });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    if (selectedIds.length === 1) {
      navigate(`/student/edit/${selectedIds[0]}`);
    }
  };

  const columns = [
    { field: "student_name", headerName: "Name", flex: 1 },
    { field: "major", headerName: "Major", flex: 1 },
    { field: "email", headerName: "Email", flex: 1 },
    { field: "enrollment_year", headerName: "Year", flex: 1 },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#f5f7fb",
        padding: "40px 0",
      }}
    >
      <Container maxWidth="lg">
        {/* HEADER */}
        <Paper
          elevation={2}
          sx={{
            mb: 3,
            p: 3,
            borderRadius: "12px",
            background: "linear-gradient(135deg, #6a11cb, #2575fc)",
            color: "#fff",
          }}
        >
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Student Manager
          </Typography>
          <Typography variant="subtitle1" sx={{ opacity: 0.9 }}>
            View, edit, and manage student records
          </Typography>
        </Paper>

        {/* MAIN CONTENT */}
        <Paper elevation={3} sx={{ p: 3, borderRadius: "12px" }}>
          <Box sx={{ mb: 2, display: "flex", gap: 2, flexWrap: "wrap" }}>
            <Button
              variant="contained"
              color="error"
              onClick={handleDeleteSelected}
              disabled={!selectedIds.length || loading}
            >
              Delete Selected ({selectedIds.length})
            </Button>

            <Button
              variant="contained"
              color="error"
              onClick={handleDeleteAll}
              disabled={!data.length || loading}
            >
              Delete All ({data.length})
            </Button>

            <Button
              variant="contained"
              color="warning"
              onClick={handleEdit}
              disabled={selectedIds.length !== 1 || loading}
            >
              Edit
            </Button>

            <Button
              variant="contained"
              onClick={() => navigate("/student/add")}
              sx={{
                background: "linear-gradient(135deg, #2575fc, #6a11cb)",
              }}
              disabled={loading}
            >
              Add Student
            </Button>
          </Box>

          <Divider sx={{ mb: 2 }} />

          {/* DATA GRID */}
          <div style={{ height: 550, width: "100%" }}>
            <DataGrid
              rows={data}
              columns={columns}
              getRowId={(row) => row.id}
              checkboxSelection
              loading={loading}
              pageSizeOptions={[10, 25, 100]}
              initialState={{
                pagination: { paginationModel: { page: 0, pageSize: 10 } },
              }}
              sx={{
                border: "none",
                fontSize: "0.95rem",
                "& .MuiDataGrid-columnHeaders": {
                  background: "#eef2f7",
                  fontWeight: 600,
                },
              }}
              onRowSelectionModelChange={(newSelection) => {
                // handle both MUI v5/v6 shapes
                if (!newSelection) {
                  setSelectedIds([]);
                } else if (Array.isArray(newSelection)) {
                  setSelectedIds(newSelection);
                } else if (newSelection?.ids instanceof Set) {
                  setSelectedIds(Array.from(newSelection.ids));
                } else {
                  setSelectedIds([newSelection]);
                }
              }}
            />
          </div>
        </Paper>
      </Container>

      {/* SNACKBAR */}
      <Snackbar
        open={snack.open}
        autoHideDuration={2000}
        onClose={handleCloseSnack}
        message={snack.message}
      />
    </Box>
  );
}

export default ListStudent;
