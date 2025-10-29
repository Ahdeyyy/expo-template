import { ThemeContext } from "../theme";
import { useContext, useEffect } from "react";
import { View, Text } from "react-native";

export default function Route() {
  const { themeColors } = useContext(ThemeContext)!;
  // sleep for 2 seconds to simulate a loading state

  useEffect(() => {
    const timer = setTimeout(() => {
      // do nothing, just wait
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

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
        This is the route.tsx file.
      </Text>
    </View>
  );
}
