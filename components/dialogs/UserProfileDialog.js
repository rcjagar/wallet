import React, { useRef, useState } from "react";
import Button from '@mui/material/Button';
import IconButton from "@mui/material/IconButton";
import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DTTextField from "@components/TextField";
import TextField from '@mui/material/TextField';
import DialogTitle from '@mui/material/DialogTitle';
import makeStyles from '@mui/styles/makeStyles';

import CloseIcon from '@mui/icons-material/Close';
import Typography from "@mui/material/Typography";
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import ImageCard from "@components/card/ImageCard";
import Avatar from '@mui/material/Avatar';
import GoogleLogo from "@mui/icons-material/Google";
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';

import { DEFALUT_PROFILE_BACKGROUND } from "@constants/config";

const useStyles = makeStyles({
  backgroundImage: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
});

const IMAGE_TYPE = {
  BACKGROUND: 'background',
  USER: 'user',
};


export default function UserProfileDialog({ open, onClose = () => {} }) {
  const classes = useStyles();
  const inputEl = useRef(null);
  const [backgroundImage, setBackgroundImage] = useState(DEFALUT_PROFILE_BACKGROUND);
  const [userImage, setUserImage] = useState(null);
  const [type, setType] = useState(null);

  const onImageChange = (event) => {
    if (event.target.files && event.target.files[0]) {
      const setterFn = type === IMAGE_TYPE.BACKGROUND ? setBackgroundImage : setUserImage;
      setterFn(URL.createObjectURL(event.target.files[0]));
    };
  };

  const handleOnClick = (type) => () => {
    setType(type);
    inputEl.current.click();
  };

  const handleOnCancel = () => {
    setBackgroundImage(DEFALUT_PROFILE_BACKGROUND);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
    >
      <DialogTitle>
        <Box width="100%" display="flex" alignItems="center">
          <IconButton sx={{ mr: '1rem' }} onClick={onClose}>
            <CloseIcon sx={{ fontSize: '3rem', }} />
          </IconButton>
          <Typography sx={{ fontSize: '1.875rem', fontWeight: 600, flex: 1, }}>Edit Profile</Typography>
          <Button variant="pink" sx={{ fontSize: '1.25rem', fontWeight: 600, }} >Save</Button>
        </Box>
      </DialogTitle>
      <DialogContent sx={{ p: 0, pb: '4.25rem', }}>
        <Box width="100%" height="100%">
          <Box sx={{ position: 'relative', width: "53rem", height: "15.1875rem", display: 'flex', alignItems: 'center', justifyContent: 'center', }}>
            <ImageCard className={classes.backgroundImage} src={backgroundImage} />
            <Box>
              <IconButton onClick={handleOnClick(IMAGE_TYPE.BACKGROUND)} sx={{ mr: '3.75rem', background: 'rgba(0, 0, 0, 0.42)', }}>
                <PhotoCameraIcon sx={{ fontSize: '3rem', }} />
              </IconButton>
              <IconButton onClick={handleOnCancel} sx={{ mr: '3.75rem', background: 'rgba(0, 0, 0, 0.42)', }}>
                <CloseIcon sx={{ fontSize: '3rem', }} />
              </IconButton>
            </Box>
          </Box>
        </Box>
        <Box sx={{ mt: '-5rem', ml: '5.4375rem', }}>
          <IconButton disableFocusRipple onClick={handleOnClick(IMAGE_TYPE.USER)} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', mt: 1 }}>
            <Avatar src={userImage} sx={{ border: '2px solid white', height: '10rem', width: '10rem', cursor: 'pointer' }} />
            <IconButton sx={{ position: 'absolute', background: 'rgba(0, 0, 0, 0.42)', }}>
              <PhotoCameraIcon sx={{ fontSize: '3rem', }} />
            </IconButton>
          </IconButton>  
        </Box>
        <Box px="5.4375rem" mt="2rem">
          <DTTextField placeholder="Name" sx={{ width: '100%', }} />
          <TextField placeholder="Bio" maxRows={6} sx={{ mt: '2rem', width: '100%', }} multiline />
          <Box mt="2rem" width="100%" display="flex" alignItems="center" justifyContent="space-between">
            <Button sx={{ fontSize: '1.125rem', fontWeight: 500, }} variant="outlined-mode" startIcon={<AccountBalanceWalletIcon sx={{ width: '2rem', height: '2rem' }} />}>
              Connect Wallet
            </Button>
            <Button sx={{ fontSize: '1.125rem', fontWeight: 500, }} variant="outlined-mode" startIcon={<GoogleLogo sx={{ width: '2rem', height: '2rem' }} />}>
              Login With Google
            </Button>
          </Box>
          <Button variant="pink" sx={{ mt: '2rem', fontSize: '1.625rem', fontWeight: 600, }}>Become Artist</Button>
        </Box>
        <TextField onChange={onImageChange} inputRef={inputEl} inputProps={{ accept: "image/*" }} type="file" sx={{ display: 'none' }} />
      </DialogContent>
    </Dialog>
  );
}
