import React from "react";
import { useState } from "react";
import Box from "@mui/material/Box";
import MuiLink from "@mui/material/Link";
import makeStyles from '@mui/styles/makeStyles';
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import gradient from "@colors/gradient";
import ArtistCard from "@components/card/ArtistCard";
import { PATH_NAMES, USER_TYPES } from "@constants/common";

import Logo from "@icons/logo-white.svg";
import white from "@colors/white";
import { useRouter } from 'next/router';

const useStyles = makeStyles({
  artist: {
    width: '16.6875rem',
    height: '20.125rem',
    background: gradient.onBoardScreen,
    borderRadius: '2.5rem',
    marginRight: '4.5625rem',
  },
  artistImage: {
    borderRadius: '2.3rem',
  }
});

export default function AboutUs({ children }) {
  const classes = useStyles();
  const [type, setType] = useState(null);
  const router = useRouter();

  return (
    <Box sx={{ overflowY: 'auto', overflowX: 'hidden', }} height='100vh' width='100vw' boxSizing="content-box" pr="1rem">
      <Box sx={{ display: 'flex', justifyContent: 'flex-start', flexDirection: 'column', pt: '5.75rem', backgroundSize: '100% 100%', backgroundImage: 'url(/images/background-about-us.png)' }} display="flex" height='80rem' width='100vw' flexDirection="column">
        <Box sx={{ ml: '11.8125rem', display: 'flex', flexDirection: 'column', }}>
          <Logo />
          <Typography component="span" sx={{ lineHeight: '8rem', mt: '12.3125rem', fontSize: '8.125rem', fontWeight: 600 }}>You Control</Typography>
          <Typography component="span" sx={{ lineHeight: '8rem', fontSize: '8.125rem', fontWeight: 600 }}>Your Music</Typography>
          <Typography component="span" sx={{ lineHeight: '8rem', fontSize: '8.125rem', fontWeight: 600 }}>Your Way</Typography>
          <Typography component="span" sx={{ mt: '2.8125rem',  fontSize: '2.1875rem', fontWeight: 500 }}>Listen to your music the way it was meant to be heard.</Typography>
          <Box sx={{ mt: '3.4375rem', }}>
            <Button onClick={() => router.push(PATH_NAMES.LOGIN)} variant="purple" sx={{ width: '14.4375rem', borderRadius: '0.625rem', fontWeight: 'bold', fontSize: '1.25rem', }}>Sign Up</Button>
            <Button onClick={() => router.push(PATH_NAMES.HOME)} variant="purple" sx={{ ml: '3.125rem', borderRadius: '0.625rem', fontWeight: 'bold', fontSize: '1.25rem', }}>Start Listening</Button>
          </Box>
          <Typography sx={{ mt: '2.8125rem', fontWeight: 500, fontSize: '0.9375rem', }}>Already have an account?<MuiLink href="#" color="inherit">Sign In</MuiLink></Typography>
        </Box>
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', backgroundSize: '100% 100%', backgroundImage: 'url(/images/background-deep-hole.png)' }} width="100vw" height="56.0625rem">
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', }}>
          <Typography sx={{ mt: '8.6875rem', textAlign: 'center', fontSize: '3.125rem', fontWeight: 600 }}>ABOUT US</Typography>
          <Typography sx={{ width: '62.5rem', mt: '5.5625rem', textAlign: 'center', fontSize: '1.875rem', fontWeight: 500 }}>A music royalty distribution platform that gives artists the power to keep their profits We believe in the power of music to connect people and create a better world. That&apos;s why we&apos;re building a decentralized music platform that puts artists and fans first.</Typography>
          <Button variant="purple" sx={{ borderRadius: '0.625rem', fontWeight: 'bold', mt: '3.75rem', fontSize: '1.25rem', }}>Learn More</Button>
        </Box>
      </Box>
      <Box mt="4.0625rem" p="0 7.875rem">
      <Typography sx={{ textAlign: 'center', fontSize: '3.125rem', fontWeight: 600 }}>How to get Started ?</Typography>
        <Box width="100%" display="flex" alignItems="center">
          <Box sx={{ ml: '6.8125rem', display: 'flex', alignItems: 'center', borderRadius: '0.625rem', background: gradient.blueBlack, width: '15.125rem', height: '15.125rem', }}>
            <Typography component="span" sx={{ ml: '-6.8125rem', fontSize: '13.6875rem', fontWeight: 600 }}>01</Typography>
          </Box>
          <Typography sx={{ fontSize: '1.875rem', fontWeight: 500, width: '31.9375rem', ml: '2.625rem', }}>Artists can securely share their music and connect with fans </Typography>
        </Box>
        <Box width="100%" display="flex" alignItems="center" justifyContent="flex-end">
          <Typography sx={{ fontSize: '1.875rem', fontWeight: 500, width: '31.9375rem', ml: '2.625rem', }}>Fans can discover new music and support their favorite artists</Typography>
          <Box sx={{ display: 'flex', ml: "6.8125rem", alignItems: 'center', borderRadius: '0.625rem', background: gradient.blueBlack, width: '15.125rem', height: '15.125rem', }}>
            <Typography component="span" sx={{ ml: '-6.8125rem', fontSize: '13.6875rem', fontWeight: 600 }}>02</Typography>
          </Box>
        </Box>
        <Box width="100%" display="flex" alignItems="center">
          <Box sx={{ ml: '6.8125rem', display: 'flex', alignItems: 'center', borderRadius: '0.625rem', background: gradient.blueBlack, width: '15.125rem', height: '15.125rem', }}>
            <Typography component="span" sx={{ ml: '-6.8125rem', fontSize: '13.6875rem', fontWeight: 600 }}>03</Typography>
          </Box>
          <Typography sx={{ fontSize: '1.875rem', fontWeight: 500, width: '31.9375rem', ml: '2.625rem', }}>Our platform is built on the blockchain, which allows us to provide a secure and transparent system for everyone involved in the music industry</Typography>
        </Box>
      </Box>
      <Box sx={{ width: '100%', mt: '12.6875rem', display: 'flex', alignItems: 'center', flexDirection: 'column', }}>
        <Typography sx={{ fontSize: '3.125rem', fontWeight: 600 }}>Meet Our Artists</Typography>
        <Box mt="5.5rem" width="100%" display="flex" justifyContent="center">
          {
            ['Artist 1', 'Artist 2', 'Artist 3', 'Artist 4', 'Artist 5',].map(artist => (
              <ArtistCard key={artist} imageClassname={classes.artistImage} label={artist} className={classes.artist} imageWidth="15.625rem" imageHeight="15.625rem" />
            ))
          }
        </Box>
        <Button variant="purple" sx={{ borderRadius: '0.625rem', fontWeight: 'bold', mt: '6.375rem', fontSize: '1.25rem', }}>Start Listening</Button>
        <Box sx={{ display: 'flex', flexDirection: 'column', mt: '7.25rem', pt: '6.5625rem', pb: '4.9375rem', height: '39.625rem', backgroundSize: '100% 100%', backgroundImage: 'url(/images/background-mountain.png)', width: '100vw', }}>
          <Box sx={{ flex: 1, width: '100%', display: 'flex', }}>
            <Box sx={{ flex: 1, flexDirection: 'column', display: 'flex', alignItems: 'center' }}>
              <Typography sx={{ fontSize: '3.125rem', fontWeight: 600 }}>ECOSYSTEM</Typography>
              <Typography sx={{ mt: '1.75rem', fontSize: '1.875rem', fontWeight: 600 }}>NFT</Typography>
              <Typography sx={{ mt: '1.75rem', fontSize: '1.875rem', fontWeight: 600 }}>DEFI</Typography>
              <Typography sx={{ mt: '1.75rem', fontSize: '1.875rem', fontWeight: 600 }}>Wallet</Typography>
            </Box>
            <Box sx={{ flex: 1, flexDirection: 'column', display: 'flex', alignItems: 'center' }}>
              <Typography sx={{ fontSize: '3.125rem', fontWeight: 600 }}>Join our Community</Typography>
              <Typography sx={{ mt: '1.75rem', fontSize: '1.875rem', fontWeight: 600 }}>Discord</Typography>
            </Box>
          </Box>
          <Box margin="auto" width="50.5rem" alignSelf="center" sx={{ minHeight: '3rem', fontSize: '0.75rem', fontWeight: 400, color: white[900] }} display="flex" justifyContent="space-between" alignItems="flex-end">
            <MuiLink sx={{ fontSize: '1.375rem', fontWeight: 500 }} href="#" color="inherit">About</MuiLink>
            <MuiLink sx={{ fontSize: '1.375rem', fontWeight: 500 }} href="#" color="inherit">Terms of Service</MuiLink>
            <MuiLink sx={{ fontSize: '1.375rem', fontWeight: 500 }} href="#" color="inherit">Privacy Policy</MuiLink>
            <MuiLink sx={{ fontSize: '1.375rem', fontWeight: 500 }} href="#" color="inherit">@2025 Detrix Pvt Ltd.</MuiLink>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
