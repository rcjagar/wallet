import { useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import makeStyles from '@mui/styles/makeStyles';
import { useRouter } from 'next/router';

import { PATH_NAMES, USER_TYPES } from "@constants/common";
import OnBoardLayout from "@components/layouts/OnBoardLayout";
import ImageCard from "@components/card/ImageCard";

const useStyles = makeStyles({
  selected: {
    opacity: 0,
  },
  image: {
    width: '21.8125rem',
    height: '21.8125rem',
    background: 'transparent',
    boxShadow: 'none',
  }
});

export default function Profile() {
  const classes = useStyles();
  const [type, setType] = useState(null);
  const router = useRouter();

  return (
    <OnBoardLayout>
      <Box width="70rem" margin="auto" display="flex" alignItems="center" flexDirection="column">
        {/* <Typography sx={{ fontWeight: 600, fontSize: '4.375rem', }} >I AM</Typography> */}
        <Typography sx={{ fontWeight: 500, fontSize: '2.5rem', }}>Select a type of profile you want to start with</Typography>
        <Box width="100%" display="flex" justifyContent="space-between" alignItems="center" mt="2rem">
          <Box display="flex" flexDirection="column">
            <Box onClick={() => setType(USER_TYPES.LISTENER)} sx={{ borderRadius: '50%', cursor: 'pointer', backgroundSize: '100% 100%', width: '31.25rem', height: '31.25rem', backgroundImage: type === USER_TYPES.LISTENER ? 'url(/images/intersect.gif)' : '',  display: 'flex', alignItems: 'center', justifyContent: 'center', }}>
              <ImageCard src="/images/listener.png" className={classes.image} />
            </Box>
            <Typography className={type === USER_TYPES.LISTENER && classes.selected}  sx={{ fontSize: '3.125rem', mt: -4, textAlign: 'center', }}>Listener</Typography>
          </Box>
          <Box display="flex" flexDirection="column">
            <Box onClick={() => setType(USER_TYPES.ARTIST)} sx={{ borderRadius: '50%', cursor: 'pointer', backgroundSize: '100% 100%', width: '31.25rem', height: '31.25rem', backgroundImage: type === USER_TYPES.ARTIST ? 'url(/images/intersect.gif)' : '',  display: 'flex', alignItems: 'center', justifyContent: 'center', }}>
              <ImageCard src="/images/artist.png" className={classes.image} />
            </Box>
            <Typography className={type === USER_TYPES.ARTIST && classes.selected} sx={{ fontSize: '3.125rem', mt: -4, textAlign: 'center', }} >Artist</Typography>
          </Box>
        </Box>
        <Button onClick={() => router.push(PATH_NAMES.PICK_MUSIC_TYPE)} variant="main">Next</Button>
      </Box>
    </OnBoardLayout>
  );
}
