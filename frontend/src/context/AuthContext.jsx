import { createContext, useContext, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null,
  );

  const [token, setToken] = useState(localStorage.getItem("token") || null);

  const login = async (email, password) => {
    const response = await api.post("/login", { email, password });
    const newToken = response.data?.token || response.data?.data.token;
    const loggedInUser = response.data?.user || response.data?.data.user;

    if (!newToken) {
      throw new Error("Login Token was not found");
    }
    localStorage.setItem("token", newToken);
    setToken(newToken);

    if (loggedInUser) {
      localStorage.setItem("user", JSON.stringify(loggedInUser));
      setUser(loggedInUser);
    }
    return response.data;
  };

  const register = async (name, email, password, password_confirmation) => {
    const response = await api.post("/register", {
      name,
      email,
      password,
      password_confirmation,
    });
    return response.data;
  };
  const logout = async () => {
    try {
      await api.post("/logout");
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setToken(null);
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
