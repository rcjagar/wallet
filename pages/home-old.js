import Player from "@components/players/Player";
import TopNav from "@components/TopNav";
import { useAuth, withAuth } from "@contexts/auth";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import PlayCard from "@components/card/PlayCard";
import SongCard from "@components/card/SongCard";
import RadioCard from "@components/card/RadioCard";
import GenresCard from "@components/card/GenresCard";
import ReleaseCard from "@components/card/ReleaseCard";
import List from "@components/list/List";
import GenresType from "@components/card/GenresType";
import AudioPlayerStrip from "@components/players/AudioPlayerStrip";

const Home = () => {
  const { logout } = useAuth();

  return (
    <Box sx={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: "column" }}>
      <h1>Profile Page</h1>
      <Button onClick={logout}>Logout</Button>
      <Box display="flex" flex={1} overflow="hidden" flexDirection="column">
        <Box>
          <AudioPlayerStrip />
        </Box>
        {/* <Box>
          <Player url="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" controls />
        </Box> */}
        <Box display="flex" height="100%" overflow="auto" flexDirection="column">
          <Box sx={{ width: "100%", minHeight: '20rem' , mb: '4rem'}}>
            <List />
          </Box>
          <Box sx={{ display: 'flex', minHeight: '20rem', }}>
            <Box sx={{ width: 236, height: 314, margin: '0 0.4rem' }}>
              <ReleaseCard />
            </Box>
            <Box sx={{ width: 236, height: 314, margin: '0 0.4rem' }}>
              <ReleaseCard />
            </Box>
            <Box sx={{ width: 236, height: 314, margin: '0 0.4rem' }}>
              <ReleaseCard />
            </Box>
            <Box sx={{ width: 236, height: 314, margin: '0 0.4rem' }}>
              <ReleaseCard />
            </Box>
            <Box sx={{ width: 236, height: 314, margin: '0 0.4rem' }}>
              <ReleaseCard />
            </Box>
          </Box>
          <Box sx={{ width: 127, height: 127, margin: '0 auto' }}>
            <PlayCard />
          </Box>
          <Box sx={{ width: 450, m: 4, height: 160, margin: '0 auto' }}>
            <SongCard />
          </Box>
          <Box sx={{ width: 450, m: 4, height: 200, margin: '0 auto' }}>
            <RadioCard />
          </Box>
          <Box sx={{ p:4 }}>
            <Box sx={{ width: 152, m: 4, height: 165, margin: '0 auto' }}>
              <GenresCard />
            </Box>
          </Box>
          <Box sx={{ m:4, bgcolor: 'black' }}>
            <Box sx={{ width: 130, m: 4, height: 160, margin: '0 auto' }}>
              <GenresType />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

// export default withAuth(Home);
export default Home;
