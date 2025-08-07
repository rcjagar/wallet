import React, { useState } from "react";
import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import makeStyles from '@mui/styles/makeStyles';

import WrapTypography from "@components/card/WrapTypography";
import grey from "@colors/grey";
import UserProfileDialog from "@components/dialogs/UserProfileDialog";
import { IconButton } from "@mui/material";

const useStyles = makeStyles({});

export default function UserDetails({ children }) {
  const classes = useStyles();
  const [open, setOpen] = useState(false);

  return (
    <Box sx={{ height: '100%', }} display="flex" alignItems="center" justifyContent="center"  width='100%' overflow="hidden">
      <Box sx={{ display: 'flex', width: '100%', p: '1.625rem 1.25rem', }}>
        <IconButton sx={{ p: 0, }} onClick={() => setOpen(true)}>
          <Avatar sx={{ width: '3.1875rem', height: '3.1875rem', }} />
        </IconButton>
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', ml: '1.25rem', overflow: 'hidden', }}>
          <WrapTypography sx={{ fontWeight: '500', fontSize: '1.4375rem', color: grey[80] }}>Abhishek Shah</WrapTypography>
          <WrapTypography sx={{ color: grey[80] }}>@night_drug</WrapTypography>
        </Box>
      </Box>
      <UserProfileDialog open={open} onClose={() => setOpen(false)}  />
    </Box>
  );
}
