import React from "react";
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

import { getTheme } from './styles/theme';
import { useAppPreferences } from "@contexts/app-preferences";


export const App = ({ children }) => {
  const { preferences } = useAppPreferences();
  return (
    <ThemeProvider theme={getTheme(preferences?.theme)}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

export default App;
