import Box from "@mui/material/Box";
import makeStyles from "@mui/styles/makeStyles";

import Electronic from "@icons/electronic.svg";
import WrapTypography from "./WrapTypography";

const useStyles = makeStyles({
  image: {
    position: "absolute",
    right: -5,
    bottom: -20,
    height: "6.5625rem",
    width: "6.5625rem",
    transform: "rotate(315deg)",
  },
});

export default function GenresType({ className, bgColor = 'rgba(0, 0, 0, 0.2)', label = "Pop", Icon = Electronic }) {
  const classes = useStyles();

  return (
    <Box
      className={className}
      sx={{
        display: "flex",
        width: '8.1875rem',
        height: '10.0625rem',
        position: "relative",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Box
        bgcolor={bgColor}
        sx={{
          height: '8.1875rem',
          width: '8.1875rem',
          borderRadius: "50%",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon />
      </Box>
      <WrapTypography sx={{ textAlign: 'center', mt: '0.5625rem' }}>{label}</WrapTypography>
    </Box>
  );
}
