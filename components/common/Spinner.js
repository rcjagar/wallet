import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
import { alpha, } from "@mui/material/styles";

import grey from "@colors/grey";

const Spinner = ({ show = false }) => {

  if (!show) return null;

  return (
    <Box sx={{
      position: 'absolute',
      top: 0,
      right: 0,
      left: 0,
      bottom: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      background: alpha('#000000', 0.5)
    }}>
      <CircularProgress />
    </Box>
  )
};

export default Spinner;
