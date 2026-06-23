import { createContext, useContext, useMemo, useState } from "react";
import { loginUser, signupUser, updateProfile } from "../api.js";

const AuthContext = createContext(null);
const STORAGE_KEY = "trafficvision-auth";

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  });

  const saveSession = (nextSession) => {
    setSession(nextSession);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSession));
  };

  const login = async (payload) => {
    const response = await loginUser(payload);
    saveSession(response);
    return response;
  };

  const signup = async (payload) => {
    const response = await signupUser(payload);
    saveSession(response);
    return response;
  };

  const logout = () => {
    setSession(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const updateUser = async (payload) => {
    const user = await updateProfile(payload);
    const nextSession = { ...session, user };
    saveSession(nextSession);
    return user;
  };

  const value = useMemo(
    () => ({
      user: session?.user || null,
      token: session?.token || "",
      isAuthenticated: Boolean(session?.token),
      login,
      signup,
      logout,
      updateUser,
    }),
    [session],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
