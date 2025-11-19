
import { useEffect } from "react";
import { Text, View } from "react-native";

export default function Route() {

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
        backgroundColor: "#f0f0f0",
      }}
    >
      <Text
        style={{
          color: "#000000",
        }}
      >
        This is the route.tsx file.
      </Text>
    </View>
  );
}
