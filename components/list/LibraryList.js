import React from 'react';
import Box from "@mui/material/Box";
import makeStyles from '@mui/styles/makeStyles';
import Typography from "@mui/material/Typography";
import { GENERES } from '@constants/genres';
import GenresType from '@components/card/GenresType';
import grey from '@colors/grey';
import LibraryCard from '@components/card/LibraryCard';
import white from '@colors/white';

const useStyles = makeStyles({
  card: {
    width: '11.625rem',
    height: '12rem',
    background: white[900],
    marginRight: '2.6875rem',
    marginTop: '2.875rem',
  },
});

const LIST = [1, 2, 3, 4, 5, 6, 8, 9, 10, 1, 2, 3, 4, 5, 6, 8, 9, 10];
export default function LibraryList({ label = 'Created Playlists', className, }) {
  const classes = useStyles();

  return (
    <Box className={className} sx={{ display: 'flex', width: '100%', height: '100%', flexDirection: 'column', }}>
      <Typography sx={{ p: '0.375rem 1.5625rem', width: 'fit-content', border: '1px solid', borderColor: grey[100], borderRadius: '0.75rem', fontSize: '1.5625rem', fontWeight: 600, color: 'white' }}>{label}</Typography>
      <Box flex={1} display='flex' overflow='hidden' flexWrap='wrap' alignItems='center'>
        {
          LIST.map(_ => (
            <LibraryCard src={`https://picsum.photos/200/200?random=${_}`}  key={_} className={classes.card} />
          ))
        }
      </Box>
    </Box>
  )
}
