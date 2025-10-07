import { Stack } from "expo-router";
import "react-native-reanimated";
import ThemeProvider from "@/context/ThemeProvider";
import { Colors } from "@/constants/Colors";
import React from "react";
import { useTheme } from "@/hooks/useTheme";
import "@/global.css";

function RootNavigator(): React.JSX.Element {
  const { theme } = useTheme();
  const themeColors = Colors[theme];
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: themeColors.card,
        },
        headerTintColor: themeColors.foreground,
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}

export default function RootLayout(): React.JSX.Element {
  return (
    <ThemeProvider>
      <RootNavigator />
    </ThemeProvider>
  );
}
