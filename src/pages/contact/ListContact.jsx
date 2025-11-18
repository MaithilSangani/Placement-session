import React, { useEffect, useState } from "react";
import api from "../../api/axios";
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

function ListContact() {
  const [data, setData] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]); // MUST be array
  const [snack, setSnack] = useState({ open: false, message: "" });
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const fetchContacts = async () => {
    setLoading(true);
    try {
      const res = await api.get("/contact/all?perPage=10000000", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setData(res.data.data || []);
    } catch (err) {
      setSnack({ open: true, message: "Failed to load contacts" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleCloseSnack = () => setSnack({ ...snack, open: false });

  const handleSelectionChange = (s) => {
    let ids = [];
    if (Array.isArray(s)) ids = s;
    else if (s?.ids instanceof Set) ids = Array.from(s.ids);
    setSelectedIds(ids);
  };

  const columns = [
    { field: "display_name", headerName: "Name", flex: 1 },
    { field: "given_name", headerName: "First Name", flex: 1 },
    { field: "family_name", headerName: "Last Name", flex: 1 },
    { field: "job_title", headerName: "Job Title", flex: 1 },
    { field: "notes", headerName: "Notes", flex: 1 },
    {
      field: "phones",
      headerName: "Phone Number",
      width: 200,
      valueGetter: (value) => value?.[0]?.phone_number || "No number",
    },
  ];

  const handleDeleteSelected = async () => {
    if (!selectedIds.length) return;

    setLoading(true);

    try {
      await Promise.all(
        selectedIds.map((id) =>
          api.delete(`/contact/${id}`, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          })
        )
      );

      setSnack({ open: true, message: "Selected contacts deleted" });
      fetchContacts();
    } catch {
      setSnack({ open: true, message: "Delete failed" });
    } finally {
      setLoading(false);
      setSelectedIds([]);
    }
  };

  const handleDeleteAll = async () => {
    if (!data.length) return;

    if (!window.confirm("Delete all contacts permanently?")) return;

    setLoading(true);

    try {
      await Promise.all(
        data.map((item) =>
          api.delete(`/contact/${item.id}`, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          })
        )
      );

      setSnack({ open: true, message: "All contacts deleted" });
      fetchContacts();
    } catch {
      setSnack({ open: true, message: "Delete all failed" });
    } finally {
      setLoading(false);
      setSelectedIds([]);
    }
  };

  const handleEdit = () => {
    if (selectedIds.length === 1) {
      // selectedIds is an array of row ids (strings or numbers)
      navigate(`/contact/edit/${selectedIds[0]}`);
    }
  };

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
            Contact Manager
          </Typography>
          <Typography variant="subtitle1" sx={{ opacity: 0.9 }}>
            View, edit, and manage your contacts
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
              onClick={() => navigate("/contact/add")}
              sx={{
                background: "linear-gradient(135deg, #2575fc, #6a11cb)",
              }}
            >
              Add Contact
            </Button>
          </Box>

          <Divider sx={{ mb: 2 }} />

          {/* DATA GRID */}
          <div style={{ height: 550, width: "100%" }}>
            <DataGrid
              rows={data}
              columns={columns}
              getRowId={(r) => r.id}
              checkboxSelection
              onRowSelectionModelChange={handleSelectionChange}
              loading={loading}
              pageSizeOptions={[10, 25, 100]}
              initialState={{
                pagination: {
                  paginationModel: { page: 0, pageSize: 10 },
                },
              }}
              sx={{
                border: "none",
                fontSize: "0.95rem",
                "& .MuiDataGrid-columnHeaders": {
                  background: "#eef2f7",
                  fontWeight: 600,
                },
              }}
            />
          </div>
        </Paper>
      </Container>

      <Snackbar
        open={snack.open}
        autoHideDuration={2000}
        onClose={handleCloseSnack}
        message={snack.message}
      />
    </Box>
  );
}

export default ListContact;
