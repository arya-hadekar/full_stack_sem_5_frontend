import { Stack } from "expo-router";
import { Provider } from "react-redux";
import { smsStore } from "../store/store";

import { UserProvider } from "../context/UserContext";
import AppThemeProvider from "../components/AppThemeProvider";

export default function RootLayout() {
  return (
    <Provider store={smsStore}>
      <UserProvider>
        <AppThemeProvider>
          <Stack screenOptions={{ headerShown: false }} />
        </AppThemeProvider>
      </UserProvider>
    </Provider>
  );
}
