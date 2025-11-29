// components/ThemeToggle.tsx
import React from "react";
import { View, Text, Switch, StyleSheet } from "react-native";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { toggleTheme, selectTheme } from "../store/themeSlice";
import { DarkTheme, LightTheme } from "../store/colors";

export default function ThemeToggle() {
  const theme = useAppSelector(selectTheme);
  const dispatch = useAppDispatch();

  const colors = theme === "dark" ? DarkTheme : LightTheme;

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.text }]}>
        {theme === "light" ? "🌞 Light" : "🌙 Dark"}
      </Text>

      <Switch
        value={theme === "dark"}
        onValueChange={() => {
        dispatch(toggleTheme());
         }} // ✅ FIXED
        thumbColor={theme === "dark" ? "#fff" : "#f4f3f4"}
        trackColor={{
          false: "#ccc",
          true: "#6a5acd",
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 15,
    paddingTop: 10,
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
  },
});
