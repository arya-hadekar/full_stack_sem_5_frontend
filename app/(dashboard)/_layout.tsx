import { Tabs } from "expo-router";
import AppThemeProvider from "../../components/AppThemeProvider";
import UserOnly from "../../components/UserOnly";
import { useAppSelector } from "../../store/hooks";
import { selectTheme } from "../../store/themeSlice";
import { DarkTheme, LightTheme } from "../../store/colors";

export default function DashboardLayout() {
  const theme = useAppSelector(selectTheme);
  const colors = theme === "dark" ? DarkTheme : LightTheme;

  return (
    <AppThemeProvider>
      <UserOnly>
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarStyle: { backgroundColor: colors.card },
            tabBarActiveTintColor: colors.text,
          }}
        />
      </UserOnly>
    </AppThemeProvider>
  );
}
