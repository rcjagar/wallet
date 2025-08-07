import MainLayout from "@components/layouts/MainLayout";
import ImageCard from "@components/card/ImageCard";
import WrapTypography from "@components/card/WrapTypography";
import ListenerCard from "@components/card/ListenerCard";
import ListenerAlbumCard from "@components/listener/AlbumCard";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import makeStyles from '@mui/styles/makeStyles';

import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import FavoriteIcon from '@mui/icons-material/Favorite';
import SendIcon from '@mui/icons-material/Send';

import white from "@colors/white";
import red from "@colors/red";
import grey from "@colors/grey";

const useStyles = makeStyles({
  image: {
    width: '12.5rem',
    height: '12.5rem',
    borderRadius: '50%',
    border: '0.1875rem solid'
  },
});

const ROWS = [
  1, 2, 3,
];
const Listener = () => {
  const classes = useStyles();

  return (
    <MainLayout>
      <Box width="100%" height="100%" overflow="hidden" display="flex" flexDirection="column">
        <Box sx={{ mb: '5.6875rem', borderRadius: '1.25rem', display: 'flex', justifyContent: 'flex-end', flexDirection: 'column', backgroundSize: '100% 100%', backgroundImage: 'url(/images/listener-background.png)' }} display="flex" alignItems="flex-end" height='20.8125rem' width='100%' flexDirection="column">
          <Box sx={{ mb: '-6.25rem', height: '12.5rem', width: '100%', display: 'flex', alignItems: 'center', }}>
            <Box sx={{ ml: '2.5rem', borderTopRightRadius: '1.25rem', borderBottomRightRadius: '1.25rem', borderTopLeftRadius: '6.5rem', borderBottomLeftRadius: '6.5rem', width: '39.6875rem', background: 'black', height: '100%', display: 'flex', }}>
              <ImageCard className={classes.image} />
              <Box ml="1rem" height="100%" display="flex" justifyContent="center" flexDirection="column" flex={1} overflow="hidden">
                <Typography component="span" sx={{ width: 'fit-content', p: '0.5rem 2rem', borderRadius: '3.125rem', border: `1px solid ${white[900]}` }}>listener</Typography>
                <WrapTypography sx={{ fontSize: '3.125rem', fontWeight: 600, }} >Abhishek Shah</WrapTypography>
                <WrapTypography sx={{ fontSize: '1.875rem', fontWeight: 500, }}>@night_drug</WrapTypography>
              </Box>
            </Box>
            <Box sx={{ ml: '2.875rem', mr: '5.125rem', justifyContent: 'center', height: '4rem', display: 'flex', alignItems: 'center', p: '0 2rem', borderRadius: '1rem', background: red[400], }}>
              <Typography component="span" sx={{ fontSize: '1.25rem', fontWeight: 500, width: 'fit-content', p: '0.5rem 2rem', }}>Overview</Typography>
            </Box>
            <Box sx={{ mr: '5.125rem', justifyContent: 'center', flexDirection: 'column', height: '4rem', display: 'flex', alignItems: 'center', p: '0 2rem', borderRadius: '1rem', background: white[900], }}>
              <Typography component="span" sx={{ fontSize: '1.25rem', fontWeight: 500, color: 'black', width: 'fit-content', p: '0 2rem', }}>Followers</Typography>
              <Typography component="span" sx={{ fontSize: '1.25rem', color: 'black', width: 'fit-content', p: '0 2rem', }}>420</Typography>
            </Box>
            <Box sx={{ justifyContent: 'center', flexDirection: 'column', height: '4rem', display: 'flex', alignItems: 'center', p: '0 2rem', borderRadius: '1rem', background: white[900], }}>
              <Typography component="span" sx={{ fontSize: '1.25rem', fontWeight: 500, color: 'black', width: 'fit-content', p: '0 2rem', }}>Followers</Typography>
              <Typography component="span" sx={{ fontSize: '1.25rem', color: 'black', width: 'fit-content', p: '0 2rem', }}>420</Typography>
            </Box>
          </Box>
        </Box>
        <Box width="100%" display="flex" justifyContent="flex-end" >
          <Box sx={{ mr: '1.6875rem', justifyContent: 'center', flexDirection: 'column', display: 'flex', alignItems: 'center', p: '0.5rem 2rem', borderRadius: '1rem', background: red[400], }}>
            <Typography component="span" sx={{ color: 'white', width: 'fit-content', }}>Recent Activity</Typography>
          </Box>
          <Box sx={{ justifyContent: 'center', flexDirection: 'column', display: 'flex', alignItems: 'center', p: '0.5rem 2rem', borderRadius: '1rem', background: white[900], }}>
            <Typography component="span" sx={{ color: 'black', width: 'fit-content', }}>Most Listened</Typography>
          </Box>
        </Box>
        <Box flex={1} overflow='auto' width="100%">
          {
            ROWS.map(_ => <ListenerCard key={_} />)
          }
          <ListenerAlbumCard />
        </Box>
      </Box>
    </MainLayout>
  )
}

// export default withAuth(Trending);
export default Listener;
