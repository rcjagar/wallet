import { alpha, styled } from "@mui/material/styles";
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';

import grey from "@colors/grey";


const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: 26,
  margin: '0 5.1875rem',
  height: '3.375rem',
  backgroundColor: grey[85],
  '&:hover': {
    backgroundColor: grey[85],
  },
  flex: 1,
  [theme.breakpoints.up('sm')]: {
    // marginLeft: theme.spacing(3),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'black',
  height: '100%',
  width: '100%',
  '& .MuiInputBase-input': {
    // padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1.2em + ${theme.spacing(4)})`,
    paddingTop: 0,
    paddingBottom: 0,
    transition: theme.transitions.create('width'),
    width: '100%',
    height: '100%',
    fontSize: '1.2rem',
    [theme.breakpoints.up('md')]: {
      width: '100%',
    },
  },
}));

const SearchTextField = () => {
  return (
    <Search sx={{ maxWidth: '48.875rem', }}>
      <SearchIconWrapper>
        <SearchIcon sx={{ color: 'black', width: '2.5rem', height: '2.5rem', }} />
      </SearchIconWrapper>
      <StyledInputBase
        placeholder="Artists, songs, or podcasts..."
        inputProps={{ 'aria-label': 'search' }}
      />
    </Search>
  );
};

export default SearchTextField;
