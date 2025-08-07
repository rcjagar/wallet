import React from "react";
import Box from "@mui/material/Box";
import makeStyles from '@mui/styles/makeStyles';
import useTheme from "@mui/system/useTheme";
import Typography from "@mui/material/Typography";
import Slider from "@mui/material/Slider";
import { toHHMMSS } from "@services/dateUtils";

const useStyles = makeStyles({
  progress: {
    flex: 1,
    margin: '0 1rem',
    color: theme => theme?.palette?.mode === 'dark' ? '#fff' : 'rgba(0,0,0,0.87)',
    height: '0.375rem',
    '& .MuiSlider-thumb': {
      width: 8,
      height: 8,
      transition: '0.3s cubic-bezier(.47,1.64,.41,.8)',
      '&:before': {
        boxShadow: '0 2px 12px 0 rgba(0,0,0,0.4)',
      },
      '&:hover, &.Mui-focusVisible': {
        boxShadow: theme => `0px 0px 0px 8px ${
          theme?.palette?.mode === 'dark'
            ? 'rgb(255 255 255 / 16%)'
            : 'rgb(0 0 0 / 16%)'
        }`,
      },
      '&.Mui-active': {
        width: 20,
        height: 20,
      },
    },
    '& .MuiSlider-rail': {
      opacity: 0.28,
    },
  }
});

export default function AudioProgress({ played = 0, progress = 0, duration = 0, onChange, color }) {
  const theme = useTheme();
  const classes = useStyles(theme);

  return (
    <Box sx={{ height: '3rem', }} display="flex" width='100%' alignItems="center" overflow="hidden">
      <Typography sx={{ fontSize: '1rem', fontWeight: 500 }}>{toHHMMSS(played)}</Typography>
      <Slider
        size="small"
        value={progress}
        min={0}
        step={1}
        max={100}
        onChange={(_, value) => onChange(value)}
        className={classes.progress}
        sx={{ color: `${color} !important`, }}
      />
      <Typography sx={{ fontSize: '1rem', fontWeight: 500 }}>{toHHMMSS(duration)}</Typography>
    </Box>
  );
}
