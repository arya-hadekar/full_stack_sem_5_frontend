import {
  ActivityIndicator,
  Button,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useState } from "react";
import { useRouter } from "expo-router";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { logoutUser, selectUser } from "../../store/userSlice";

import { selectTheme } from "../../store/themeSlice";
import { DarkTheme, LightTheme } from "../../store/colors";

const Profile = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const theme = useAppSelector(selectTheme);
  const colors = theme === "dark" ? DarkTheme : LightTheme;

  const handleLogout = async () => {
    setLoading(true);
    try {
      await dispatch(logoutUser());
      router.replace("(auth)/login");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.myview, { backgroundColor: colors.background }]}>
      <Text style={{ color: colors.text }}>Admin Profile Tab</Text>
      <Text style={{ color: colors.text }}>Welcome {user?.email}</Text>

      {loading ? (
        <ActivityIndicator size="small" color={colors.text} />
      ) : (
        <Button title="Logout" onPress={handleLogout} />
      )}
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  myview: {
    marginHorizontal: 20,
    flex: 1,
    justifyContent: "center",
  },
});
