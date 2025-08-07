import React from "react";
import Box from "@mui/material/Box";
import makeStyles from '@mui/styles/makeStyles';

import Logo from "@icons/logo-white.svg";
import TopNav from "@components/TopNav";
import gradient from "@colors/gradient";
import UserDetails from "@components/user/UserDetails";
import Sidebar from "@components/common/Sidebar";
import { useTheme } from "@mui/material";

const useStyles = makeStyles({});

export default function MainLayout({ children, hideTopNav }) {
  const classes = useStyles();

  const theme = useTheme();

  return (
    <Box sx={{ background: gradient.trendingBg }} display="flex" p="1.5rem 1.5rem 1rem 1rem" height='100vh' width='100vw' overflow="hidden">
      <Box sx={{ width: '18.75rem', height: '100%', mr: '0.8125rem', display: 'flex', flexDirection: 'column', }}>
        <Box sx={{ background: 'black', height: theme?.palette?.layout?.topNavHeight, width: '100%', mb: '1.25rem', borderRadius: '1.25rem', }}>
          <UserDetails />
        </Box>
        <Box sx={{ background: 'black', flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', borderRadius: '1.25rem', }}>
          <Sidebar />
        </Box>
      </Box>
      <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
        {
          !hideTopNav && (
            <Box sx={{ height: theme?.palette?.layout?.topNavHeight, width: '100%', mb: '1.25rem', }}>
              <TopNav />
            </Box>
          )
        }
        <Box sx={{ flex: 1, width: '100%', overflow: 'hidden', }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
