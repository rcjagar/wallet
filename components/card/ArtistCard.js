import { useState } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import makeStyles from '@mui/styles/makeStyles';
import ImageCard from './ImageCard';
import WrapTypography from './WrapTypography';
import grey from '@colors/grey';

const useStyles = makeStyles({});

export default function ArtistCard({ src, label = 'Name', className, imageClassname,  imageWidth = '15.625rem', imageHeight = '15.625rem' }) {
  const classes = useStyles();

  return (
    <Card className={className} sx={{ border: `0.125rem solid ${grey[50]}`, display: 'flex', width: '100%', height: '100%', position: 'relative', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', pt: '0.5rem', }}>
      <Box sx={{ width: imageWidth, height: imageHeight, borderRadius: '2.375rem', }}>
        <ImageCard className={imageClassname} />
      </Box>
      <Box sx={{ width: '100%', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', }}>
        <WrapTypography sx={{ fontWeight: 600, fontSize: '2.1875rem', textAlign: 'center', }}>{label}</WrapTypography>
      </Box>
    </Card>
  );
}
