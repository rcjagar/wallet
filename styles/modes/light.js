import { createTheme } from "@mui/material/styles";
import blue from "@colors/blue";
import grey from "@colors/grey";
import gradient from "@colors/gradient";

export default createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: blue[500],
    },
    secondary: {
      main: grey[700],
    },
  },
  components: {
    MuiButton: {
      variants: [
        {
          props: { variant: 'outlined-mode' },
          style: {
            textTransform: 'none',
            border: `1px solid black`,
          },
        },
        {
          props: { variant: 'main' },
          style: {
            textTransform: 'none',
            color: 'white',
            background: 'linear-gradient(101.2deg, #C91763 -19.66%, #A31FBB 86.45%)',
            borderRadius: 'unset',
          },
        },
        {
          props: { variant: 'pink' },
          style: {
            textTransform: 'none',
            color: 'white',
            background: gradient.button_pink,
            borderRadius: '5px',
          },
        },
        {
          props: { variant: 'outlined-white' },
          style: {
            textTransform: 'none',
            color: 'white',
            border: `1px solid ${grey[100]}`,
            '&:hover': {
              backgroundColor: 'none',
            }
          },
        },
      ],
    }
  }
});