import React, { ReactNode, useEffect } from "react";
import { useUser } from "../hooks/useUser";
import { useRouter } from "expo-router";
import { ActivityIndicator, View } from "react-native";

const UserOnly = ({ children }: { children: ReactNode }) => {
  const { user, authChecked } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!authChecked) return;

    if (!user) {
      router.replace("/login");
    }

    // If admin somehow enters student dashboard
    if (user?.type?.toLowerCase() === "admin") {
      router.replace("/(admin_dashboard)/admin_home");
    }

  }, [authChecked, user]);

  if (!authChecked || !user) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return <>{children}</>;
};

export default UserOnly;
