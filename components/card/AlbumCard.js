import { useState } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';
import makeStyles from '@mui/styles/makeStyles';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import ImageCard from './ImageCard';
import WrapTypography from './WrapTypography';

const useStyles = makeStyles({});

export default function AlbumCard({ src, className }) {
  const classes = useStyles();

  return (
    <Card className={className} sx={{ display: 'flex', width: '100%', height: '100%', position: 'relative', alignItems: 'center', }}>
      <Box sx={{ width: '3.4375rem', height: '3.4375rem', }}>
        <ImageCard src={src} />
      </Box>
      <Box sx={{ flex: 1, ml: '0.625rem', height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden', }}>
        <WrapTypography sx={{ fontWeight: 700, fontSize: '1.125rem', }}>Wake me up</WrapTypography>
        <WrapTypography sx={{ fontWeight: 400, fontSize: '0.9375rem', }}>Avicii</WrapTypography>
      </Box>
      <MoreVertIcon />
    </Card>
  );
}
