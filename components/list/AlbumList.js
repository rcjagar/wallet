import React from 'react';
import Box from "@mui/material/Box";
import makeStyles from '@mui/styles/makeStyles';
import Typography from "@mui/material/Typography";
import grey from '@colors/grey';
import ExploreCard from '@components/card/ExploreCard';
import { EXPLORE_CARD_TYPES } from '@constants/common';

const useStyles = makeStyles({
  card: {
    // height: '12rem',
    marginTop: '2.25rem',
  },
  image: {
    borderRadius: '0.875rem',
    width: '8.625rem',
    height: '8.625rem',
  },
  subLabel: {
    fontSize: '1.125rem',
    fontWeight: 500,
  },
});

const LIST = [1, 2, 3, 4, 5, 6, 8, 9, 10, 1, 2, 3, 4, 5, 6, 8, 9, 10];
export default function AlbumList({ label = 'Created Playlists', className, }) {
  const classes = useStyles();

  return (
    <Box className={className} sx={{ display: 'flex', width: '100%', height: '100%', flexDirection: 'column', }}>
      <Typography sx={{ p: '0.375rem 1.5625rem', width: 'fit-content', border: '1px solid', borderColor: grey[100], borderRadius: '0.75rem', fontSize: '1.5625rem', fontWeight: 600, color: 'white' }}>{label}</Typography>
      <Box flex={1} display='flex' overflow='hidden' flexWrap='wrap' alignItems='center'>
        {
          LIST.map(_ => (
            <ExploreCard key={_} subLabelClass={classes.subLabel} style={{ width: '10.625rem', }} imageClass={classes.image} type={EXPLORE_CARD_TYPES.RELEASE} className={classes.card} />
          ))
        }
      </Box>
    </Box>
  )
}
