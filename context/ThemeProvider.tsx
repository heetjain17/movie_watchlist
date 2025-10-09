import { Colors } from "@/constants/Colors";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useColorScheme } from "nativewind";
import React, { createContext, useEffect, useState } from "react";
import { View } from "react-native";

interface ThemeContextType {
  theme: "light" | "dark";
  themePreference: "light" | "dark" | "system";
  setThemePreference: (preference: "light" | "dark" | "system") => void;
}

export const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { colorScheme, setColorScheme } = useColorScheme();
  const [theme, setTheme] = useState<"light" | "dark">(colorScheme ?? "light");
  const [themePreference, setThemePreference] = useState<
    "light" | "dark" | "system"
  >("system");

  useEffect(() => {
    const loadPreference = async () => {
      const savedPreference = await AsyncStorage.getItem("theme_preference");
      if (
        savedPreference === "dark" ||
        savedPreference === "light" ||
        savedPreference === "system"
      ) {
        setThemePreference(savedPreference);
      }
    };
    loadPreference();
  }, []);

  useEffect(() => {
    let effectiveTheme: "light" | "dark";
    if (themePreference === "system") effectiveTheme = colorScheme ?? "light";
    else effectiveTheme = themePreference;

    setTheme(effectiveTheme);
    setColorScheme(effectiveTheme);
  }, [themePreference, colorScheme]);

  const handleSetThemePreference = async (
    preference: "light" | "dark" | "system"
  ) => {
    // Update the preference state
    setThemePreference(preference);
    // Save the new preference to storage
    await AsyncStorage.setItem("theme_preference", preference);
  };

  const currentColors = Colors[theme];
  return (
    <ThemeContext.Provider
      value={{
        theme,
        themePreference,
        setThemePreference: handleSetThemePreference,
      }}
    >
      <View
        data-mode={theme}
        style={{ flex: 1, backgroundColor: currentColors.card }}
      >
        {children}
      </View>
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
