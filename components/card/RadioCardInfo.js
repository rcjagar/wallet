import React, { useState } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import FavoriteIcon from '@mui/icons-material/Favorite';
import IconButton from "@mui/material/IconButton";
import makeStyles from "@mui/styles/makeStyles";
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import PauseIcon from '@mui/icons-material/Pause';

import ImageCard from "./ImageCard";
import clsx from "clsx";
import gradient from "@colors/gradient";
import WrapTypography from "./WrapTypography";
import grey from "@colors/grey";

const useStyles = makeStyles({
  root: {
    height: '100%',
    width: '100%',
    borderRadius: '0.875rem',
  },
  image: {
    height: '100%',
    width: '100%',
    position: 'absolute',
  }
});

export default function RadioCardInfo({
  className,
  src = '/images/dummy.png',
  style = {}, // used for react-window,
  isPlaying = false,
  onClick = () => {},
}) {
  const classes = useStyles();
  const Icon = isPlaying ? PauseIcon : PlayCircleIcon;

  return (
    <Box sx={{ position: 'relative', width: '100%', height: '100%' }} style={style}>
      <Card
        className={clsx(classes.root, className)}
        sx={{ display: "flex", position: "relative", flexDirection: 'column', background: grey[800], }}
      >
        <ImageCard className={classes.image} src={src} />
        <Box sx={{ background: gradient.radioCardInfo, width: '100%', position: 'absolute', bottom: 0, display: 'flex', py: 0.5, flexDirection: 'column', justifyContent: 'center', textAlign: 'center', zIndex: 2 }}>
          <WrapTypography sx={{ color: 'white', fontWeight: 500, fontSize: '1.5625rem' }} >Lemonanda</WrapTypography>
          <WrapTypography sx={{ color: 'white', fontSize: '1.1245rem', fontWeight: 500 }}>HumanX</WrapTypography>
        </Box>
        <IconButton sx={{ position: 'absolute', right: '0.75rem', top: '0.75rem', }}><FavoriteIcon sx={{ width: '2rem', height: '2rem', color: 'white', }} /></IconButton>
      </Card>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, }}>
        <IconButton onClick={onClick}>
          <Icon sx={{ color: 'white', fontSize: '4.5rem', }} />
        </IconButton>
      </Box>
    </Box>
  );
}
