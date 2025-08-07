import React, { useRef, useState } from 'react';
import makeStyles from "@mui/styles/makeStyles";
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import PlayCircleFilledWhiteIcon from '@mui/icons-material/PlayCircleFilledWhite';
import SkipNextIcon from '@mui/icons-material/SkipNext';
import SkipPreviousIcon from '@mui/icons-material/SkipPrevious';
import FavoriteIcon from '@mui/icons-material/Favorite';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import PlaylistPlayIcon from '@mui/icons-material/PlaylistPlay';
import RepeatIcon from '@mui/icons-material/Repeat';
import ImageCard from '@components/card/ImageCard';
import AudioProgress from '@components/common/AudioProgress';
import Player from '@components/players/Player';
import WrapTypography from '@components/card/WrapTypography';
import purple from '@colors/purple';

const useStyles = makeStyles({
  image: {
    height: '4.625rem',
    width: '4.625rem',
  },
});

const AudioPlayerStrip = ({ playing, url = 'https://storage.googleapis.com/media-session/elephants-dream/the-wires.mp3', }) => {
  const classes = useStyles();
  const playerRef = useRef();
  const [played, setPlayed] = useState();
  const [duration, setDuration] = useState();
  const [progress, setProgress] = useState();

  const onProgress = ({ loadedSeconds, playedSeconds, played }) => {
    setDuration(Math.floor(loadedSeconds));
    setPlayed(Math.floor(playedSeconds));
    setProgress(parseInt(played * 100));
  };

  const handleSeekTo = (percentage) => {
    setProgress(percentage);
    playerRef.current.seekTo(parseFloat(duration * (percentage/100)));
  };

  return (
    <Box sx={{ zIndex: 10, bottom: 5, position: 'absolute', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '7.5625rem', }}>
      <Box sx={{ borderRadius: '1.25rem', width: '90%', background: 'black',  p: '1.25rem 6.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', }}>
        <Box sx={{ width: '15.5rem', display: 'flex', }}>
          <ImageCard className={classes.image} />
          <Box sx={{ flex: 1, ml: '1.875rem', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', }}>
            <WrapTypography sx={{ fontWeight: 700, fontSize: '1.25rem', }}>Wake me up wake me up mene ecf</WrapTypography>
            <WrapTypography sx={{ fontWeight: 400, fontSize: '0.9375rem', }}>Avicii</WrapTypography>
          </Box>
        </Box>
        <Box sx={{ width: '40.375rem', display: 'flex', alignItems: 'center', flexDirection: 'column', }}>
          <Box sx={{ width: '15.9375rem', display: 'flex', justifyContent: 'space-between', }}>
            <IconButton sx={{  p: 0, }}><SkipPreviousIcon sx={{ width: '2rem', height: '2rem', }} /></IconButton>
            <IconButton sx={{  p: 0, }}><PlayCircleFilledWhiteIcon sx={{ width: '3.3125rem', height: '3.3125rem', }} /></IconButton>
            <IconButton sx={{  p: 0, }}><SkipNextIcon sx={{ width: '2rem', height: '2rem', }} /></IconButton>
          </Box>
          <Box sx={{ width: '100%', }}>
            <AudioProgress color={purple[600]} onChange={handleSeekTo} played={played} duration={duration} progress={progress} />
            <Player ref={playerRef} playing={playing} onProgress={onProgress} width="100%" height="0" url={url} />
          </Box>
        </Box>
        <Box sx={{ width: '15.5rem', display: 'flex', }}>
          <Box sx={{ display: 'flex', justifyContent: 'center', flexDirection: 'column', mr: '1.75rem', }}>
            <RepeatIcon sx={{ fontSize: '2.75rem', }} />
            <WrapTypography sx={{ mt: '0.125rem', textAlign: 'center', fontWeight: 500, fontSize: '0.625rem', }}>Repeat</WrapTypography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'center', flexDirection: 'column', mr: '1.75rem', }}>
            <FavoriteIcon sx={{ fontSize: '2.75rem', }} />
            <WrapTypography sx={{ mt: '0.125rem', textAlign: 'center', fontWeight: 500, fontSize: '0.625rem', }}>Like</WrapTypography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'center', flexDirection: 'column', mr: '1.75rem', }}>
            <PlaylistPlayIcon sx={{ fontSize: '2.75rem', }} />
            <WrapTypography sx={{ mt: '0.125rem', textAlign: 'center', fontWeight: 500, fontSize: '0.625rem', }}>Playlist</WrapTypography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'center', flexDirection: 'column', mr: '1.75rem', }}>
            <VolumeUpIcon sx={{ fontSize: '2.75rem', }} />
            <WrapTypography sx={{ mt: '0.125rem', textAlign: 'center', fontWeight: 500, fontSize: '0.625rem', }}>Volume</WrapTypography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default AudioPlayerStrip;
