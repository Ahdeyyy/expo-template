import { Stack } from "expo-router";
import { ThemeContext, ThemeProvider } from "../theme";
import { useContext } from "react";

export default function RootLayout() {
  const { themeColors } = useContext(ThemeContext);
  return (
    <ThemeProvider>
      <Stack screenOptions={{}}>
        <Stack.Screen
          name="index"
          options={{
            headerShown: true,
          }}
        />
        <Stack.Screen
          name="route"
          options={{
            title: "Route Screen",
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}
