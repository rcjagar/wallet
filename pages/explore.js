import MainLayout from "@components/layouts/MainLayout";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

import List from "@components/list/List";
import { GENERES_TYPES } from "@constants/genres";
import grey from "@colors/grey";
import { EXPLORE_CARD_TYPES } from "@constants/common";

const Explore = () => {
  return (
    <MainLayout>
      <Box width="100%" height="100%" overflow="hidden" display="flex" flexDirection="column">
        <Box sx={{ p: '2.5625rem 4.25rem 1.375rem 3.375rem', height: '23.0625rem', display: 'flex', flexDirection: 'column', background: 'black', borderRadius: '1.25rem', }}>
          <Typography sx={{ fontWeight: 'bold', fontSize: '3.125rem', }}>EXPLORE</Typography>
          <Box sx={{ flex: 1, }}>
            <List />
          </Box>
        </Box>
        <Box sx={{ display: 'flex', width: '100%', flex: 1, overflow: 'hidden' }}>
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', }}>
            <Box sx={{ height: '14.875rem',  mt: '0.9375rem', p: '0.9375rem 4.25rem 1.375rem 3.375rem',  display: 'flex', flexDirection: 'column', background: 'black', borderRadius: '1.25rem', }}>
              <Typography sx={{ fontWeight: 500,  fontSize: '1.43125rem', }}>Genres</Typography>
              <Box sx={{  display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', }}>
                {
                  GENERES_TYPES.map(({ name, color }) => <Typography key={name} sx={{ mt: '1.43125rem', mr: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '2rem', background: color, px: '3rem', height: '3.875rem', fontWeight: 500,  fontSize: '1.25rem', }}>{name}</Typography>)
                }
                <Typography sx={{ fontWeight: 500, color: grey[100],  fontSize: '1.25rem', }}></Typography>
              </Box>
            </Box>
            <Box sx={{ p: '1.4375rem 4.4375rem 1.4375rem 3.375rem', background: 'black', borderRadius: '1.25rem', flex: 1, mt: '1rem', overflow: 'hidden',  display: 'flex', flexDirection: 'column', width: '100%', }}>
              <Typography sx={{ fontWeight: 500,  fontSize: '1.43125rem', }}>New Releases</Typography>
              <Box sx={{ flex: 1, }}>
                <List type={EXPLORE_CARD_TYPES.RELEASE} />
              </Box>
            </Box>
          </Box>
          {/* <Box sx={{ mt: '0.9375rem', ml: '1rem', width: '21.5625rem', background: 'black', borderRadius: '1.25rem',  }}>
          </Box> */}
        </Box>
      </Box>
    </MainLayout>
  );
};

// export default withAuth(Explore);
export default Explore;
