import MainLayout from "@components/layouts/MainLayout";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import TextField from "@mui/material/TextField";
import SearchIcon from '@mui/icons-material/Search';
import InputAdornment from "@mui/material/InputAdornment";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import makeStyles from '@mui/styles/makeStyles';

import blue from "@colors/blue";
import ArtistCircleCard from "@components/card/ArtistCircleCard";

const useStyles = makeStyles({
  card: {
    width: '10.9375rem',
    height: '13.0625rem',
    marginRight: '1.875rem',
    marginTop: '2.1875rem',
  },
  image: {
    borderRadius: '50%',
  }
});

const LIST = [1, 2, 3, 4, 5, 6, 8, 9, 10, 1, 2, 3, 4, 5, 6, 8, 9, 10];
const SavedArtists = () => {
  const classes = useStyles();
  
  return (
    <MainLayout>
      <Box width="100%" height="100%" overflow="hidden" display="flex" flexDirection="column">
        <Box sx={{ position: 'relative', pl: '2rem', background: blue[900] , height: '5.75rem', borderRadius: '1.25rem', display: 'flex', alignItems: 'center', }}>
          <Avatar src="/images/dummy.png" sx={{ height: '3.25rem', width: '3.25rem', }} />
          <Typography sx={{ ml: '1rem', zIndex: 2, fontWeight: 700, fontSize: '2.8125rem', }}>Abhishek’s Library</Typography>
        </Box>
        <Box sx={{ p: '1.3125rem 1.5625rem', flex: 1, mt: '1rem', overflowY: 'hidden',  display: 'flex', flexDirection: 'column', width: '100%', background: 'black', borderRadius: '1.25rem', }}>
          <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', }}>
            <Typography sx={{ zIndex: 2, fontWeight: 700, fontSize: '3.125rem', }}>Saved Artists</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', }}>
              <TextField
                sx={{ width: '17.375rem', fontSize: '1.25rem', fontWeight: 500, }}
                placeholder="search"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ width: '1.75rem', height: '1.75rem', }} />
                    </InputAdornment>
                  ),
                }}
                variant="standard" />
              <MoreVertIcon sx={{ fontSize: '2.25rem', }} />
            </Box>
          </Box>
          <Box sx={{ flex: 1, overflowY: 'auto', }}>
            <Box mt="0.9375rem" display="flex" flexWrap="wrap">
              {
                LIST.map(_ => (
                  <ArtistCircleCard key={_} imageClassName={classes.image} imageHeight="10.9375rem" imageWidth="10.9375rem" className={classes.card} />
                ))
              }
            </Box>
          </Box>
        </Box>
      </Box>
    </MainLayout>
  )
}

// export default withAuth(Trending);
export default SavedArtists;
