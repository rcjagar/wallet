import { useRef, useState } from "react";
import Box from "@mui/material/Box";
import Avatar from '@mui/material/Avatar';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Input from "@mui/material/Input";
import MuiLink from "@mui/material/Link";
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import makeStyles from '@mui/styles/makeStyles';
import grey from '@colors/grey';
import Image from 'next/image'

import Logo from "@icons/logo-white.svg";
import purple from "@colors/purple";
import { USER_TYPES } from "@constants/common";

const useStyles = makeStyles({
  endIcon: {
    margin: 0,
  },
  selected: {
    backgroundColor: purple[500],
    borderColor: purple[500],
    '&:hover': {
      backgroundColor: purple[500],
      borderColor: purple[500],
    },
  }
});

export default function Profile() {
  const classes = useStyles();
  const inputEl = useRef(null);
  const [image, setImage] = useState(null);
  const [type, setType] = useState(null);

  const onImageChange = (event) => {
    if (event.target.files && event.target.files[0]) {
      setImage(URL.createObjectURL(event.target.files[0]));
    };
  };

  const handleOnClick = () => {
    inputEl.current.click();
  };

  return (
    <Box bgcolor={grey[700]} display="flex" height='100vh' width='100vw' overflow="hidden" flexDirection="column" pr="2rem">
      <Box minHeight="2.5rem" m="1rem 2.5rem 0 2.5rem" width="100%" display="flex" justifyContent="center" >
        <Logo />
      </Box>
      <Box flex={1} width="100%" display="flex" overflow="auto" mt="2%">
        <Box flex={6} display="flex" justifyContent="center" >
          <Box width="50%" display="flex" alignItems="flex-start" flexDirection="column" >
            <Typography sx={{ fontSize: 20, fontWeight: 500 }}>Name</Typography>
            <Input
              disableUnderline
              sx={{ width: "100%", border: `1px solid ${grey[100]}`, p: 1, borderRadius: 1, mt: 1 }}
              inputProps={{ className: classes.input }}
              placeholder="What we should call you "
              size="small"
            />
            <Typography sx={{ fontSize: 20, fontWeight: 500, mt: 1 }}>Upload your avatar</Typography>
            <IconButton disableFocusRipple onClick={handleOnClick} sx={{ mt: 1 }}>
              <TextField onChange={onImageChange} inputRef={inputEl} inputProps={{ accept: "image/*" }} type="file" sx={{ display: 'none' }} />
              <Avatar src={image} sx={{ height: '10rem', width: '10rem', cursor: 'pointer' }}>
                <PhotoCameraIcon sx={{ height: '4.625rem', width: '4.625rem' }} />
              </Avatar>
            </IconButton>
          </Box>
        </Box>
        <Box flex={7} sx={{ mt: 3 }} display="flex" flexDirection="column">
          <Typography sx={{ fontWeight: 500,fontSize: 20 }} >Are you a...</Typography>
          <Box width="75%" display="flex" alignItems="center" mt={2}>
            <Box display="flex" flexDirection="column">
              <Image src="/images/listener.png" width={190} height={190} />
              <Button onClick={() => setType(USER_TYPES.LISTENER)} className={type === USER_TYPES.LISTENER && classes.selected}  sx={{ mt: 3 }} variant="outlined-white">Listener</Button>
            </Box>
            <Box flex={1} display="flex" alignItems="center" justifyContent="center" >
              <Typography sx={{ pb: "3rem", fontSize: 20, fontWeight: 500 }}>OR</Typography>
            </Box>
            <Box display="flex" flexDirection="column">
              <Image src="/images/artist.png" width={190} height={190} />
              <Button onClick={() => setType(USER_TYPES.ARTIST)} className={type === USER_TYPES.ARTIST && classes.selected} sx={{  mt: 3 }} variant="outlined-white">Artist</Button>
            </Box>
          </Box>
          <Box display="flex" alignItems="center" width="80%" justifyContent="center">
            <Button classes={{ endIcon:  classes.endIcon }} endIcon={<ChevronRightIcon />} sx={{ mt: 6, px: 4, width: 'auto' }} variant="main">Next</Button>
          </Box>
          <Box display="flex" mt="2rem" width="80%" alignItems="center" justifyContent="center">
            <Box width="5rem" height="0.25rem" borderRadius="2px" bgcolor="#A31FBB"></Box>
            <Box ml="0.25rem" width="0.25rem" height="0.25rem" bgcolor="#F5F5F5" borderRadius="50%"></Box>
          </Box>
        </Box>
      </Box>
      <Box width="30%" alignSelf="flex-end" sx={{ pb: 2, minHeight: '3rem', fontSize: '0.75rem', fontWeight: 400, color: '#F5F5F5' }} display="flex" justifyContent="space-between" alignItems="flex-end">
        <MuiLink href="#" color="inherit">About</MuiLink>
        <MuiLink href="#" color="inherit">Terms of Service</MuiLink>
        <MuiLink href="#" color="inherit">Privacy Policy</MuiLink>
        <MuiLink href="#" color="inherit">@2025 Detrix Pvt Ltd.</MuiLink>
      </Box>
    </Box>
  );
}
