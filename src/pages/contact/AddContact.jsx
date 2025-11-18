import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  TextField,
  Typography,
  IconButton,
  Grid,
  Paper,
  MenuItem,
  Switch,
  FormControlLabel,
  Stack,
} from "@mui/material";
import { Add, Delete, Phone, Email } from "@mui/icons-material";
import * as yup from "yup";
import api from "../../api/axios";
import { useNavigate, useParams } from "react-router-dom";

export default function AddContact() {
  const [data, setData] = useState({
    display_name: "",
    given_name: "",
    family_name: "",
    company: "",
    job_title: "",
    notes: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const [phones, setPhones] = useState([
    { phone_number: "", phone_type: "Office", is_primary: true },
  ]);

  const [emails, setEmails] = useState([
    { email: "", email_type: "Office", is_primary: true },
  ]);

  const phoneTypes = ["Office", "Home", "Personal", "Other"];
  const emailTypes = ["Office", "Home", "Personal", "Other"];

  const { id } = useParams();
  const navigate = useNavigate();

  const validationSchema = yup.object({
    display_name: yup.string().required("Display name is required"),
    given_name: yup.string().required("Given name is required"),
  });

  // Load Contact for Editing
  useEffect(() => {
    if (!id) return;

    setLoading(true);
    api
      .get(`/contact/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        const c = res.data?.data?.[0] || {};

        setData({
          display_name: c.display_name || "",
          given_name: c.given_name || "",
          family_name: c.family_name || "",
          company: c.company || "",
          job_title: c.job_title || "",
          notes: c.notes || "",
        });

        setPhones(c.phones?.length ? c.phones : phones);
        setEmails(c.emails?.length ? c.emails : emails);
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) =>
    setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const addPhone = () =>
    setPhones((prev) => [
      ...prev,
      { phone_number: "", phone_type: "Personal", is_primary: false },
    ]);

  const updatePhone = (i, patch) =>
    setPhones((prev) => prev.map((p, idx) => (idx === i ? { ...p, ...patch } : p)));

  const removePhone = (i) =>
    setPhones((prev) => prev.filter((_, idx) => idx !== i));

  const addEmail = () =>
    setEmails((prev) => [
      ...prev,
      { email: "", email_type: "Personal", is_primary: false },
    ]);

  const updateEmail = (i, patch) =>
    setEmails((prev) => prev.map((e, idx) => (idx === i ? { ...e, ...patch } : e)));

  const removeEmail = (i) =>
    setEmails((prev) => prev.filter((_, idx) => idx !== i));

  const handleSave = async () => {
    setErrors({});
    try {
      await validationSchema.validate(data, { abortEarly: false });
    } catch (err) {
      const e = {};
      err.inner.forEach((x) => (e[x.path] = x.message));
      setErrors(e);
      return;
    }

    const payload = { ...data, phones, emails };

    setLoading(true);
    try {
      if (id) {
        await api.put(`/contact/update/${id}`, payload, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
      } else {
        await api.post("/contact/create", payload, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
      }

      navigate("/contacts");
    } catch (err) {
      setErrors({
        _server:
          err?.response?.data?.message ||
          "Failed to save. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  // ---------------------------------------------------------
  return (
    <Box sx={{ minHeight: "100vh", background: "#f6f7fb", py: 5, px: 2 }}>
      <Paper elevation={3} sx={{ maxWidth: 1100, mx: "auto", borderRadius: 4 }}>
        
        {/* HEADER BAR */}
        <Box
          sx={{
            p: 3,
            background: "linear-gradient(135deg, #6a11cb, #2575fc)",
            color: "white",
          }}
        >
          <Typography variant="h4" fontWeight={700}>
            {id ? "Edit Contact" : "Add Contact"}
          </Typography>
          <Typography sx={{ opacity: 0.9 }}>
            Manage personal & professional details
          </Typography>
        </Box>

        {/* FORM BODY */}
        <Box sx={{ p: { xs: 2, md: 4 } }}>

          {errors._server && (
            <Typography color="error" sx={{ mb: 2 }}>
              {errors._server}
            </Typography>
          )}

          {/* BASIC DETAILS */}
          <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
            Basic Details
          </Typography>
          <Card sx={{ p: 3, borderRadius: 3, mb: 3 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Display Name"
                  name="display_name"
                  value={data.display_name}
                  onChange={handleChange}
                  error={!!errors.display_name}
                  helperText={errors.display_name}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Given Name"
                  name="given_name"
                  value={data.given_name}
                  onChange={handleChange}
                  error={!!errors.given_name}
                  helperText={errors.given_name}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Family Name"
                  name="family_name"
                  value={data.family_name}
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Company"
                  name="company"
                  value={data.company}
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Job Title"
                  name="job_title"
                  value={data.job_title}
                  onChange={handleChange}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Notes"
                  name="notes"
                  multiline
                  rows={3}
                  value={data.notes}
                  onChange={handleChange}
                />
              </Grid>
            </Grid>
          </Card>

          {/* PHONES */}
          <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
            Phone Numbers
          </Typography>

          <Card sx={{ p: 3, borderRadius: 3, mb: 3 }}>
            <Button startIcon={<Add />} onClick={addPhone} variant="outlined">
              Add Phone
            </Button>

            <Stack spacing={2} sx={{ mt: 2 }}>
              {phones.map((ph, idx) => (
                <Card key={idx} sx={{ p: 2 }}>
                  <Grid container spacing={2} alignItems="center">
                    <Grid item xs={12} md={5}>
                      <TextField
                        fullWidth
                        label="Phone Number"
                        value={ph.phone_number}
                        onChange={(e) =>
                          updatePhone(idx, { phone_number: e.target.value })
                        }
                        InputProps={{
                          startAdornment: <Phone sx={{ mr: 1 }} />,
                        }}
                      />
                    </Grid>

                    <Grid item xs={12} md={4}>
                      <TextField
                        fullWidth
                        select
                        label="Type"
                        value={ph.phone_type}
                        onChange={(e) =>
                          updatePhone(idx, { phone_type: e.target.value })
                        }
                      >
                        {phoneTypes.map((t) => (
                          <MenuItem key={t} value={t}>
                            {t}
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>

                    <Grid item xs={8} md={2}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={ph.is_primary}
                            onChange={(e) =>
                              updatePhone(idx, { is_primary: e.target.checked })
                            }
                          />
                        }
                        label="Primary"
                      />
                    </Grid>

                    <Grid item xs={4} md={1} sx={{ textAlign: "right" }}>
                      <IconButton color="error" onClick={() => removePhone(idx)}>
                        <Delete />
                      </IconButton>
                    </Grid>
                  </Grid>
                </Card>
              ))}
            </Stack>
          </Card>

          {/* EMAILS */}
          <Typography variant="h6" sx={{ mb: 1, fontWeight: 600 }}>
            Email Addresses
          </Typography>

          <Card sx={{ p: 3, borderRadius: 3, mb: 4 }}>
            <Button startIcon={<Add />} onClick={addEmail} variant="outlined">
              Add Email
            </Button>

            <Stack spacing={2} sx={{ mt: 2 }}>
              {emails.map((em, idx) => (
                <Card key={idx} sx={{ p: 2 }}>
                  <Grid container spacing={2} alignItems="center">
                    <Grid item xs={12} md={5}>
                      <TextField
                        fullWidth
                        label="Email"
                        value={em.email}
                        onChange={(e) =>
                          updateEmail(idx, { email: e.target.value })
                        }
                        InputProps={{
                          startAdornment: <Email sx={{ mr: 1 }} />,
                        }}
                      />
                    </Grid>

                    <Grid item xs={12} md={4}>
                      <TextField
                        fullWidth
                        select
                        label="Type"
                        value={em.email_type}
                        onChange={(e) =>
                          updateEmail(idx, { email_type: e.target.value })
                        }
                      >
                        {emailTypes.map((t) => (
                          <MenuItem key={t} value={t}>
                            {t}
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>

                    <Grid item xs={8} md={2}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={em.is_primary}
                            onChange={(e) =>
                              updateEmail(idx, { is_primary: e.target.checked })
                            }
                          />
                        }
                        label="Primary"
                      />
                    </Grid>

                    <Grid item xs={4} md={1} sx={{ textAlign: "right" }}>
                      <IconButton color="error" onClick={() => removeEmail(idx)}>
                        <Delete />
                      </IconButton>
                    </Grid>
                  </Grid>
                </Card>
              ))}
            </Stack>
          </Card>

          {/* BUTTONS */}
          <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
            <Button variant="outlined" onClick={() => navigate("/contacts")}>
              Cancel
            </Button>

            <Button
              variant="contained"
              onClick={handleSave}
              disabled={loading}
              sx={{
                px: 4,
                py: 1.2,
                fontSize: "1rem",
                fontWeight: 600,
                background: "linear-gradient(135deg,#2575fc,#6a11cb)",
              }}
            >
              {id ? "Update" : "Create"}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
