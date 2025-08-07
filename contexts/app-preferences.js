import React, { createContext, useState, useContext, } from "react";

import { DEFALUT_THEME } from "@constants/config";
import { THEMES } from "@constants/common";

const AppPreferencesContext = createContext({});

export const AppPreferencesProvider = ({ children }) => {
  const [preferences, setPreferences] = useState({
    theme: DEFALUT_THEME
  });
  const isDarkMode = preferences.theme === THEMES.DARK;

  const updatePreferences = (key, value) => {
    setPreferences({ ...preferences, [key]: value });
  };

  return (
    <AppPreferencesContext.Provider
      value={{ preferences, isDarkMode, updatePreferences }}
    >
      {children}
    </AppPreferencesContext.Provider>
  );
};

export const useAppPreferences = () => useContext(AppPreferencesContext);
