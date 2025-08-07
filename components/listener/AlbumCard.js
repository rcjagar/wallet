import { useState } from "react";
import MainLayout from "@components/layouts/MainLayout";
import ImageCard from "@components/card/ImageCard";
import WrapTypography from "@components/card/WrapTypography";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import makeStyles from '@mui/styles/makeStyles';
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Divider from "@mui/material/Divider";

import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import FavoriteIcon from '@mui/icons-material/Favorite';
import SendIcon from '@mui/icons-material/Send';

import white from "@colors/white";
import red from "@colors/red";
import grey from "@colors/grey";

const useStyles = makeStyles({
  photo: {
    height: '6.25rem',
    width: '6.25rem',
  },
});

const SONGS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export default function ListenerAlbumCard({ className }) {
  const classes = useStyles();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box sx={{ borderRadius: "1.25rem", mt: "1rem", width: '100%', bgcolor: "black", p: "0.625rem 2.375rem 0.625rem 1.3125rem" }}>
      <Typography sx={{ fontSize: '1.5625rem', fontWeight: 500, }}>Album</Typography>
      <Box display="flex" alignItems="center" height="7.5rem" width="100%">
        <ImageCard className={classes.photo} />
        <Box overflow="hidden" width="18.75rem" ml="1.25rem" display="flex" flexDirection="column" justifyContent="space-around">
          <Typography sx={{ fontSize: '1.5625rem', fontWeight: 500, }} >Lost souls</Typography>
          <WrapTypography sx={{ color: grey[100], fontSize: '1.25rem', fontWeight: 400, }}>Baby keem ft. brayan faraz</WrapTypography>
        </Box>
        <Box flex={1} justifyContent="center" height="100%" display="flex" alignItems="center">
          <Box display="flex" alignItems="center" mr="3.5625rem">
            <PlayCircleOutlineIcon sx={{ color: grey[100], width: '2.625rem', height: '2.625rem', }} />
            <Typography sx={{ color: grey[100], ml: '0.75rem', fontWeight: 400, fontSize: '1.25rem', }}>1.3k Plays</Typography>
          </Box>
          <Box display="flex" alignItems="center" mr="3.5625rem">
            <CompareArrowsIcon sx={{ color: grey[100], width: '2.625rem', height: '2.625rem', }} />
            <Typography sx={{ color: grey[100], ml: '0.75rem', fontWeight: 400, fontSize: '1.25rem', }}>287 Reposts</Typography>
          </Box>
          <Box display="flex" alignItems="center" mr="3.5625rem">
            <SendIcon sx={{ color: grey[100], width: '2.625rem', height: '2.625rem', }} />
            <Typography sx={{ color: grey[100], ml: '0.75rem', fontWeight: 400, fontSize: '1.25rem', }}>112 Share</Typography>
          </Box>
          <Box display="flex" alignItems="center">
            <FavoriteIcon sx={{ color: grey[100], width: '2.625rem', height: '2.625rem', }} />
            <Typography sx={{ color: grey[100], ml: '0.75rem', fontWeight: 400, fontSize: '1.25rem', }}>352 Reports</Typography>
          </Box>
        </Box>
        <Box>
          <IconButton sx={{ opacity: 0, }}>
            <MoreVertIcon sx={{ color: grey[100], fontSize: '3rem', }} />
          </IconButton>
        </Box>
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleClose}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
        >
          <MenuItem onClick={handleClose}>
            Add to playlist
          </MenuItem>
          <MenuItem onClick={handleClose}>
            View Artist
          </MenuItem>
          <MenuItem onClick={handleClose}>
            View Album
          </MenuItem>
        </Menu>
      </Box>
      <Divider sx={{ background: grey[100], mt: '1rem', }}></Divider>
      <Box sx={{ mt: '1rem', ml: '4.875rem', mb: '2rem', }}>
        {
          SONGS.map(num => (
            <Box key={num} sx={{ display: 'flex', alignItems: 'center', }}>
              <Typography sx={{ flex: 1, fontSize: '1.5625rem', fontWeight: 500, }}>
                {num}. Homeboy hero 
                <Typography sx={{ color: grey[100],  ml: '0.25rem', fontSize: '1.5625rem', fontWeight: 500, }} component="span">by danny brown</Typography>
              </Typography>
              <Typography sx={{ width: '6rem', fontWeight: 400, fontSize: '1.25rem', }}>4:30</Typography>
              <IconButton>
                <MoreVertIcon sx={{ color: grey[100], fontSize: '2.5rem', }} />
              </IconButton>
            </Box>
          ))
        }
      </Box>

    </Box>
  );
}
