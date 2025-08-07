import MainLayout from "@components/layouts/MainLayout";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Image from 'next/image';
import Button from "@mui/material/Button";
import List from "@components/list/List";
import MuiLink from "@mui/material/Link";

import Carousel from "@components/common/Carousel";
import grey from "@colors/grey";
import SearchTextField from "@components/SearchTextField";
import gradient from "@colors/gradient";
import LibraryCard from "@components/card/LibraryCard";
import makeStyles from '@mui/styles/makeStyles';
import GenresList from "@components/list/GenresList";
import { EXPLORE_CARD_TYPES } from "@constants/common";
import ExploreCard from "@components/card/ExploreCard";

const useStyles = makeStyles({
  text: {
    color: 'white',
  },
  genres: {
    marginRight: '3rem',
  },
  card: {
    background: 'black',
  }
});

const Card = ({ style, index }) => {
  const classes = useStyles();

  return (
    <Box style={style} pr="1rem">
      <ExploreCard src={`https://picsum.photos/200/200?random=${index}`} className={classes.card} type={EXPLORE_CARD_TYPES.RELEASE} textClassName={classes.text} />
    </Box>
  );
};

const Home = () => {
  const classes = useStyles();

  return (
    <MainLayout >
      <Box ml='0.8rem' width="100%" height="100%" overflow="auto" >
        <Box sx={{ height: '31.875rem', display: 'flex', flexDirection: 'column', background: 'black', borderRadius: '1.25rem', overflow: 'hidden', position: 'relative', }}>
          <Carousel showArrows={false} showStatus={false} showThumbs={false} autoPlay>
            <Box height="100%" borderRadius='1.25rem'>
              <Image src="/images/playlist-home.png" layout="fill" objectFit="cover" />
            </Box>
            <Box height="100%" borderRadius='1.25rem'>
              <Image src="/images/playlist-home.png" layout="fill" objectFit="cover" />
            </Box>
            <Box height="100%" borderRadius='1.25rem'>
              <Image src="/images/playlist-home.png" layout="fill" objectFit="cover" />
            </Box>
            <Box height="100%" borderRadius='1.25rem'>
              <Image src="/images/playlist-home.png" layout="fill" objectFit="cover" />
            </Box>
          </Carousel>
          <Box width="100%" height="100%" p="1.25rem 2.0625rem 2.8125rem 4.0625rem" position="absolute" flex={1} display="flex" flexDirection="column" justifyContent="flex-end">
            {/* <Box flex={1} display="flex" alignItems="flex-start" justifyContent="flex-end">
              <SearchTextField />
            </Box> */}
            <Typography sx={{ mt: '2rem', lineHeight: '3.5rem', fontWeight: 600, fontSize: '5rem', }}>What is hot now?</Typography>
            <Typography sx={{ mt: '2rem', lineHeight: '3.5rem', fontWeight: 600, fontSize: '5rem', }}>weekend groove playlist</Typography>
            <Button sx={{ borderRadius: '0.75rem', p: '0.25rem', fontWeight: 500, fontSize: '1.5625rem', mt: '2rem', width: '11.0625rem', }} variant="pink">Play</Button>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', width: '100%',  flexDirection: 'column', }}>
          <Box sx={{ width: '100%', mt: '4.25rem', }}>
            <Typography sx={{ ml: '2rem', mb: '1rem', borderBottom: `1px solid ${grey[100]}`, fontSize: '2.1875rem', fontWeight: 500, }}>Based on your interest</Typography>
            <Box sx={{ p: '1.875rem 1.375rem', borderRadius: '1.25rem', background: gradient.blackPurple, width: '100%', minHeight: '25.75rem', position: 'relative' }}>
              <List titleHeight={25} Component={Card} />
            </Box>
          </Box>
          <Box sx={{ width: '100%', mt: '4.25rem', }}>
            <Typography sx={{  ml: '2rem', mb: '1rem', borderBottom: `1px solid ${grey[100]}`, fontSize: '2.1875rem', fontWeight: 500, }}>Top Radio Online for you</Typography>
            <Box sx={{ p: '1.875rem 1.375rem', borderRadius: '1.25rem', background: gradient.blackPurple, width: '100%', minHeight: '25.75rem', position: 'relative' }}>
              <List titleHeight={40} Component={Card} />
            </Box>
          </Box>
          <Box sx={{ width: '100%', mt: '4.25rem', }}>
            <Typography sx={{  ml: '2rem', mb: '1rem', borderBottom: `1px solid ${grey[100]}`, fontSize: '2.1875rem', fontWeight: 500, }}>Popular Songs of Artists You Like</Typography>
            <Box sx={{ p: '1.875rem 1.375rem', borderRadius: '1.25rem', background: gradient.blackPurple, width: '100%', minHeight: '25.75rem', position: 'relative' }}>
              <List titleHeight={40} Component={Card} />
            </Box>
          </Box>
          <Box sx={{ width: '100%', mt: '4.25rem', }}>
            <Typography sx={{  ml: '2rem', mb: '1rem', borderBottom: `1px solid ${grey[100]}`, fontSize: '2.1875rem', fontWeight: 500, }}>Songs By Genres</Typography>
            <Box sx={{ p: '1.875rem 1.375rem', borderRadius: '1.25rem', background: gradient.pinkBlack, width: '100%', minHeight: '13.5625rem', position: 'relative' }}>
              <GenresList bgColor="black" cardClassName={classes.genres}  hideMore />
            </Box>
          </Box>
          <Box width="30%" alignSelf="center" sx={{ py: 2, minHeight: '3rem', fontSize: '1rem', fontWeight: 400, color: '#F5F5F5' }} display="flex" justifyContent="space-between" alignItems="center">
            <MuiLink href="#" color="inherit">About</MuiLink>
            <MuiLink href="#" color="inherit">Terms of Service</MuiLink>
            <MuiLink href="#" color="inherit">Privacy Policy</MuiLink>
            <MuiLink href="#" color="inherit">@2025 Detrix Pvt Ltd.</MuiLink>
          </Box>
        </Box>
      </Box>
    </MainLayout>
  );
};

// export default withAuth(Explore);
export default Home;
