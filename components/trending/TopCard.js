import React from "react";
import Box from "@mui/material/Box";
import makeStyles from '@mui/styles/makeStyles';
import Typography from "@mui/material/Typography";
import Image from "next/image";

import AlbumCard from "@components/card/AlbumCard";

const useStyles = makeStyles({
  gradient: {
    height: '100%',
    width: '100%',
  },
  albumCard: {
    height: '3.4375rem',
    width: '100%',
    background: 'transparent',
    marginTop: '0.75rem',
  },
});

export default function TopCard({ label, bgImage = '/images/blue-gradient.png' }) {
  const classes = useStyles();

  return (
    <Box sx={{ height: '100%', }} display="flex"  width='100%' flexDirection="column" >
      <Box height="10rem" width="100%" position="relative">
        <Typography sx={{ fontSize: '2.5rem', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2, position: 'absolute', top: 0, right: 0, left: 0, bottom: 20, }}>{label}</Typography>
        <Image src={bgImage} layout="fill" objectFit="fill" />
      </Box>
      <Box sx={{ flex: 1, p: '1.75rem 1.125rem', overflow: 'hidden', display: 'flex', flexDirection: 'column', }}>
        <Box height="100%" width="100%" overflow="auto">
          {
            [1, 2, 3, 4, 5, 6, 7, 9].map(number => (
              <AlbumCard src={`https://picsum.photos/200/200?random=${number}`} key={number} className={classes.albumCard} />
            ))
          }
        </Box>
      </Box>
    </Box>
  );
}
