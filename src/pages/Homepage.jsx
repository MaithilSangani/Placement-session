import React from "react";
import { Box, Typography, Button, Container } from "@mui/material";

export default function HomePage() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(135deg, #2a3b82ff, #2e75d7ff, #51d4f1ff)",
      }}
    >
      {/* Floating Glow Orbs */}
      <Box
        sx={{
          position: "absolute",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "rgba(255, 0, 150, 0.45)",
          filter: "blur(120px)",
          top: "10%",
          left: "5%",
          animation: "float 6s ease-in-out infinite",
        }}
      />

      <Box
        sx={{
          position: "absolute",
          width: 350,
          height: 350,
          borderRadius: "50%",
          background: "rgba(0, 200, 255, 0.45)",
          filter: "blur(130px)",
          bottom: "8%",
          right: "8%",
          animation: "float 7s ease-in-out infinite reverse",
        }}
      />

      {/* Glass Card */}
      <Container maxWidth="sm">
        <Box
          sx={{
            backdropFilter: "blur(14px)",
            background: "rgba(255, 255, 255, 0.12)",
            borderRadius: "25px",
            padding: "60px 40px",
            textAlign: "center",
            border: "1px solid rgba(255,255,255,0.25)",
            boxShadow: "0 25px 60px rgba(0,0,0,0.3)",
            transform: "translateY(0px)",
            transition: "0.4s",
            "&:hover": {
              transform: "translateY(-8px)",
              boxShadow: "0 35px 80px rgba(0,0,0,0.35)",
            },
          }}
        >
          <Typography
            variant="h2"
            sx={{
              fontWeight: 900,
              background:
                "linear-gradient(90deg, #ff9a9e, #fad0c4, #fad0c4, #ff9a9e)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              mb: 2,
              textShadow: "0 4px 10px rgba(255,255,255,0.15)",
            }}
          >
            Welcome ✨
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: "rgba(255,255,255,0.95)",
              lineHeight: 1.7,
              fontWeight: 300,
              mb: 4,
            }}
          >
            Experience a stunning UI crafted with <strong>Glassmorphism</strong>,
            premium gradients, soft glows, and modern Material UI design.
          </Typography>

          <Button
            variant="contained"
            size="large"
            sx={{
              px: 6,
              py: 1.8,
              fontSize: "1.1rem",
              borderRadius: "40px",
              background:
                "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              boxShadow: "0 6px 25px rgba(95,0,200,0.5)",
              textTransform: "none",
              fontWeight: 700,
              "&:hover": {
                background:
                  "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                boxShadow: "0 8px 30px rgba(95,0,200,0.65)",
              },
            }}
          >
            Explore Now
          </Button>
        </Box>
      </Container>

      {/* Keyframes */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-25px); }
          100% { transform: translateY(0px); }
        }
      `}</style>
    </Box>
  );
}
