import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import InputAdornment from "@mui/material/InputAdornment";
import Input from "@mui/material/Input";
import LockIcon from '@mui/icons-material/LockOpen';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import makeStyles from '@mui/styles/makeStyles';
import GoogleLogin from "react-google-login";
import Link from "next/link";
import MuiLink from "@mui/material/Link";
import { useRouter } from 'next/router';

import GoogleLogo from "@icons/google-logo.svg";
import MetamaskLogo from "@icons/metamask-logo.svg";
import Logo from "@icons/logo.svg";
import { useAuth } from "@contexts/auth";
import { LOGIN_TYPES, PATH_NAMES } from "@constants/common";
import { getAccounts, sign } from "@services/metamask";

const useStyles = makeStyles({
  input: {
    padding: '0',
  },
  img: {
    height: '100%',
  },
});

export default function Home() {
  const classes = useStyles();
  const { setToken, updateUser } = useAuth();
  const router = useRouter();

  const onGoogleResponse = (response) => {
    const { profileObj, tokenObj } = response;
    setToken(tokenObj.access_token, LOGIN_TYPES.GOOGLE);
    updateUser(profileObj);
    router.push(PATH_NAMES.PROFILE);
  };

  const handleMetamaskLogin = async () => {
    const [ publicAddress ] = await getAccounts() || [];
    const signature = await sign('3333', publicAddress);
    // @TODO send these to backend
    console.log(publicAddress, signature);
  };

  return (
    <Box display="flex" height='100vh' width='100vw' >
      <Box flex={7} display="flex" alignItems="center" justifyContent="center">
        <img src="/images/sign-in.png" className={classes.img} />
      </Box>
      <Box flex={3} mt='2%' display="flex" flexDirection="column" alignItems="center" overflow="auto">
        <Box minHeight="2.5rem">
          <Logo />
        </Box>
        <Typography sx={{ mt: 3, fontWeight: 500 }} variant="h5" component="h1">Sign up to your account</Typography>
        <Box sx={{ mt: 3 }} display="flex" width="68%" flexDirection="column" alignItems="center">
          <Input
            disableUnderline
            startAdornment={
              <InputAdornment position="start"><MailOutlineIcon /></InputAdornment>
            }
            sx={{ width: "100%", border: '1px solid #6F7E8C', p: 1, borderRadius: 1 }}
            inputProps={{ className: classes.input }}
            placeholder="Email"
            size="small"
          />
          <Input
            disableUnderline
            startAdornment={
              <InputAdornment position="start"><PersonOutlineIcon /></InputAdornment>
            }
            sx={{ width: "100%",  mt: 3, border: '1px solid #6F7E8C', p: 1, borderRadius: 1 }}
            inputProps={{ className: classes.input }}
            placeholder="Username"
            size="small"
          />
          <Input
            disableUnderline
            startAdornment={
              <InputAdornment position="start"><LockIcon /></InputAdornment>
            }
            sx={{ width: "100%", mt: 3, border: '1px solid #6F7E8C', p: 1, borderRadius: 1 }}
            placeholder="Password"
            size="small"
            type="password"
          />
          <Box sx={{ mt: 3 }}>
            <Typography sx={{ fontSize: '0.75rem' }}>
              By singing up you agree to the <MuiLink><Link href="#">Terms of Service</Link></MuiLink> and <MuiLink><Link href="#">Privacy Policy</Link></MuiLink>, including <MuiLink><Link href="#">Cookie Use</Link></MuiLink>.
            </Typography>
          </Box>
          <Button sx={{ width: "100%", mt: 3, width: '100%' }} variant="contained">Register</Button>
          <Box m="4% 0">OR</Box>
          <Box width="100%" display="flex" flexDirection="column" alignItems="center" justifyContent="space-between">
            <GoogleLogin
              clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}
              render={(props) => (
                <Button onClick={props.onClick} disabled={props.disabled} color="secondary" sx={{ fontSize: '0.8rem', mt: 1.5, height: '2.5rem', width: "100%" }} variant="outlined" startIcon={<GoogleLogo />}>
                  Sign up With Google
                </Button>
              )}
              onSuccess={onGoogleResponse}
              onFailure={() => { }}
              cookiePolicy="single_host_origin"
            />
            <Button onClick={handleMetamaskLogin} color="secondary" sx={{ fontSize: '0.8rem', mt: 1.5, pl: 5, height: '2.5rem', width: "100%" }} variant="outlined" startIcon={<MetamaskLogo />}>
              Sign up with MetaMask
            </Button>
          </Box>
          <Typography sx={{ fontSize: '0.75rem', mt: 3 }}>
            Already have an account? <MuiLink><Link href="/">Log in</Link></MuiLink>
          </Typography>
        </Box>
        <Box width="100%" sx={{ pb: 2, minHeight: '2.5rem', fontSize: '0.75rem', fontWeight: 400 }} flex="1" display="flex" justifyContent="space-around" alignItems="flex-end">
          <Link href="#" color="inherit">About</Link>
          <Link href="#" color="inherit">Terms of Service</Link>
          <Link href="#" color="inherit">Privacy Policy</Link>
          <Link href="#" color="inherit">@2025 Detrix Pvt Ltd.</Link>
        </Box>
      </Box>
    </Box>
  );
}
