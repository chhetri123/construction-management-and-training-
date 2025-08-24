import { createTheme } from "@mui/material/styles";
import { PaletteOptions } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    blue: {
      main: string;
      light: string;
      dark: string;
      accent: string;
    };
  }
  interface PaletteOptions {
    blue?: {
      main: string;
      light: string;
      dark: string;
      accent: string;
    };
  }
}
export const dashboardTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#F88F21",
      light: "#121B24",
      dark: "#f57c00",
      contrastText: "#fff",
    },
    secondary: {
      main: "#1A202C",
      light: "#2d3748",
      dark: "#171923",
      contrastText: "#fff",
    },
    background: {
      default: "#0D1520",
      paper: "#121b24",
    },
    text: {
      primary: "#fff",
      secondary: "#818181",
    },
    // Custom colors that can be accessed via theme.palette.customBlue
    blue: {
      main: "#003DFE",
      light: "#4C9AFF",
      dark: "#0747A6",
      accent: "#003DFE",
    },
  },
  shape: {
    borderRadius: 20,
  },
  typography: {
    fontFamily: ["Roboto", '"Helvetica Neue"', "Arial", "sans-serif"].join(","),
    h1: {
      fontWeight: 700,
      fontSize: "2.5rem",
    },
    h2: {
      fontWeight: 600,
      fontSize: "2rem",
    },
    h3: {
      fontWeight: 600,
      fontSize: "1.75rem",
    },
    h4: {
      fontWeight: 600,
      fontSize: "1.5rem",
    },
    h5: {
      fontWeight: 500,
      fontSize: "1.25rem",
    },
    h6: {
      fontWeight: 500,
      fontSize: "1rem",
    },
    body1: {
      fontSize: "1rem",
    },
    body2: {
      fontSize: "0.875rem",
    },
    button: {
      textTransform: "none",
      fontWeight: 500,
    },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: "#0A111A",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 4,
        },
      },
    },

    MuiDivider: {
      styleOverrides: {
        root: {
          border: "0.1px solid white",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.05)",
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        indicator: {
          backgroundColor: "#003DFE",
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          "&.Mui-selected": {
            color: "#003DFE",
          },
        },
      },
    },

    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: "1px solid #3A3A3A",
        },
      },
    },
    MuiTablePagination: {
      styleOverrides: {
        root: {
          color: "white",
        },
      },
    },
  },
});
