import { useEffect, useState } from "react";
import MainLayout from "@components/layouts/MainLayout";
import RadioCardInfo from "@components/card/RadioCardInfo";
import Typography from "@mui/material/Typography";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Box from "@mui/material/Box";
import makeStyles from "@mui/styles/makeStyles";
import { useRadioStation } from "hooks/radio";
import RadioPlayer from "@components/players/RadioPlayer";
import { LANGUAGES, TAGS } from "@constants/common";
import Spinner from "@components/common/Spinner";

const useStyles = makeStyles({
});

const Radio = () => {
  const classes = useStyles();
  const [language, setLanguage] = useState('english');
  const [tag, setTag] = useState('all');
  const [stationUrl, setStationUrl] = useState('');

  const { stations, inProgress } = useRadioStation(language, tag);

  return (
    <MainLayout>
      <Box position="relative" width="100%" height="100%" overflow="hidden" display="flex" flexDirection="column">
        <Box sx={{ position: 'relative', pl: '2rem', background: 'black', height: '8.125rem', borderRadius: '1.25rem', display: 'flex', alignItems: 'center', }}>
          <Typography sx={{ ml: '3.8rem', color: 'black', textShadow: '-1px 0 rgba(82, 82, 82, 0.44), 0 1px rgba(82, 82, 82, 0.44), 1px 0 rgba(82, 82, 82, 0.44), 0 -1px rgba(82, 82, 82, 0.44)', fontSize: '6rem', fontWeight: 900, display: 'flex', alignItems: 'center',  position: 'absolute', top: 0, right: 0, left: 0, bottom: 0, }}>RADIO</Typography>
          <Typography sx={{ ml: '4.125rem', zIndex: 2, fontWeight: 'bold', fontSize: '3.125rem', }}>RADIO</Typography>
        </Box>
        <Box sx={{ p: '1.3125rem 1.5625rem', flex: 1, mt: '1rem', overflowY: 'hidden',  display: 'flex', flexDirection: 'column', width: '100%', background: 'black', borderRadius: '1.25rem', }}>
          <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', }}>
            <Typography sx={{ textTransform: 'uppercase', zIndex: 2, fontWeight: 700, fontSize: '2.1875rem', }}>Radio recomandations for you</Typography>
            <Box>
              <Select
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
                placeholder="Please select your Language"
                sx={{ width: "20rem", height: '4rem', mr: '1rem', }}
              >
                {LANGUAGES.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.name}
                  </MenuItem>
                ))}
              </Select>
              <Select
                value={tag}
                onChange={(event) => setTag(event.target.value)}
                placeholder="Please select your Tag"
                sx={{ width: "20rem", height: '4rem' }}
              >
                {TAGS.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.name}
                  </MenuItem>
                ))}
              </Select>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', overflowY: 'auto', }}>
            {
              stations.map(({ changeId, favicon, urlResolved, }) => (
                <RadioCardInfo isPlaying={urlResolved === stationUrl} onClick={() => setStationUrl(urlResolved === stationUrl ? '' : urlResolved)} src={favicon || '/images/dummy.png'} style={{ marginTop: '2.1875rem', marginRight: '3.75rem', width: '14.75rem', height: '14.75rem', }} key={changeId} />
              ))
            }
          </Box>
        </Box>
        <Spinner show={inProgress} />
      </Box>
      <RadioPlayer src={stationUrl} />
    </MainLayout>
  )
}

// export default withAuth(Trending);
export default Radio;
