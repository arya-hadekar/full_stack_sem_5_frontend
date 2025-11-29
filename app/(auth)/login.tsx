// login.tsx
import {
  ActivityIndicator,
  Button,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import React, { useState, useEffect } from "react";
import { Link, useRouter } from "expo-router";
import { useDispatch, useSelector } from "react-redux";
import {
  loginUser,
  selectUser,
  selectAuthChecked,
  selectUserError,
} from "../../store/userSlice";
import type { AppDispatch } from "../../store/store";

import { useAppSelector } from "../../store/hooks";
import { selectTheme } from "../../store/themeSlice";
import { DarkTheme, LightTheme } from "../../store/colors";

const LoginScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loadingLocal, setLoadingLocal] = useState(false);

  const user = useSelector(selectUser);
  const authChecked = useSelector(selectAuthChecked);
  const error = useSelector(selectUserError);

  // THEME
  const theme = useAppSelector(selectTheme);
  const colors = theme === "dark" ? DarkTheme : LightTheme;

  useEffect(() => {
    if (authChecked && user) {
      if (user.type?.toLowerCase() === "admin") {
        router.replace("/(admin_dashboard)/admin_home");
      } else {
        router.replace("/(dashboard)/home");
      }
    }
  }, [authChecked, user]);
1
  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please fill all fields.");
      return;
    }
    setLoadingLocal(true);

    try {
      const resultAction = await dispatch(loginUser({ email, password }));
      if (!loginUser.fulfilled.match(resultAction)) {
        alert(resultAction.payload || "Login failed!");
      }
    } finally {
      setLoadingLocal(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.myview, { backgroundColor: colors.background }]}
    >
      <Text style={[styles.title, { color: colors.text }]}>Login</Text>

      <TextInput
        style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
        placeholder="Email"
        placeholderTextColor={theme === "dark" ? "#999" : "#555"}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      <TextInput
        secureTextEntry
        style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
        placeholder="Password"
        placeholderTextColor={theme === "dark" ? "#999" : "#555"}
        value={password}
        onChangeText={setPassword}
      />

      {loadingLocal ? (
        <ActivityIndicator size="small" color={colors.text} />
      ) : (
        <Button title="Login" onPress={handleLogin} />
      )}

      <Link href="/register" style={styles.link}>
        <Text style={{ color: colors.text }}>Register Instead?</Text>
      </Link>

      {error ? <Text style={{ color: "red", marginTop: 10 }}>{error}</Text> : null}
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  myview: {
    marginHorizontal: 20,
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    marginVertical: 8,
    height: 50,
    borderRadius: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
  },
  link: {
    marginTop: 20,
    textAlign: "center",
  },
});
