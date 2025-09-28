import * as React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { createTheme, ThemeProvider, CssBaseline } from "@mui/material";
import CordeiroTeam from "./pages/CordeiroTeam";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#00C2A8" },         // Eagle Teal
    secondary: { main: "#FF6B00" },       // Burnt Orange (CTAs)
    background: { default: "#0B0F13", paper: "#10161B" },
    text: { primary: "#E6E9ED", secondary: "#8A96A3" },
  },
  typography: {
    fontFamily: ["Inter", "Poppins", "Segoe UI", "Roboto", "Arial", "sans-serif"].join(","),
    h1: { fontWeight: 900, letterSpacing: -0.5 },
    h2: { fontWeight: 900, letterSpacing: -0.5 },
    h3: { fontWeight: 800 },
    h4: { fontWeight: 800 },
    button: { textTransform: "none", fontWeight: 800 },
  },
  shape: { borderRadius: 14 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { paddingInline: 18, paddingBlock: 12 },
        containedPrimary: { boxShadow: "0 8px 24px rgba(0, 194, 168, .25)" },
        containedSecondary: { boxShadow: "0 8px 24px rgba(255, 107, 0, .25)" },
      },
    },
    MuiPaper: {
      styleOverrides: { root: { backgroundImage: "none" } },
    },
  },
});

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Routes>
        <Route path="/" element={<CordeiroTeam />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ThemeProvider>
  );
}
