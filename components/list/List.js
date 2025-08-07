import React, { useRef } from 'react';
import Box from "@mui/material/Box";
import { FixedSizeList } from 'react-window';
import AutoSizer from 'react-virtualized-auto-sizer';
import makeStyles from '@mui/styles/makeStyles';
import Typography from "@mui/material/Typography";
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import IconButton from '@mui/material/IconButton';
import clsx from "clsx";
import ReleaseCard from '../card/ReleaseCard';
import grey from '@colors/grey';
import ExploreCard from '@components/card/ExploreCard';
import { EXPLORE_CARD_TYPES } from '@constants/common';

const useStyles = makeStyles({
  list: {
    scrollBehavior: 'smooth',
    overflow: 'hidden !important',
  },
});

// @TODO remove once we integrate with our server
const Column = ({ index, style, type }) => {
  const width = type === EXPLORE_CARD_TYPES.RELEASE ? (style.width * 0.75) : style.width;
  return (
    <ExploreCard type={type} src={`https://picsum.photos/200/200?random=${index}`} style={{...style, padding: '0.5rem', width }} />
  );
};

export default function List({ Component = Column, type = EXPLORE_CARD_TYPES.EXPLORE, className, title = '', subTitle = '', titleHeight = 40, itemSizePercentage = 0.15, itemCount = 1000, ...props }) {
  const classes = useStyles();
  const listRef = useRef();

  const scrollTo = width => {
    const el = listRef.current;
    if (el) {
      const moveTo = el.scrollLeft + (width);
      el.scrollTo({
       behavior: 'smooth',
       left: moveTo,
      });
    };
  };
  const render = ({ width, height }) => {
    const itemHeight = height - titleHeight; // after remove title
    return (
      <Box sx={{ width, height }}>
        <Box sx={{ height: titleHeight, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            { title && <Typography sx={{ fontWeight: 500, color: 'white' }}>Welcome Back</Typography> }
          </Box>
          <Box display="flex" alignItems="center">
            <Typography sx={{ fontSize: '1.6875rem', fontWeight: 500, mr: '1rem', }}>{subTitle}</Typography>
            <IconButton sx={{ mr: '0.5rem', width: '2.5rem', height: '2.5rem', background: grey[400]}} onClick={() => scrollTo(-(width))}>
              <ChevronLeftIcon sx={{ width: '2.5rem', height: '2.5rem', color: 'white' }} />
            </IconButton>
            <IconButton sx={{ width: '2.5rem', height: '2.5rem', background: grey[400]}} onClick={() => scrollTo((width))} >
              <ChevronRightIcon sx={{ width: '2.5rem', height: '2.5rem', color: 'white' }} />
            </IconButton>
          </Box>
        </Box>
        <FixedSizeList
          outerRef={listRef}
          className={clsx(classes.list, className)}
          height={itemHeight}
          itemCount={itemCount}
          itemSize={itemHeight} // maintain square
          layout="horizontal"
          width={width}
          {...props}
        >
          {(props) => <Component {...props} type={type} />}
        </FixedSizeList>
      </Box>
    );
  };

  return (
    <AutoSizer>
      { render }
    </AutoSizer>
  )
}
