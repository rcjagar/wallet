import MainLayout from "@components/layouts/MainLayout";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

import gradient from "@colors/gradient";
import TopOfMonth from "@components/trending/TopOfMonth";
import TopCard from "@components/trending/TopCard";
import PlayerCard from "@components/trending/PlayerCard";

const Trending = () => {

  return (
    <MainLayout>
      <Box width="100%" height="100%" overflow="hidden" display="flex" flexDirection="column">
        <Box sx={{ position: 'relative', pl: '2rem', background: 'black', height: '8.125rem', borderRadius: '1.25rem', display: 'flex', alignItems: 'center', }}>
          <Typography sx={{ ml: '3.8rem', color: 'black', textShadow: '-1px 0 rgba(82, 82, 82, 0.44), 0 1px rgba(82, 82, 82, 0.44), 1px 0 rgba(82, 82, 82, 0.44), 0 -1px rgba(82, 82, 82, 0.44)', fontSize: '6rem', fontWeight: 900, display: 'flex', alignItems: 'center',  position: 'absolute', top: 0, right: 0, left: 0, bottom: 0, }}>TRENDING</Typography>
          <Typography sx={{ ml: '4.125rem', zIndex: 2, fontWeight: 'bold', fontSize: '3.125rem', }}>TRENDING</Typography>
        </Box>
        <Box sx={{ height: '13.9375rem', display: 'flex', mt: '0.9375rem', background: gradient.purpleBlack, borderRadius: '1.25rem', }}>
          <TopOfMonth />
        </Box>
        <Box sx={{ flex: 1, mt: '1rem', overflow: 'hidden',  display: 'flex', justifyContent: 'space-between', width: '100%', }}>
          <Box sx={{ width: '22%', height: '100%', background: 'black', borderRadius: '1.25rem', }}>
            <TopCard label="Top Songs" />
          </Box>
          <Box sx={{ width: '22%', height: '100%', background: 'black', borderRadius: '1.25rem', }}>
            <TopCard bgImage="/images/pink-gradient.png" label="Top Albums" />
          </Box>
          <Box sx={{ width: '22%', height: '100%', background: 'black', borderRadius: '1.25rem', }}>
            <TopCard bgImage="/images/skyblue-gradient.png" label="Top Thriving" />
          </Box>
          <Box sx={{ width: '22%', height: '100%', background: 'black', borderRadius: '1.25rem', }}>
            <TopCard bgImage="/images/pink-gradient.png" label="Top Streaming" />
          </Box>
        </Box>
      </Box>
    </MainLayout>
  )
}

// export default withAuth(Trending);
export default Trending;
