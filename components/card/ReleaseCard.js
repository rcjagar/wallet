import React, { useState } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import FavoriteIcon from '@mui/icons-material/Favorite';
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import makeStyles from "@mui/styles/makeStyles";
import PauseIcon from "@mui/icons-material/Pause";
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import ImageCard from "./ImageCard";
import clsx from "clsx";
import gradient from "@colors/gradient";
import WrapTypography from "./WrapTypography";
import grey from "@colors/grey";
import purple from "@colors/purple";

const useStyles = makeStyles({
  root: {
    height: '100%',
    width: '100%',
    transition: "transform 0.15s ease-in-out",
  },
  cardHovered: {
    transform: "scale3d(1.08, 1.08, 1.08)",
  },
  image: {
    height: '80%',
  }
});

export default function ReleaseCard({
  className,
  isPlay = true,
  onChange = () => {},
  src = '/images/dummy.png',
  style = {}, // used for react-window
}) {
  const classes = useStyles();
  const [cardState, setCardState] = useState({ raised: false, shadow: 1 });
  const Icon = isPlay ? PlayArrowIcon : PauseIcon;

  return (
    <Box sx={{ py: 2, width: '100%', height: '100%' }} style={style}>
      <Card
        onMouseOver={() => setCardState({ raised: true, shadow: 3 })}
        onMouseOut={() => setCardState({ raised: false, shadow: 1 })}
        raised={cardState.raised}
        zdepth={cardState.shadow}
        className={clsx(className, classes.root)}
        classes={{ root: cardState.raised ? classes.cardHovered : "" }}
        sx={{ display: "flex", position: "relative", flexDirection: 'column', background: grey[800], }}
      >
        <ImageCard className={classes.image} src={src} />
        <Box sx={{ display: 'flex', py: 0.5, flexDirection: 'column', justifyContent: 'center', textAlign: 'center', zIndex: 2 }}>
          <WrapTypography sx={{ color: 'white', fontWeight: 500, fontSize: '1.5625rem' }} >Lemonanda</WrapTypography>
          <WrapTypography sx={{ color: 'white', fontSize: '1.1245rem', fontWeight: 500 }}>HumanX</WrapTypography>
        </Box>
        <Box
          sx={{
            position: "absolute",
            top: 0,
            bottom: 0,
            right: 0,
            left: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: gradient.releaseCard,
            opacity: cardState.raised ? 1 : 0,
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', position: 'absolute', top: 5, left: 16, right: 16, }}>
            <IconButton><FavoriteIcon sx={{ color: `${purple[600]}` }} /></IconButton>
            <IconButton><MoreHorizIcon sx={{ cursor: 'pointer', ml: 2, fontSize: 30, color: 'white', }} /></IconButton>
          </Box>
          <IconButton onClick={onChange}>
            <Avatar
              sx={{
                background: 'transparent',
                border: '2px solid white',
                cursor: "pointer",
                height: 58,
                width: 58,
              }}
            >
              <Icon sx={{ height: 30, width: 30 }} />
            </Avatar>
          </IconButton>
        </Box>
      </Card>
    </Box>
  );
}
