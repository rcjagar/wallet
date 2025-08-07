import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import makeStyles from '@mui/styles/makeStyles';
import FavoriteIcon from '@mui/icons-material/Favorite';
import HeadsetIcon from '@mui/icons-material/Headset';
import red from '@colors/red';
import ImageCard from './ImageCard';

const useStyles = makeStyles({});

export default function RadioCard() {
  const classes = useStyles();

  return (
    <Card sx={{ display: 'flex', p: 2, width: '100%', height: '100%', position: 'relative', flexDirection: 'column' }}>
      <Box display="flex" overflow="hidden">
        <Box sx={{ textOverflow: "ellipsis", flex: 1, overflow: 'hidden' }}>
          <Typography noWrap sx={{ mt: 3, fontSize: 20, fontWeight: 700, m: 0 }} variant="h5" component="div">
            Live From Space Live From Space Live From Space
          </Typography>
        </Box>
        <FavoriteIcon sx={{ color: `${red[700]}` }} />
      </Box>
      <Box display="flex" mt='0.825rem'>
        {
          [1, 2, 3, 4].map((value) => <Box key={value} sx={{ width: 75, height: 75, mr: 2 }}><ImageCard /></Box>)
        }
      </Box>
      <Box display="flex" alignItems="center" mt="0.825rem">
        <HeadsetIcon />
        <Typography noWrap sx={{ flex: 1, pl: 2, fontSize: 14, fontWeight: 700, m: 0 }} variant="h5" component="div">
          1.2K People Listening
        </Typography>
        <Button variant="outlined-mode">Tune In</Button>
      </Box>
    </Card>
  );
}
