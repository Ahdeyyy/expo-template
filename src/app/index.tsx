import { useContext } from "react";
import { Pressable, Text, View } from "react-native";
import { ThemeContext } from "../theme";
import { Link } from "expo-router";

function ThemeSwitcher() {
  const { theme, themeColors, toggleTheme } = useContext(ThemeContext)!;

  return (
    <Pressable
      onPress={toggleTheme}
      style={{
        marginTop: 20,
        padding: 10,
        backgroundColor: themeColors.accent,
        borderRadius: 5,
      }}
    >
      <Text style={{ color: themeColors.text }}>
        Switch to {theme === "light" ? "Dark" : "Light"} Theme
      </Text>
    </Pressable>
  );
}

export default function Index() {
  const { themeColors } = useContext(ThemeContext)!;
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: themeColors.background,
      }}
    >
      <Text
        style={{
          color: themeColors.text,
        }}
      >
        Edit app/index.tsx to edit this screen.
      </Text>

      <Link href="/route" style={{ marginTop: 20 }}>
        <Text style={{ color: themeColors.accent }}>Go to Route</Text>
      </Link>
      <ThemeSwitcher />
    </View>
  );
}
