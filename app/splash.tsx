import { View, ActivityIndicator } from "react-native";
import React, { useEffect } from "react";
import { useUser } from "../hooks/useUser";
import { useRouter } from "expo-router";

import { useAppSelector } from "../store/hooks";
import { selectTheme } from "../store/themeSlice";
import { DarkTheme, LightTheme } from "../store/colors";

export default function Splash() {
  const { user, authChecked } = useUser();
  const router = useRouter();

  // THEME
  const theme = useAppSelector(selectTheme);
  const colors = theme === "dark" ? DarkTheme : LightTheme;

  useEffect(() => {
    if (!authChecked) return;

    if (!user) {
      router.replace("/login");
      return;
    }

    if (user.type?.toLowerCase() === "admin") {
      router.replace("/(admin_dashboard)/admin_home");
    } else {
      router.replace("/(dashboard)/home");
    }
  }, [authChecked, user]);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.background,
      }}
    >
      <ActivityIndicator size="large" color={colors.text} />
    </View>
  );
}
