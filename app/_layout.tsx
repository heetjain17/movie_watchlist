import { Colors } from "@/constants/Colors";
import ThemeProvider from "@/context/ThemeProvider";
import { useTheme } from "@/context/useTheme";
import "@/global.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import React from "react";
import "react-native-reanimated";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 1000 * 60 * 60,
    },
  },
});

function RootNavigator(): React.JSX.Element {
  const { theme } = useTheme();
  const themeColors = Colors[theme];
  return (
    <Stack
      screenOptions={{
        // headerStyle: {
        //   backgroundColor: themeColors.card,
        // },
        headerTintColor: themeColors.foreground,
        headerTitleStyle: {
          fontWeight: "bold",
        },
        contentStyle: {
          backgroundColor: themeColors.card,
        },
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="movie/[id]"
        options={{ headerTitle: "", headerTransparent: true }}
      />
    </Stack>
  );
}

export default function RootLayout(): React.JSX.Element {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <RootNavigator />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
