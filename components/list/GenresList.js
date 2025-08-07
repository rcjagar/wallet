import React from 'react';
import Box from "@mui/material/Box";
import makeStyles from '@mui/styles/makeStyles';
import Typography from "@mui/material/Typography";
import { GENERES } from '@constants/genres';
import GenresType from '@components/card/GenresType';

const useStyles = makeStyles({
});

export default function GenresList({ title, bgColor, cardClassName, className, hideMore }) {
  const classes = useStyles();

  return (
    <Box className={className} sx={{ display: 'flex', width: '100%', height: '100%', flexDirection: 'column', }}>
      {
        title && (
          <Typography sx={{ fontSize: '2rem', fontWeight: 500, color: 'white' }} >Songs By Genres</Typography>
        )
      }
      <Box flex={1} display='flex' overflow='hidden' flexWrap='wrap' alignItems='center'>
        {
          GENERES.map(genres => <GenresType bgColor={bgColor} label={genres.name} Icon={genres.Icon} className={cardClassName} key={genres} />)
        }
        {
          !hideMore && (
            <Typography component='span' sx={{ ml: 4 }}>More coming soon...</Typography>
          )
        }
      </Box>
    </Box>
  )
}
