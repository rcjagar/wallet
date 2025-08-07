import { useState } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import makeStyles from '@mui/styles/makeStyles';
import ImageCard from './ImageCard';
import WrapTypography from './WrapTypography';

const useStyles = makeStyles({});

export default function ArtistCircleCard({ src, label = 'Name', className, imageClassName,  imageWidth = '15.625rem', imageHeight = '15.625rem' }) {
  const classes = useStyles();

  return (
    <Card className={className} sx={{ backgroundColor: 'transparent', display: 'flex', width: '100%', height: '100%', position: 'relative', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', }}>
      <Box sx={{ width: imageWidth, height: imageHeight, borderRadius: '2.375rem', }}>
        <ImageCard className={imageClassName} />
      </Box>
      <Box sx={{ width: '100%', flex: 1, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', }}>
        <WrapTypography sx={{ fontWeight: 500, fontSize: '1.25rem', textAlign: 'center', }}>{label}</WrapTypography>
      </Box>
    </Card>
  );
}
