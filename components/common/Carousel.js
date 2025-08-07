import React from 'react';
import makeStyles from '@mui/styles/makeStyles';
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel as ReactCarousel } from 'react-responsive-carousel';

const useStyles = makeStyles({
  carousel: {
    height: '100%',
    '& > .carousel-slider': {
      height: '100%',
      '& > .slider-wrapper': {
        height: '100%',
        '& > ul, li': {
          height: '100%',
        }
      },
    },
  },
});

const Carousel = (props) => {
  const classes = useStyles();

  return (
    <ReactCarousel
      className={classes.carousel}
      {...props}
    />
  );
};

export default Carousel;
