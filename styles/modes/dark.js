import { createTheme } from "@mui/material/styles";
import blue from "@colors/blue";
import grey from "@colors/grey";
import gradient from "@colors/gradient";
import purple from "@colors/purple";
import white from "@colors/white";

export default createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: purple[600],
    },
    secondary: {
      main: grey[700],
    },
    layout: {
      topNavHeight: '5.875rem',
    },
  },
  components: {
    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: '100% !important',
        }
      },
    },
    MuiAppBar: {
      styleOverrides: {
        colorPrimary: {
          backgroundColor: 'transparent',
          background: 'transparent',
          boxShadow: 'none',
        },
      },
    },
    MuiButton: {
      variants: [
        {
          props: { variant: 'main' },
          style: {
            fontWeight: 600,
            fontSize: '1.5625rem',
            borderRadius: '1.25rem',
            textTransform: 'none',
            backgroundColor: blue[400],
            border: `1px solid ${white[900]}`,
            padding: '0.6rem 2.5rem',
            '&:hover': {
              backgroundColor: blue[400],
            }
          },
        },
        {
          props: { variant: 'outlined-mode' },
          style: {
            textTransform: 'none',
            border: `1px solid white`,
            borderRadius: '1.25rem',
            padding: '1rem 2.9375rem',
            backgroundColor: 'transparent',
            '&:hover': {
              backgroundColor: 'transparent',
            }
          },
        },
        {
          props: { variant: 'outlined-purple' },
          style: {
            textTransform: 'none',
            border: `1px solid ${purple[700]}`,
            borderRadius: '1.25rem',
            padding: '1rem 2.9375rem',
            backgroundColor: 'transparent',
            '&:hover': {
              backgroundColor: 'transparent',
            }
          },
        },
        {
          props: { variant: 'pink' },
          style: {
            textTransform: 'none',
            color: 'white',
            background: gradient.buttonPink,
            borderRadius: '0.3125rem',
          },
        },
        {
          props: { variant: 'purple' },
          style: {
            textTransform: 'none',
            color: 'white',
            background: gradient.purpleGrey,
            padding: '1rem 2.9375rem',
            borderRadius: '0',
          },
        },
      ],
    }
  }
});