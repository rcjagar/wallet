import React from "react";
import Box from "@mui/material/Box";
import makeStyles from '@mui/styles/makeStyles';
import Typography from "@mui/material/Typography";
import FavoriteIcon from '@mui/icons-material/Favorite';
import RepeatIcon from '@mui/icons-material/Repeat';
import Badge from "@mui/material/Badge";

import ImageCard from "@components/card/ImageCard";

const useStyles = makeStyles({
  artist: {
    height: '8.125rem',
    width: '8.125rem',
    borderRadius: '1.25rem',
    border: '0.3125rem solid black',
  },
  topArtist: {
    height: '6.625rem',
    width: '6.625rem',
    borderRadius: '1.25rem',
    border: '0.3125rem solid black',
  },
  image: {
    borderRadius: '1.25rem',
  },
});

export default function TopOfMonth({ children }) {
  const classes = useStyles();

  return (
    <Box sx={{ height: '100%', }} p="1.5rem 2rem" display="flex" alignItems="center" justifyContent="center"  width='100%' >
      <Box sx={{ height: '100%', flex: 2, display: 'flex', flexDirection: 'column', }}>
        <Typography sx={{ fontSize: '1.875rem', fontWeight: '600', }}>Artist of the month</Typography>
        <Box sx={{ flex: 1, display: 'flex', }}>
          <ImageCard imageClassName={classes.image} className={classes.artist}  width={130} height={130} />
          <Box sx={{ display: 'flex', py: '0.5rem', ml: '1rem', flexDirection: 'column', justifyContent: 'space-around' }}>
            <Typography sx={{ fontSize: '1.875rem', fontWeight: '600', }}>Gunna</Typography>
            <Box display="flex" width="100%">
              <Box mr="1rem" minWidth="3rem" display="flex" flexDirection="column" alignItems="center">
                <Typography sx={{ fontSize: '1.25rem', fontWeight: '400', }}>Stream</Typography>
                <Typography sx={{ fontSize: '1.25rem', fontWeight: '400', }}>80K</Typography>
              </Box>
              <Box mr="1rem" minWidth="4.5rem" display="flex" flexDirection="column" alignItems="center">
                <Typography sx={{ fontSize: '1.25rem', fontWeight: '400', }}>Likes</Typography>
                <Box display="flex" justifyContent="space-around" width="100%" alignItems="center">
                  <FavoriteIcon />
                  <Typography sx={{ fontSize: '1.25rem', fontWeight: '400', }}>80K</Typography>
                </Box>
              </Box>
              <Box mr="1rem" minWidth="4.5rem" display="flex" flexDirection="column" alignItems="center">
                <Typography sx={{ fontSize: '1.25rem', fontWeight: '400', }}>Repost</Typography>
                <Box display="flex" justifyContent="space-around" width="100%" alignItems="center">
                  <RepeatIcon />
                  <Typography sx={{ fontSize: '1.25rem', fontWeight: '400', }}>80K</Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box sx={{ height: '100%', flex: 3, }}>
        <Typography sx={{ fontSize: '1.875rem', fontWeight: '600', }}>Top Artists of the month</Typography>
        <Box sx={{ flex: 1, mt: '1rem', display: 'flex', width: '100%', }}>
          {
            ([2, 3, 4, 5, 6, 8, 9, 10]).map(rank => (
              <Badge sx={{ mr: '1rem', }} key={rank} badgeContent={<Typography sx={{ fontSize: '2.5rem', fontWeight: 600 }}>{rank}</Typography>} anchorOrigin={{ vertical: 'top', horizontal: 'left', }}>
                <ImageCard imageClassName={classes.image} className={classes.topArtist}  width={106} height={106} />
              </Badge>
            ))
          }
          <Box display="flex" height="100%" alignSelf="center">
            <Typography component='span' sx={{ mr: '1rem', }}>More &gt;&gt;&gt;</Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
