/* eslint-disable react-refresh/only-export-components */
import api from "./axios";
import { createContext, useState, useEffect, useCallback } from "react";
import { io } from "socket.io-client";
import { getSocketUrl } from "../config/env.js";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);

  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const res = await api.get("/me");
        setUser(res.data.user);
      } catch (error) {
        console.log(
          "No active session:",
          error.response?.data?.message || error.message
        );
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkAuthStatus();
  }, []);

  useEffect(() => {
    if (!user) return;

    const newSocket = io(getSocketUrl(), {
      query: { userId: String(user._id) },
      withCredentials: true,
    });

    const handleOnlineUsers = (users) => {
      setOnlineUsers(users.map(String));
    };

    newSocket.on("getOnlineUsers", handleOnlineUsers);
    // Socket instance must be stored for child components (ChatWindow)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSocket(newSocket);

    return () => {
      newSocket.off("getOnlineUsers", handleOnlineUsers);
      newSocket.close();
      setSocket(null);
      setOnlineUsers([]);
    };
  }, [user]);

  const signup = useCallback(async (name, username, password) => {
    try {
      const response = await api.post("/signup", { name, username, password });
      setUser(response.data.user);
    } catch (error) {
      console.error("Signup failed:", error.response?.data?.message || error.message);
      throw error;
    }
  }, []);

  const login = useCallback(async (username, password) => {
    try {
      const res = await api.post("/login", { username, password });
      setUser(res.data.user);
    } catch (error) {
      console.error("Login failed:", error.response?.data?.message || error.message);
      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.post("/logout");
      setUser(null);
      setAllUsers([]);
    } catch (error) {
      console.error("Logout failed:", error.response?.data?.message || error.message);
    }
  }, []);

  const allUser = useCallback(async () => {
    try {
      const res = await api.get("/allusers");
      setAllUsers(res.data.users || []);
    } catch (error) {
      console.error("Failed to load users:", error.response?.data?.message || error.message);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        socket,
        onlineUsers,
        signup,
        login,
        logout,
        allUser,
        allUsers,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
