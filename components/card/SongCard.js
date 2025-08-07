import { useState } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import makeStyles from '@mui/styles/makeStyles';
import Avatar from '@mui/material/Avatar';
import RepeatIcon from '@mui/icons-material/Repeat';
import ShareIcon from '@mui/icons-material/Share';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import ButtonBase from '@mui/material/ButtonBase';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PlayCard from './PlayCard';
import red from '@colors/red';

const useStyles = makeStyles({
  playCard: {
    height: '7.9375rem',
    width: '7.9375rem',
  },
});

export default function SongCard() {
  const classes = useStyles();
  const [ isPlaying, togglePlay ] = useState(false);
  const Icon = isPlaying ? PlayArrowIcon : PauseIcon;


  return (
    <Card sx={{ display: 'flex', p: 2, width: '100%', height: '100%', position: 'relative' }}>
      <FavoriteIcon sx={{ position: 'absolute', color: `${red[700]}`, top: 0, right: 0, mt: 2, mr: 2 }} />
      <PlayCard isPlay={isPlaying} className={classes.playCard} onChange={() => togglePlay(!isPlaying)} />
      <Box sx={{ pl: 2, display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
        <Box sx={{ textOverflow: "ellipsis", width: '92%' }}>
          <Typography noWrap sx={{ mt: 3, fontSize: 20, fontWeight: 700, m: 0 }} variant="h5" component="div">
            Live From Space Live From Space Live From Space
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', mt: 0.5, alignItems: 'center' }}>
          <Avatar src="/images/dummy.png" sx={{ height: 28, width: 28 }} />
          <Typography sx={{ ml: 1, fontSize: 18, fontWeight: 400 }} variant="subtitle1" color="text.secondary" component="div">
            Mac Miller
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', mt: 0.5, alignItems: 'center' }}>
          <RepeatIcon sx={{ cursor: 'pointer', height: 20, width: 28 }} />
          <Typography sx={{ ml: 1, fontSize: 14, fontWeight: 500 }} variant="subtitle1" color="text.primary" component="div">
            200+ Reposts
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', mt: 0.5, alignItems: 'center' }}>
          <ButtonBase onClick={() => togglePlay(!isPlaying)}>
            <Icon sx={{ cursor: 'pointer', width: 28 }} />
          </ButtonBase>
          <Typography sx={{ ml: 1, fontSize: 14, fontWeight: 500 }} variant="subtitle1" color="text.primary" component="div">
            5.2k+ Plays
          </Typography>
          <Box sx={{ display: 'flex', flex: 1, justifyContent: 'flex-end' }}>
            <ShareIcon sx={{ cursor: 'pointer' }} />
            <MoreHorizIcon sx={{ cursor: 'pointer', ml: 2, fontSize: 30 }} />
          </Box>
        </Box>
      </Box>
    </Card>
  );
}
