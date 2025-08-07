import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import Home from '@mui/icons-material/Home';
import ExploreIcon from '@mui/icons-material/Explore';
import StarIcon from '@mui/icons-material/Star';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';

export const LOGIN_TYPES = {
  GOOGLE: 'google',
  METAMASK: 'metamask',
  DETRIX: 'detrix',
};

export const DELIMITER = '__$#$#%@#*__';

export const PATH_NAMES = {
  ABOUT_US: '/',
  PROFILE: '/profile',
  LOGIN: '/login',
  PICK_TYPE: '/on-board',
  PICK_MUSIC_TYPE: '/pick-music',
  HOME: '/home',
  EXPLORE: '/explore',
  RADIO: '/radio',
  TRENDING: '/trending',
  LIBRARY: '/library',
  SETTINGS: '/settings',
};

export const USER_TYPES = {
  LISTENER: 'listener',
  ARTIST: 'artist',
};

export const WALLETS = {
  MAGIC: 'magic',
  METAMASK: 'injected',
  WALLET_CONNECT: 'walletconnect',
  COINBASE: 'walletlink',
};

export const EXPLORE_CARD_TYPES = {
  EXPLORE: 'explore',
  RELEASE: 'release',
};

export const SIDEBAR_OPTIONS = [
  {
    name: 'Home',
    Icon: Home,
    path: PATH_NAMES.HOME,
  },
  {
    name: 'Radio',
    Icon: RadioButtonUncheckedIcon,
    path: PATH_NAMES.RADIO,
  },
  {
    name: 'Explore',
    Icon: ExploreIcon,
    path: PATH_NAMES.EXPLORE,
  },
  {
    name: 'Trending',
    Icon: StarIcon,
    path: PATH_NAMES.TRENDING,
  },
  {
    name: 'My Library',
    Icon: LibraryBooksIcon,
    path: PATH_NAMES.LIBRARY,
  },
];

export const LANGUAGES = [
  {
    name: 'English',
    value: 'english',
  },
  {
    name: 'Hindi',
    value: 'hindi',
  },
  {
    name: 'Telugu',
    value: 'telugu',
  },
];

export const TAGS = [
  {
    name: 'All',
    value: 'all',
  },
  {
    name: 'Classical',
    value: 'classical',
  },
  {
    name: 'Country',
    value: 'country',
  },
  {
    name: 'Dance',
    value: 'dance',
  },
  {
    name: 'Disco',
    value: 'disco',
  },
  {
    name: 'House',
    value: 'house',
  },
  {
    name: 'Jazz',
    value: 'jazz',
  },
  {
    name: 'Pop',
    value: 'pop',
  },
  {
    name: 'Rap',
    value: 'rap',
  },
  {
    name: 'Retro',
    value: 'retro',
  },
  {
    name: 'Rock',
    value: 'rock',
  },

];

export const THEMES = {
  DARK: 'dark',
  LIGHT: 'light',
};
