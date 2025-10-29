import { createContext, useState } from "react";
import { useColorScheme } from "react-native";
import * as SystemUI from "expo-system-ui";

interface Theme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  card: string;
  text: string;
  text_muted: string;
  success: string;
  warning: string;
  destructive: string;
}

interface ThemeContextType {
  theme: "light" | "dark";
  themeColors: Theme;
  toggleTheme: () => void;
}

const colors = {
  light: {
    primary: "#fff",
    secondary: "#f0f0f0",
    accent: "#6200ee",
    background: "#ffffff",
    text: "#000000",
    text_muted: "#666666",
    card: "#f8f8f8",
    success: "#4caf50",
    warning: "#ff9800",
    destructive: "#f44336",
  },
  dark: {
    primary: "#000",
    secondary: "#121212",
    accent: "#bb86fc",
    background: "#000000",
    text: "#ffffff",
    text_muted: "#999999",
    card: "#1e1e1e",
    success: "#4caf50",
    warning: "#ff9800",
    destructive: "#f44336",
  },
};

export const ThemeContext = createContext<ThemeContextType>({
  theme: "light",
  themeColors: colors.light,
  toggleTheme: () => {},
} as ThemeContextType);

type Props = {
  children: React.ReactNode;
};

export function ThemeProvider({ children }: Props) {
  const defaultScheme = useColorScheme() || "light";
  const [theme, setTheme] = useState(defaultScheme);
  const [themeColors, setThemeColors] = useState<Theme>(colors[defaultScheme]);
  (async () => {
    await SystemUI.setBackgroundColorAsync(themeColors.background);
  })();
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    setThemeColors(colors[newTheme]);
    (async () => {
      await SystemUI.setBackgroundColorAsync(themeColors.background);
    })();
  };

  return (
    <ThemeContext value={{ theme, themeColors, toggleTheme }}>
      {children}
    </ThemeContext>
  );
}
