import { createTheme } from "@mui/material/styles";

const muiTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#d4af37",
      contrastText: "#111111",
    },
    secondary: {
      main: "#b8942e",
    },
    background: {
      default: "#101010",
      paper: "#1b1b1b",
    },
    text: {
      primary: "#f5f5f5",
      secondary: "#bdbdbd",
    },
    divider: "#383838",
    success: {
      main: "#66bb6a",
    },
    error: {
      main: "#ef5350",
    },
  },
  typography: {
    fontFamily: '"Roboto", "Arial", sans-serif',
    h1: {
      fontWeight: 800,
    },
    h2: {
      fontWeight: 800,
    },
    h3: {
      fontWeight: 700,
    },
    button: {
      fontWeight: 700,
      textTransform: "none",
    },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: "9px 18px",
        },
        containedPrimary: {
          color: "#111111",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: "1px solid #303030",
          backgroundImage: "none",
        },
      },
    },
  },
});

export default muiTheme;