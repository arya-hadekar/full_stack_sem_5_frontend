import { Stack } from "expo-router";
import AppThemeProvider from "../../components/AppThemeProvider";
import GuestOnly from "../../components/GuestOnly";

export default function AuthLayout() {
  return (
    <AppThemeProvider>
      <GuestOnly>
        <Stack screenOptions={{ headerShown: false }} />
      </GuestOnly>
    </AppThemeProvider>
  );
}
