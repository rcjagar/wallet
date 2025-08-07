import React, { useState } from "react";
import Box from "@mui/material/Box";
import makeStyles from '@mui/styles/makeStyles';
import Typography from "@mui/material/Typography";
import CancelIcon from '@mui/icons-material/Cancel';
import PlayArrowOutlinedIcon from '@mui/icons-material/PlayArrowOutlined';
import SkipNextOutlinedIcon from '@mui/icons-material/SkipNextOutlined';
import SkipPreviousOutlinedIcon from '@mui/icons-material/SkipPreviousOutlined';
import RepeatOutlinedIcon from '@mui/icons-material/RepeatOutlined';
import ShuffleOutlinedIcon from '@mui/icons-material/ShuffleOutlined';
import PauseOutlinedIcon from '@mui/icons-material/PauseOutlined';
import IconButton from "@mui/material/IconButton";
import WrapTypography from "@components/card/WrapTypography";
import ImageCard from "@components/card/ImageCard";
import AudioPlayer from "@components/players/AudioPlayer";

const useStyles = makeStyles({

});

export default function PlayerCard({ children }) {
  const classes = useStyles();
  const [playing, setPlaying] = useState(false);

  const StautsIcon = playing ? PauseOutlinedIcon : PlayArrowOutlinedIcon;
  return (
    <Box sx={{ height: '100%', p: '1rem', }} display="flex" alignItems="center" width='100%' flexDirection="column" >
      <Box px="2rem" width="100%" display="flex" justifyContent="space-between" alignItems="center">
        <Typography sx={{ fontSize: '1.5625rem', fontWeight: 500, }}>Player</Typography>
        <CancelIcon sx={{ width: "1.5625rem", height: "1.5625rem" }} />
      </Box>
      <Box sx={{ flex: 1, overflow: 'auto', }} display="flex" alignItems="center" width='100%' flexDirection="column">
        <Box sx={{ mt: '2rem', minWidth: '14.375rem', width: '14.375rem', minHeight: '13.5625rem', height: '13.5625rem', }}>
          <ImageCard />
        </Box>
        <WrapTypography sx={{ textAlign: 'center', mt: '0.5rem', fontSize: '1.4375rem', fontWeight: 500, }}>Killer Queen</WrapTypography>
        <WrapTypography sx={{  textAlign: 'center', mt: '0.5rem', fontSize: '1.3125rem', fontWeight: 500, }}>Queen</WrapTypography>
        <WrapTypography sx={{  textAlign: 'center', mt: '0.5rem', fontSize: '1.1875rem', fontWeight: 500, }}>Sheer Heart Attack</WrapTypography>
        <Box sx={{ width: '17.75rem',  mt: '2.5rem', display: 'flex',  alignItems: 'center', justifyContent: 'space-around', }}>
          <ShuffleOutlinedIcon />
          <SkipPreviousOutlinedIcon />
          <IconButton onClick={() => setPlaying(!playing)}>
            <StautsIcon sx={{ width: '1.75rem', height: '1.75rem', }} />
          </IconButton>
          <SkipNextOutlinedIcon />
          <RepeatOutlinedIcon />
        </Box>
        <Box position="relative" width="100%" px="1.625rem" mt="0.75rem">
          <AudioPlayer playing={playing} />
        </Box>
      </Box>
    </Box>
  );
}
