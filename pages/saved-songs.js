import MainLayout from "@components/layouts/MainLayout";
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import TextField from "@mui/material/TextField";
import SearchIcon from '@mui/icons-material/Search';
import InputAdornment from "@mui/material/InputAdornment";
import MoreVertIcon from '@mui/icons-material/MoreVert';
import makeStyles from '@mui/styles/makeStyles';

import blue from "@colors/blue";
import grey from "@colors/grey";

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

const ROWS = [
  {
    id: 1,
    track: 'Track 1',
    artist: 'Artist 1',
    album: 'Album 1',
  },
  {
    id: 2,
    track: 'Track 2',
    artist: 'Artist 2',
    album: 'Album 2',
  },
  {
    id: 3,
    track: 'Track 3',
    artist: 'Artist 3',
    album: 'Album 3',
  },
  {
    id: 4,
    track: 'Track 4',
    artist: 'Artist 4',
    album: 'Album 4',
  },
];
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
            <Typography sx={{ zIndex: 2, fontWeight: 700, fontSize: '3.125rem', }}>Liked Songs</Typography>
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
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead>
                <TableRow>
                  <TableCell>
                    <Typography component="span" sx={{ borderRadius: '0.75rem', p: '1rem 2rem', border: `1px solid ${grey[400]}`, fontSize: '1.5625rem', fontWeight: 600,  }}>
                      Track
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography component="span" sx={{ borderRadius: '0.75rem', p: '1rem 2rem', border: `1px solid ${grey[400]}`, fontSize: '1.5625rem', fontWeight: 600,  }}>
                      Artist
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography component="span" sx={{ borderRadius: '0.75rem', p: '1rem 2rem', border: `1px solid ${grey[400]}`, fontSize: '1.5625rem', fontWeight: 600,  }}>
                      Albums
                    </Typography>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {ROWS.map((row) => (
                  <TableRow
                    key={row.id}
                  >
                    <TableCell sx={{ fontSize: '1.25rem', fontWeight: 500, }}  component="th" scope="row">{row.track}</TableCell>
                    <TableCell sx={{ fontSize: '1.25rem', fontWeight: 500, }}>{row.artist}</TableCell>
                    <TableCell sx={{ fontSize: '1.25rem', fontWeight: 500, }}>{row.album}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

          </Box>
        </Box>
      </Box>
    </MainLayout>
  )
}

// export default withAuth(Trending);
export default SavedArtists;
