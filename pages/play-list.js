import { useRef, useState } from "react";
import Box from "@mui/material/Box";
import MuiLink from "@mui/material/Link";
import makeStyles from '@mui/styles/makeStyles';
import Typography from "@mui/material/Typography";
import ShareIcon from '@mui/icons-material/Share';
import RepeatIcon from '@mui/icons-material/Repeat';
import Button from "@mui/material/Button";
import Image from 'next/image';

import Logo from "@icons/logo-white.svg";
import black from "@colors/black";
import purple from "@colors/purple";
import List from "@components/list/List";
import GenresList from "@components/list/GenresList";

const useStyles = makeStyles({
});

export default function Profile() {
  const classes = useStyles();

  return (
    <Box bgcolor={black[500]} display="flex" flexDirection="column" width='100vw' height="100vh" overflow="auto">
      <Box height="20.125rem" width="100%" position="relative">
        <Image src="/images/playlist-home.png" layout="fill" objectFit="cover" />
        <Box position="absolute" sx={{ top: 0, bottom: 70, left: 90, right: 0, display: 'flex', flexDirection: 'column', }} >
          <Box minHeight="2.5rem" mt="1rem" pr="1rem" width="100%" display="flex" justifyContent="flex-end" >
            <Logo />
          </Box>
          <Box flex={1} display="flex" flexDirection="column" justifyContent="flex-end">
            <Typography sx={{ mt: 3, lineHeight: '3.5rem', fontWeight: 600, fontSize: '5rem', }}>What is hot now?</Typography>
            <Typography sx={{ mt: 3, lineHeight: '3.5rem', fontWeight: 600, fontSize: '5rem', }}>weekend groove playlist</Typography>
            <Box sx={{ mt: 3 }} display="flex" justifyContent="flex-start">
              <Button sx={{  px: 3 }} variant="pink">Play All</Button>
              <Box display="flex" alignItems="center" ml="1.5rem">
                <ShareIcon sx={{ color: purple[600], mr: 1 }} />
                <Typography component="span">Share (124)</Typography>
              </Box>
              <Box display="flex" alignItems="center" ml="1.5rem">
                <RepeatIcon sx={{ color: purple[600], mr: 1 }} />
                <Typography component="span">Reposts (124)</Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box sx={{ mt: 4, ml: 4, flex: 1, overflow: 'auto', }}>
        <Box sx={{ width: '100%', height: '22rem', position: 'relative' }}>
          <List />
        </Box>
        <Box sx={{ mt: 4, width: '100%', height: '22rem', position: 'relative' }}>
          <List />
        </Box>
        <Box sx={{ mt: 4, width: '100%', height: '22rem', position: 'relative' }}>
          <GenresList />
        </Box>
        <Box width="26rem" m="auto"  sx={{ pb: 2, pr: 1, height: '3rem', fontSize: '0.75rem', fontWeight: 400, color: '#F5F5F5' }} display="flex" justifyContent="space-between" alignItems="flex-end">
          <MuiLink href="#" color="inherit">About</MuiLink>
          <MuiLink href="#" color="inherit">Terms of Service</MuiLink>
          <MuiLink href="#" color="inherit">Privacy Policy</MuiLink>
          <MuiLink href="#" color="inherit">@2025 Detrix Pvt Ltd.</MuiLink>
        </Box>
      </Box>
    </Box>
  );
}
