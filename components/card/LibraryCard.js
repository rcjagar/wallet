import React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import makeStyles from '@mui/styles/makeStyles';
import ImageCard from './ImageCard';
import WrapTypography from './WrapTypography';

const useStyles = makeStyles({
  image: {
    borderRadius: '1rem',
  },
});

export default function LibraryCard({ src, className, textClassName, style }) {
  const classes = useStyles();

  return (
    <Card style={style} className={className} sx={{ borderRadius: '1rem', display: 'flex', flexDirection: 'column', width: '100%', height: '100%', position: 'relative', }}>
      <Box sx={{ width: '100%', height: '80%', }}>
        <ImageCard src={src} className={classes.image} />
      </Box>
      <Box sx={{ flex: 1, alignItems: 'center', justifyContent: 'center', display: 'flex', flexDirection: 'column', overflow: 'hidden', }}>
        <WrapTypography className={textClassName} sx={{ textAlign: 'center', color: 'black', fontWeight: 500, fontSize: '1.25rem', }}>Avicii</WrapTypography>
      </Box>
    </Card>
  );
}
