import { Tabs } from "expo-router";
import AppThemeProvider from "../../components/AppThemeProvider";
import AdminUserOnly from "../../components/AdminUserOnly";
import { useAppSelector } from "../../store/hooks";
import { selectTheme } from "../../store/themeSlice";
import { DarkTheme, LightTheme } from "../../store/colors";

export default function AdminLayout() {
  const theme = useAppSelector(selectTheme);
  const colors = theme === "dark" ? DarkTheme : LightTheme;

  return (
    <AppThemeProvider>
      <AdminUserOnly>
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarStyle: { backgroundColor: colors.card },
            tabBarActiveTintColor: colors.text,
          }}
        />
      </AdminUserOnly>
    </AppThemeProvider>
  );
}
