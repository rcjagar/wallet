import { useEffect, useState } from "react";
import MainLayout from "@components/layouts/MainLayout";
import ImageCard from "@components/card/ImageCard";
import TextField from "@components/TextField";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import makeStyles from "@mui/styles/makeStyles";
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import Switch from '@mui/material/Switch';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import MuiLink from "@mui/material/Link";

import black from "@colors/black";
import purple from "@colors/purple";
import { useAppPreferences } from "@contexts/app-preferences";
import { THEMES } from "@constants/common";

const useStyles = makeStyles({
  radioLabel: {
    fontSize: '1.25rem',
    fontWeight: 500,
    width: '10rem',
  },
  store: {
    height: '95%',
    width: '10.75rem',
    background: 'transparent',
    marginRight: '1.25rem',
  }
});

const Settings = () => {
  const classes = useStyles();
  const { isDarkMode, updatePreferences } = useAppPreferences();
  
  const handleThemeChange = (event) => {
    updatePreferences('theme', Boolean(event.target.checked) ? THEMES.DARK : THEMES.LIGHT);
  };

  return (
    <MainLayout>
      <Box position="relative" width="100%" height="100%" overflow="hidden" display="flex" flexDirection="column">
        <Box sx={{ position: 'relative', pl: '2rem', background: 'black', height: '8.125rem', borderRadius: '1.25rem', display: 'flex', alignItems: 'center', }}>
          <Typography sx={{ ml: '3.8rem', color: 'black', textShadow: '-1px 0 rgba(82, 82, 82, 0.44), 0 1px rgba(82, 82, 82, 0.44), 1px 0 rgba(82, 82, 82, 0.44), 0 -1px rgba(82, 82, 82, 0.44)', fontSize: '6rem', fontWeight: 900, display: 'flex', alignItems: 'center',  position: 'absolute', top: 0, right: 0, left: 0, bottom: 0, }}>SETTINGS</Typography>
          <Typography sx={{ ml: '4.125rem', zIndex: 2, fontWeight: 'bold', fontSize: '3.125rem', }}>SETTINGS</Typography>
        </Box>
        <Box sx={{ p: '1.3125rem 1.5625rem', height: "36.75rem", mt: '1rem', overflowY: 'hidden',  display: 'flex', flexDirection: 'column', width: '100%', background: 'black', borderRadius: '1.25rem', }}>
          <Box display="flex">
            <Box display="flex" p="1.5625rem 1.375rem" width="38.125rem" height="18.625rem" bgcolor={black[600]} sx={{  display: 'flex', flexDirection: 'column', justifyContent: 'space-between',  }}>
              <Box width="100%" display="flex" alignItems="center">
                <Box sx={{ flex: 1 }}>
                  <Typography sx={{ fontWeight: 500, fontSize: '1.5625rem', }}>Account Theme</Typography>
                </Box>
                <Box sx={{ flex: 1 }}>
                  <FormControlLabel control={<Switch onChange={handleThemeChange} checked={isDarkMode} />} label={`${isDarkMode ? 'Dark': 'Light'} Mode Active`} />
                </Box>
              </Box>
              <Box width="100%" display="flex" alignItems="center">
                <Box sx={{ flex: 1 }}>
                  <Typography sx={{ fontWeight: 500, fontSize: '1.5625rem', }}>Account Verification</Typography>
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Button sx={{ height: '2.875rem', borderRadius: '0.75rem', p: '0.25rem', fontWeight: 500, fontSize: '1.125rem', width: '13.25rem', }} variant="pink">Apply Now</Button>
                </Box>
              </Box>
              <Box width="100%" display="flex" alignItems="center">
                <Box sx={{ flex: 1 }}>
                  <Typography sx={{ fontWeight: 500, fontSize: '1.5625rem', }}>Account Type</Typography>
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Button sx={{ height: '2.875rem', borderRadius: '0.75rem', p: '0.25rem', fontWeight: 500, fontSize: '1.125rem', width: '13.25rem', }} variant="pink">Convert to Artist</Button>
                </Box>
              </Box>
            </Box>
            <Box ml="5.4375rem" display="flex" p="1.5625rem 1.375rem" width="25.8125rem" height="18.625rem" bgcolor={black[600]} sx={{  display: 'flex', flexDirection: 'column', justifyContent: 'space-evenly',  }}>
              <Typography sx={{ fontWeight: 500, fontSize: '1.5625rem', }}>Notification Settings</Typography>
              <Typography sx={{ fontWeight: 500, fontSize: '1.125rem', }}>Get notification for</Typography>
              <FormControl>
                <RadioGroup>
                  <FormControlLabel classes={{ label: classes.radioLabel, }} sx={{  ml:0, justifyContent: 'flex-end', }} labelPlacement="start" value="female" control={<Radio sx={{ fontSize: '3rem' }} />} label="New Songs" />
                  <FormControlLabel classes={{ label: classes.radioLabel, }}  sx={{ ml:0, justifyContent: 'flex-end', }}  labelPlacement="start" value="male" control={<Radio />} label="Weekly Top Hits" />
                  <FormControlLabel classes={{ label: classes.radioLabel, }}  sx={{ ml:0, justifyContent: 'flex-end', }}  labelPlacement="start" value="other" control={<Radio />} label="Rewards & Gifts" />
                </RadioGroup>
              </FormControl>
            </Box>
          </Box>
          {/* <Box borderRadius="6.25rem" width="68.0625rem" bgcolor={purple[600]} mt="2rem" height="4.125rem" display="flex" alignItems="center" justifyContent="center">
            <Box alignItems="center" justifyContent="center" display="flex" height="100%" width="80%">
              <Typography sx={{ fontWeight: 500, fontSize: '1.5625rem', }}>Download The Detrix App</Typography>
              <ArrowRightAltIcon sx={{ fontSize: '3rem', mx: '1rem', }} />
              <ImageCard className={classes.store} src="/images/app-store.png" />
              <ImageCard className={classes.store} src="/images/play-store.png" />
            </Box>
          </Box> */}
          <Box mt="4.5rem" width="68.0625rem" display="flex" alignItems="center" justifyContent="center">
            <Typography sx={{ fontWeight: 500, fontSize: '1.5625rem', }}>Subscribe to our NewsLetter</Typography>
            <TextField sx={{ flex: 1, mx: '1rem', }} placeholder="Your Email Id" />
            <Button sx={{ height: '2.875rem', borderRadius: '0.75rem', p: '0.25rem', fontWeight: 500, fontSize: '1.125rem', width: '13.25rem', }} variant="pink">Subscribe</Button>
          </Box>
        </Box>
        <Box flex={1} display="flex" alignItems="flex-end" justifyContent="center">
          <Box width="30%" sx={{ py: 2, minHeight: '3rem', fontSize: '1rem', fontWeight: 400, color: '#F5F5F5' }} display="flex" justifyContent="space-between" alignItems="center">
            <MuiLink href="#" color="inherit">About</MuiLink>
            <MuiLink href="#" color="inherit">Terms of Service</MuiLink>
            <MuiLink href="#" color="inherit">Privacy Policy</MuiLink>
            <MuiLink href="#" color="inherit">@2025 Detrix Pvt Ltd.</MuiLink>
          </Box>
        </Box>
      </Box>
    </MainLayout>
  )
}

// export default withAuth(Trending);
export default Settings;
