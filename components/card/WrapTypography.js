import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export default function WrapTypography({ children, ...props }) {

  return (
    <Box sx={{ textOverflow: "ellipsis", width: '100%', overflow: 'hidden' }}>
      <Typography noWrap {...props}>
        {children}
      </Typography>
    </Box>
  );
}
