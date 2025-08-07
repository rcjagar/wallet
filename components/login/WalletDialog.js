import React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import { useWeb3 } from '@3rdweb/hooks';
import MuiLink from "@mui/material/Link";
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import IconButton from '@mui/material/IconButton';
import ChevronLeft from '@mui/icons-material/ChevronLeft';
import makeStyles from '@mui/styles/makeStyles';
import Typography from "@mui/material/Typography";

import grey from "@colors/grey";
import gradient from '@colors/gradient';
import { WALLETS } from '@constants/common';
import Bitcoin from "@icons/bitcoin.svg";

const useStyles = makeStyles({
  root: {
  },
  paper: {
    padding: '2rem',
    borderRadius: '2.5rem',
    // background: gradientonBoardScreen,
    backgroundImage: 'url(/images/on-board-blur.png)'
  },
});

export default function WalletDialog({ open, onClose, maxWidth = 'xs' }) {
  const classes = useStyles();
  const { connectWallet } = useWeb3();

  const handleConnectWallet = (wallet) => () => {
    connectWallet(wallet);
  };

  return (
    <Dialog
      fullWidth
      maxWidth={maxWidth}
      open={open}
      onClose={onClose}
      className={classes.root}
      classes={{
        paper: classes.paper
      }}
    >
      <Box>
        <IconButton onClick={onClose} sx={{ height: 30, width: 30, background: grey[400] }}>
          <ChevronLeft />
        </IconButton>
      </Box>
      <DialogContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', }}>
          <Typography sx={{ fontWeight: 700, fontSize: 25, textAlign: 'center', pr: '1rem' }}>Connect Your Wallet</Typography>
          <Bitcoin />
        </Box>
        <Button onClick={handleConnectWallet(WALLETS.METAMASK)} sx={{ mt: 2, justifyContent: 'flex-start', height: '3.5rem', width: "85%" }} variant="outlined-mode" startIcon={<AccountBalanceWalletIcon />}>
          Sign up with MetaMask
        </Button>
        <Button onClick={handleConnectWallet(WALLETS.COINBASE)} sx={{ mt: 2, justifyContent: 'flex-start', height: '3.5rem', width: "85%" }} variant="outlined-mode" startIcon={<AccountBalanceWalletIcon />}>
          Sign up with CoinBase
        </Button>
        <Button onClick={handleConnectWallet(WALLETS.WALLET_CONNECT)} sx={{ mt: 2, justifyContent: 'flex-start', height: '3.5rem', width: "85%" }} variant="outlined-mode" startIcon={<AccountBalanceWalletIcon />}>
          Sign up with WalletConnect
        </Button>
        <Typography sx={{ mt: 7, fontWeight: 400, fontSize: 15, textAlign: 'center', }}>Already have an account? <MuiLink href="#" color="inherit">Sign In</MuiLink></Typography>
      </DialogContent>
    </Dialog>
  );
}
