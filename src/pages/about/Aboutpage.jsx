import React from "react";
import { Box, Container, Paper, Typography, Divider } from "@mui/material";

function About() {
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
            About Us
          </Typography>
          <Typography variant="subtitle1" sx={{ opacity: 0.9 }}>
            Learn more about our mission, vision, and purpose
          </Typography>
        </Paper>

        {/* MAIN CONTENT */}
        <Paper
          elevation={3}
          sx={{
            p: 4,
            borderRadius: "12px",
            background: "#fff",
          }}
        >
          <Typography variant="h5" fontWeight={700} sx={{ mb: 2 }}>
            Who We Are
          </Typography>
          <Typography sx={{ mb: 3, fontSize: "1.05rem", lineHeight: 1.7 }}>
            We are a dedicated team building modern and user-friendly software
            solutions. Our goal is to create platforms that help users manage
            data efficiently, intuitively, and securely. We believe in
            simplicity, clean UI, and strong performance.
          </Typography>

          <Divider sx={{ my: 3 }} />

          <Typography variant="h5" fontWeight={700} sx={{ mb: 2 }}>
            Our Mission
          </Typography>
          <Typography sx={{ mb: 3, fontSize: "1.05rem", lineHeight: 1.7 }}>
            Our mission is to empower students, institutions, and organizations
            with powerful, easy-to-use management tools. We focus on providing
            seamless integration, accessible UI, and reliable backend support.
          </Typography>

          <Divider sx={{ my: 3 }} />

          <Typography variant="h5" fontWeight={700} sx={{ mb: 2 }}>
            What We Provide
          </Typography>

          <Typography sx={{ mb: 1, fontSize: "1.05rem" }}>
            • Clean and modern UI using Material-UI  
          </Typography>
          <Typography sx={{ mb: 1, fontSize: "1.05rem" }}>
            • Fast and secure API integrations  
          </Typography>
          <Typography sx={{ mb: 1, fontSize: "1.05rem" }}>
            • Student and Contact management systems  
          </Typography>
          <Typography sx={{ mb: 1, fontSize: "1.05rem" }}>
            • Fully responsive dashboard layouts  
          </Typography>
          <Typography sx={{ mb: 1, fontSize: "1.05rem" }}>
            • Smooth user experience and workflow  
          </Typography>

          <Divider sx={{ my: 3 }} />

          <Typography variant="h5" fontWeight={700} sx={{ mb: 2 }}>
            Contact Us
          </Typography>
          <Typography sx={{ fontSize: "1.05rem", lineHeight: 1.7 }}>
            Have questions, suggestions, or need support?  
            Feel free to reach out to us anytime.  
            We’d be happy to help!
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}

export default About;
