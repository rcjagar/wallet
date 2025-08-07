import { responsiveFontSizes } from "@mui/material/styles";
import darkTheme from "@modes/dark";
import lightTheme from "@modes/light";
import { THEMES } from "@constants/common";

export const getTheme = (theme) => {
  const themeObj = theme === THEMES.DARK ? darkTheme : lightTheme;

  return responsiveFontSizes(themeObj);
};

export default getTheme;
