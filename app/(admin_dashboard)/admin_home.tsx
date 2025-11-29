import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { useSelector } from "react-redux";
import { selectUser } from "../../store/userSlice";

import { useAppSelector } from "../../store/hooks";
import { selectTheme } from "../../store/themeSlice";
import { DarkTheme, LightTheme } from "../../store/colors";

const Home = () => {
  const user = useSelector(selectUser);

  const theme = useAppSelector(selectTheme);
  const colors = theme === "dark" ? DarkTheme : LightTheme;

  return (
    <View style={[styles.myview, { backgroundColor: colors.background }]}>
      <Text style={{ color: colors.text }}>Home Tab</Text>

      {user && (
        <Text style={{ color: colors.text }}>Welcome {user.name}</Text>
      )}
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  myview: {
    marginHorizontal: 20,
    flex: 1,
    justifyContent: "center",
  },
});
