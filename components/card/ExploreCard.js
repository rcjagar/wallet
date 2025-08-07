import React from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import makeStyles from "@mui/styles/makeStyles";
import ImageCard from "./ImageCard";
import clsx from "clsx";
import WrapTypography from "./WrapTypography";
import grey from "@colors/grey";
import { EXPLORE_CARD_TYPES } from "@constants/common";

const useStyles = makeStyles({
  root: {
    height: '100%',
    width: '100%',
    borderRadius: '0.875rem',
    position: 'relative',
  },
  image: {
    height: '100%',
  },
  imageRelease: {
    height: '100%',
    width: '100%',
  },
});

export default function ExploreCard({
  className,
  label = 'Music',
  subLabel = 'Music',
  src = '/images/dummy.png',
  type = EXPLORE_CARD_TYPES.EXPLORE,
  style = {}, // used for react-window,
  imageClass,
  subLabelClass,
}) {
  const classes = useStyles();
  const imageClassName = type === EXPLORE_CARD_TYPES.EXPLORE ? classes.image : classes.imageRelease;
  const cardStyles = type === EXPLORE_CARD_TYPES.RELEASE ? { flexDirection: 'column', background: 'transparent' } : { background: grey[800], };
  const detailsStyles = type === EXPLORE_CARD_TYPES.EXPLORE ? { position: 'absolute', background: grey[40], borderRadius: '0.875rem' } : { borderRadius: 0, }

  return (
    <Box sx={{ width: '100%', height: '100%' }} style={style}>
      <Card
        className={clsx(className, classes.root)}
        sx={{ display: "flex", alignItems: 'center', justifyContent: 'space-around',  position: "relative", ...cardStyles }}
      >
        <ImageCard className={clsx(imageClass, imageClassName)} src={src} />
        <Box sx={{ ...detailsStyles, width: '100%', bottom: 0, display: 'flex', py: 0.5, justifyContent: 'center', flexDirection: 'column', textAlign: 'center', zIndex: 2 }}>
          <WrapTypography sx={{ fontSize: type === EXPLORE_CARD_TYPES.RELEASE ? '1.25rem' : '1.5625rem', fontWeight: type === EXPLORE_CARD_TYPES.RELEASE ? 500 : 600 }}>{label}</WrapTypography>
          {
            type === EXPLORE_CARD_TYPES.RELEASE && <WrapTypography className={subLabelClass} sx={{ color: grey[30], fontSize: '1.125rem', fontWeight: 500 }}>{subLabel}</WrapTypography>
          }
        </Box>
      </Card>
    </Box>
  );
}
