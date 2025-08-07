import React from "react";
import Box from "@mui/material/Box";
import { useRouter } from 'next/router';
import makeStyles from '@mui/styles/makeStyles';
import MuiList from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { styled } from "@mui/material/styles";

import { SIDEBAR_OPTIONS } from "@constants/common";
import purple from "@colors/purple";
import AudioPlayerVertical from "@components/players/AudioPlayerVertical";

const useStyles = makeStyles({});

const List = styled(MuiList)({
  padding: '0.5rem',
  '&& .Mui-selected, && .Mui-selected:hover': {
    backgroundColor: purple[50],
    borderRadius: '2.5rem',
    fontWeight: 'bold',
  },
  '& .MuiTypography-root': {
    fontSize: '1.5625rem',
    fontWeight: '500',
  },
  '& .MuiListItemIcon-root': {
    height: '1.625rem',
    width: '1.625rem',
  },
  '& .MuiListItem-root': {
    height: '3.375rem',
    marginTop: '0.5rem',
    '&:hover': {
      backgroundColor: purple[50],
      borderRadius: '2.5rem',
      fontWeight: 'bold',
      '&, & .MuiListItemIcon-root': {
      },
    },
  },
});

export default function Sidebar({ }) {
  const classes = useStyles();
  const router = useRouter();

  const handleOnClick = (name, path) => {
    router.push(path);
  };
  
  return (
    <Box sx={{ height: '100%', }} display="flex" justifyContent="space-between" flexDirection="column" width='100%' overflow="hidden">
      <List>
        {SIDEBAR_OPTIONS.map(({ name, Icon, path }) => (
          <ListItem button key={name} onClick={() => handleOnClick(name, path)} selected={router.pathname === path}>
            <ListItemIcon sx={{ minWidth: '2.5rem', }}>
              <Icon />
            </ListItemIcon>
            <ListItemText sx={{ fontSize: '1.5625rem', fontWeight: '500', }} primary={name} />
          </ListItem>
        ))}
      </List>
      <Box>
        <AudioPlayerVertical />
      </Box>
    </Box>
  );
}
