import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Text, View } from "react-native";
import ThemeProvider from "@/context/ThemeProvider";
import "@/global.css";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider>
      <></>
    </ThemeProvider>
  );
}
