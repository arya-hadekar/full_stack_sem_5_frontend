import React from "react";
import { View, StyleSheet } from "react-native";
import { useAppSelector } from "../store/hooks";
import { selectTheme } from "../store/themeSlice";
import { DarkTheme, LightTheme } from "../store/colors";
import ThemeToggle from "./ThemeToggle";

export default function AppThemeProvider({ children }: any) {
  const theme = useAppSelector(selectTheme);
  const colors = theme === "dark" ? DarkTheme : LightTheme;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>

      {/* GLOBAL THEME TOGGLE BUTTON */}
      <ThemeToggle />

      <View style={{ flex: 1 }}>
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 35, // avoid overlap
  },
});
