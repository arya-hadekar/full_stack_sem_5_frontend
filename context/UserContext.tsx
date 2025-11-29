import axios from "axios";
import { createContext, useState, ReactNode, useEffect } from "react";
import * as SecureStore from "expo-secure-store";

export interface UserContextType {
  user: any | null;
  authChecked: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (data: any) => Promise<boolean>;
  logout: () => Promise<void>;
}

export const UserContext = createContext<UserContextType | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<any | null>(null);
  const [authChecked, setAuthChecked] = useState<boolean>(false);

  const BASE_URL = "http://192.168.1.3:9099";

  // --------------------------------------
  // LOGIN
  // --------------------------------------
  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await axios.post(`${BASE_URL}/users/sign-in`, {
        email,
        password,
      });

      setUser(response.data);
      await SecureStore.setItemAsync("user", JSON.stringify(response.data));

      return true;
    } catch (error) {
      console.log("❌ LOGIN ERROR:", error);
      return false;
    }
  };

  // --------------------------------------
  // REGISTER
  // --------------------------------------
  const register = async (data: any): Promise<boolean> => {
    try {
      console.log("📤 REGISTER PAYLOAD:", data);

      const response = await axios.post(`${BASE_URL}/users`, data);

      console.log("✅ REGISTER SUCCESS:", response.data);

      return true; // do NOT auto-login
    } catch (error: any) {
      console.log("❌ REGISTER ERROR:", error.response?.data);
      return false;
    }
  };

  // --------------------------------------
  // CHECK LOGIN STATUS
  // --------------------------------------
  const checkLogin = async () => {
    try {
      const stored = await SecureStore.getItemAsync("user");

      if (stored) setUser(JSON.parse(stored));
    } finally {
      setAuthChecked(true);
    }
  };

  // --------------------------------------
  // LOGOUT
  // --------------------------------------
  const logout = async () => {
    await SecureStore.deleteItemAsync("user");
    setUser(null);
  };

  useEffect(() => {
    checkLogin();
  }, []);

  return (
    <UserContext.Provider
      value={{
        user,
        authChecked,
        login,
        register,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
