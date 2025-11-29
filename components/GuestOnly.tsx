import React, { ReactNode, useEffect } from "react";
import { useUser } from "../hooks/useUser";
import { useRouter } from "expo-router";
import { ActivityIndicator, View } from "react-native";

const GuestOnly = ({ children }: { children: ReactNode }) => {
  const { user, authChecked } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!authChecked) return;

    // If logged in → send to appropriate dashboard
    if (user) {
      if (user.type?.toLowerCase() === "admin") {
        router.replace("/(admin_dashboard)/admin_home");
      } else {
        router.replace("/(dashboard)/home");
      }
    }

  }, [authChecked, user]);

  if (!authChecked) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  // user = null → show GuestOnly screens
  return <>{children}</>;
};

export default GuestOnly;
