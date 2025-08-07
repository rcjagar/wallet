import React from "react";
import Box from "@mui/material/Box";
import MuiLink from "@mui/material/Link";
import makeStyles from '@mui/styles/makeStyles';

import Logo from "@icons/logo-white.svg";
import white from "@colors/white";

const useStyles = makeStyles({});

export default function OnBoardLayout({ children }) {
  const classes = useStyles();

  return (
    <Box sx={{ backgroundSize: '100% 100%', backgroundImage: 'url(/images/background-waves.png)' }} display="flex" height='100vh' width='100vw' alignItems="center" overflow="hidden" flexDirection="column">
      <Box minHeight="2.5rem" m="1rem 2.5rem 0 2.5rem" width="50%" display="flex" justifyContent="center" >
        <Logo />
      </Box>
      <Box flex={1} width="100%"  display="flex" overflow="auto" m="0.5%">
        {children}
      </Box>
      <Box width="26.25rem" alignSelf="center" sx={{ pb: 2, minHeight: '3rem', fontSize: '0.75rem', fontWeight: 400, color: white[900] }} display="flex" justifyContent="space-between" alignItems="flex-end">
        <MuiLink href="#" color="inherit">About</MuiLink>
        <MuiLink href="#" color="inherit">Terms of Service</MuiLink>
        <MuiLink href="#" color="inherit">Privacy Policy</MuiLink>
        <MuiLink href="#" color="inherit">@2025 Detrix Pvt Ltd.</MuiLink>
      </Box>
    </Box>
  );
}
