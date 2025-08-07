import React, { useEffect, useRef, useState } from "react";
import { useWeb3 } from '@3rdweb/hooks';
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import MuiLink from "@mui/material/Link";
import Slide from "@mui/material/Slide";
import IconButton from '@mui/material/IconButton';
import makeStyles from '@mui/styles/makeStyles';
import GoogleLogin from "react-google-login";
import { useRouter } from 'next/router';

import GoogleLogo from "@mui/icons-material/Google";
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import { useAuth } from "@contexts/auth";
import { LOGIN_TYPES, PATH_NAMES } from "@constants/common";
import OnBoardLayout from "@components/layouts/OnBoardLayout";
import ChevronLeft from '@mui/icons-material/ChevronLeft';

import grey from "@colors/grey";
import { WALLETS } from '@constants/common';
import Bitcoin from "@icons/bitcoin.svg";
import blue from "@colors/blue";

const useStyles = makeStyles(theme => ({
  register: {
    textTransform: 'none',
    background: blue[400],
    '&:hover': {
      background: blue[400],
    },
  },
  img: {
    height: '100%',
  },
}));

export default function Login() {
  const classes = useStyles();
  const { connectWallet, address, } = useWeb3();
  const containerRef = useRef();
  const [open, setOpen] = useState(false);
  const { setToken, updateUser } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (address) {
      router.push(PATH_NAMES.PICK_TYPE);
    }
  }, [address]);

  const handleConnectWallet = (wallet) => () => {
    connectWallet(wallet);
  };

  const onGoogleResponse = (response) => {
    const { profileObj, tokenObj } = response;
    setToken(tokenObj.access_token, LOGIN_TYPES.GOOGLE);
    updateUser(profileObj);
    router.push(PATH_NAMES.PICK_TYPE);
  };

  return (
    <OnBoardLayout>
      <Box ref={containerRef} display="flex" overflow="hidden" width="41.6875rem" margin="0 auto auto auto" sx={{ mt: '6rem', backgroundSize: '100% 100%', backgroundImage: 'url(/images/on-board-blur.png)' }}>
        {
          !open && (
            <Slide direction="left" in={!open} container={containerRef.current}>
              <Box width="100%" display="flex" alignItems="center" flexDirection="column">
                <Typography sx={{ mt: '1.4375rem', fontWeight: 700, fontSize: '2.8125rem' }}>GET STARTED</Typography>
                <Typography sx={{ fontSize: '1.875rem', fontWeight: 400, color: grey[90] }}>Creatng an account is free and easy</Typography>
                <Box width="28.125rem" sx={{ mt: '3.625rem', }}>
                  <GoogleLogin
                    clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}
                    render={(props) => (
                      <Button onClick={props.onClick} disabled={props.disabled}  sx={{ fontSize: '1.875rem', fontWeight: 500, mt: 1.5, height: '6.875rem', width: "100%", pl: '4rem', }} variant="outlined-mode" startIcon={<GoogleLogo sx={{ width: '3.625rem', height: '3.625rem' }} />}>
                        Login With Google
                      </Button>
                    )}
                    onSuccess={onGoogleResponse}
                    onFailure={() => { }}
                    cookiePolicy="single_host_origin"
                  />
                  <Button onClick={() => setOpen(true)}  sx={{ fontSize: '1.875rem', fontWeight: 500, mt: '1.875rem', p: 0, height: '6.875rem', width: "100%" }} variant="outlined-mode" startIcon={<AccountBalanceWalletIcon sx={{ width: '3.625rem', height: '3.625rem' }} />}>
                    Connect Wallet
                  </Button>
                  <Typography sx={{ mt: '1.375rem', fontSize: '0.9375rem', fontWeight: 400, textAlign: 'center', color: grey[90] }}>By singing up you agree to the <MuiLink href="#" color="inherit">Terms of Service</MuiLink> and Privacy Policy, including Cookie Use.</Typography>
                  <Button className={classes.register} sx={{ fontSize: '1.5625rem', fontWeight: 500, mt: '3.5rem', borderRadius: '1.25rem', height: '3.25rem', width: "100%" }} variant="main">
                    Register
                  </Button>
                  <Typography sx={{ mt: '2.75rem', my: 3, fontWeight: 500, fontSize: '1rem', textAlign: 'center', }}>Already have an account?<MuiLink href="#" color="inherit">Sign In</MuiLink></Typography>
                </Box>
              </Box>
            </Slide>
          )
        }
        {
          open && (
            <Slide direction="right" in={open} container={containerRef.current}>
              <Box sx={{ p: '2.625rem 2.375rem' }} width="100%" display="flex" flexDirection="column" alignItems="center">
                <Box width="100%" display="flex" justifyContent="flex-start">
                  <IconButton onClick={() => setOpen(false)} sx={{ p: '0.5rem',  background: grey[400], }}>
                    <ChevronLeft sx={{ fontSize: '2rem', }} />
                  </IconButton>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', mt: '1.75rem', }}>
                  <Typography sx={{ fontWeight: 600, fontSize: '1.875rem', textAlign: 'center', pr: '1rem' }}>Connect Your Wallet</Typography>
                  <Bitcoin />
                </Box>
                <Button onClick={handleConnectWallet(WALLETS.METAMASK)} sx={{ p: 0, display: 'flex', alignItems: 'center', justifyContent: 'flex-start', pl: '1.2rem', fontSize: '1.25rem', fontWeight: 600, mt: 1.5, height: '6.875rem', width: "24.125rem", }} variant="outlined-mode" startIcon={<AccountBalanceWalletIcon sx={{ width: '3.625rem', height: '3.625rem' }} />}>
                  Sign up with MetaMask
                </Button>
                <Button onClick={handleConnectWallet(WALLETS.COINBASE)}  sx={{ p: 0, display: 'flex', alignItems: 'center', justifyContent: 'flex-start', pl: '1.2rem', fontSize: '1.25rem', fontWeight: 600, mt: 1.5, height: '6.875rem', width: "24.125rem", }}  variant="outlined-mode" startIcon={<AccountBalanceWalletIcon sx={{ width: '3.625rem', height: '3.625rem' }} />}>
                  Sign up with CoinBase
                </Button>
                <Button onClick={handleConnectWallet(WALLETS.WALLET_CONNECT)}  sx={{ p: 0, display: 'flex', alignItems: 'center', justifyContent: 'flex-start', pl: '1.2rem', fontSize: '1.25rem', fontWeight: 600, mt: 1.5, height: '6.875rem', width: "24.125rem", }}  variant="outlined-mode" startIcon={<AccountBalanceWalletIcon sx={{ width: '3.625rem', height: '3.625rem' }} />}>
                  Sign up with WalletConnect
                </Button>
                <Typography sx={{ mt: '3.875rem', fontWeight: 400, fontSize: '1rem', textAlign: 'center', }}>Already have an account? <MuiLink href="#" color="inherit">Sign In</MuiLink></Typography>
              </Box>
            </Slide>
          )
        }
      </Box>
    </OnBoardLayout>
  );
}
