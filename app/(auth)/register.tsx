// register.tsx
import {
  ActivityIndicator,
  Button,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import React, { useState } from "react";
import { Link, useRouter } from "expo-router";
import { useDispatch, useSelector } from "react-redux";
import { Picker } from "@react-native-picker/picker";

import { registerUser, selectUserError } from "../../store/userSlice";
import type { AppDispatch } from "../../store/store";

import { useAppSelector } from "../../store/hooks";
import { selectTheme } from "../../store/themeSlice";
import { DarkTheme, LightTheme } from "../../store/colors";

const RegisterScreen = () => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const error = useSelector(selectUserError);

  // THEME
  const theme = useAppSelector(selectTheme);
  const colors = theme === "dark" ? DarkTheme : LightTheme;

  // Form fields
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("male");
  const [type, setType] = useState("student");
  const [mobileNumber, setMobileNumber] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loadingLocal, setLoadingLocal] = useState(false);

  const handleRegister = async () => {
    if (!name || !dob || !gender || !type || !mobileNumber || !email || !password) {
      alert("Please fill all fields.");
      return;
    }

    setLoadingLocal(true);

    const payload = {
      name,
      dateOfBirth: dob,
      gender,
      type,
      mobileNumber,
      email,
      password,
    };

    const resultAction = await dispatch(registerUser(payload));

    if (registerUser.fulfilled.match(resultAction)) {
      alert("Registration Successful!");
      router.replace("/login");
    } else {
      alert(resultAction.payload || "Registration Failed!");
    }

    setLoadingLocal(false);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.myview, { backgroundColor: colors.background }]}
    >
      <Text style={[styles.title, { color: colors.text }]}>Register</Text>

      {/* Full Name */}
      <TextInput
        style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
        placeholder="Full Name"
        placeholderTextColor={theme === "dark" ? "#aaa" : "#666"}
        value={name}
        onChangeText={setName}
      />

      {/* Date of Birth */}
      <TextInput
        style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
        placeholder="Date of Birth (YYYY-MM-DD)"
        placeholderTextColor={theme === "dark" ? "#aaa" : "#666"}
        value={dob}
        onChangeText={setDob}
      />

      {/* Mobile Number */}
      <TextInput
        style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
        placeholder="Mobile Number"
        placeholderTextColor={theme === "dark" ? "#aaa" : "#666"}
        value={mobileNumber}
        onChangeText={setMobileNumber}
        keyboardType="numeric"
      />

      {/* Gender Dropdown */}
      <View style={styles.dropdownWrapper}>
        <Picker
          selectedValue={gender}
          onValueChange={(itemValue) => setGender(itemValue)}
          style={[styles.dropdown, { color: colors.text }]}
        >
          <Picker.Item label="Male" value="male" />
          <Picker.Item label="Female" value="female" />
          <Picker.Item label="Other" value="other" />
        </Picker>
      </View>

      {/* User Type Dropdown */}
      <View style={styles.dropdownWrapper}>
        <Picker
          selectedValue={type}
          onValueChange={(itemValue) => setType(itemValue)}
          style={[styles.dropdown, { color: colors.text }]}
        >
          <Picker.Item label="Student" value="student" />
          <Picker.Item label="Admin" value="admin" />
          <Picker.Item label="Teacher" value="teacher" />
        </Picker>
      </View>

      {/* Email */}
      <TextInput
        style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
        placeholder="Email"
        placeholderTextColor={theme === "dark" ? "#aaa" : "#666"}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      {/* Password */}
      <TextInput
        secureTextEntry
        style={[styles.input, { backgroundColor: colors.card, color: colors.text }]}
        placeholder="Password"
        placeholderTextColor={theme === "dark" ? "#aaa" : "#666"}
        value={password}
        onChangeText={setPassword}
      />

      {loadingLocal ? (
        <ActivityIndicator size="small" color={colors.text} />
      ) : (
        <Button title="Register" onPress={handleRegister} />
      )}

      <Link href="/login" style={styles.link}>
        <Text style={{ color: colors.text }}>Already have an account? Login</Text>
      </Link>

      {error && <Text style={{ color: "red", marginTop: 10 }}>{error}</Text>}
    </KeyboardAvoidingView>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({
  myview: {
    flex: 1,
    justifyContent: "center",
    marginHorizontal: 20,
  },
  title: {
    fontSize: 30,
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
  dropdownWrapper: {
    borderWidth: 1,
    borderRadius: 8,
    marginVertical: 8,
  },
  dropdown: {
    height: 50,
    width: "100%",
  },
  link: {
    marginTop: 20,
    textAlign: "center",
  },
});
