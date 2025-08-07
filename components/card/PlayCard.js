import React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import ImageCard from './ImageCard';

export default function PlayCard({ className, isPlay = true, onChange = () => {} }) {
  const Icon = isPlay ? PlayArrowIcon : PauseIcon;

  return (
    <Card className={className} sx={{ display: 'flex', position: 'relative' }}>
      <ImageCard />
      <Box sx={{ position: 'absolute', top: 0, bottom: 0, right: 0, left: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <IconButton onClick={onChange}>
          <Avatar sx={{ bgcolor: 'rgba(255, 255, 255, 0.5)', cursor: 'pointer', height: 58, width: 58 }}>
            <Icon sx={{ height: 30, width: 30 }} />
          </Avatar>
        </IconButton>
      </Box>
    </Card>
  );
}
