import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import makeStyles from '@mui/styles/makeStyles';
import ImageCard from './ImageCard';

const useStyles = makeStyles({
  image: {
    position: 'absolute',
    right: -5,
    bottom: -20,
    height: '6.5625rem',
    width: '6.5625rem',
    transform: 'rotate(315deg)',
  },
});

export default function GenresCard({ title = 'Pop', src }) {
  const classes = useStyles();

  return (
    <Card sx={{ display: 'flex', p: 2, width: '100%', height: '100%', position: 'relative', flexDirection: 'column' }}>
      <Box display="flex" overflow="hidden">
        <Box sx={{ textOverflow: "ellipsis", flex: 1, overflow: 'hidden' }}>
          <Typography noWrap sx={{ mt: 3, fontSize: 20, fontWeight: 700, m: 0 }} variant="h5" component="div">
            {title}
          </Typography>
        </Box>
      </Box>
      <ImageCard className={classes.image} />
    </Card>
  );
}
