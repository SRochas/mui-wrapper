import { ThemeProvider as MUIThemeProvider } from "@mui/material/styles";
import type { ThemeProviderProps as MUIThemeProviderProps } from "@mui/material/styles";

export type ThemeProviderProps = MUIThemeProviderProps;

export default function ThemeProvider(props: ThemeProviderProps) {
  return <MUIThemeProvider {...props} />;
}
