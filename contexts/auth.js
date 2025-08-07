import React, { createContext, useState, useContext, useEffect } from "react";
import Cookies from "js-cookie";
import { useRouter } from 'next/router';

//api here is an axios instance which has the baseURL set according to the env.
import api from "@services/api";
import { DELIMITER, PATH_NAMES } from "@constants/common";

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUserFromCookies = async () => {
      try {
        const token = Cookies.get("token");
        if (token) {
          api.defaults.headers.Authorization = `Bearer ${token}`;
          const { data: user } = await api.get("users/me");
          if (user) setUser(user);
        }
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false);
      }
    };
    loadUserFromCookies();
  }, []);

  const login = async (email, password) => {
    const { data: token } = await api.post("auth/login", { email, password });
    if (token) {
      console.log("Got token");
      Cookies.set("token", token, { expires: 60 });
      api.defaults.headers.Authorization = `Bearer ${token.token}`;
      const { data: user } = await api.get("users/me");
      setUser(user);
      console.log("Got user", user);
    }
  };

  const logout = () => {
    Cookies.remove("token");
    setUser(null);
    delete api.defaults.headers.Authorization;
    router.push(PATH_NAMES.LOGIN);
  };

  const setToken = (token, type) => {
    Cookies.set("token", `${type}${DELIMITER}${token}`, { secure: true });
    api.defaults.headers.Authorization = `Bearer ${type}${DELIMITER}${token}`;
  };

  const updateUser = setUser;

  return (
    <AuthContext.Provider
      value={{ isAuthenticated: !!user, user, login, loading, logout, setToken, updateUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

// Authentication validation
export const ProtectRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter()
  if (isLoading || (!isAuthenticated && router.pathname !== '/')) {
    return <div>You are not authenticated.</div>;
  }
  return children;
};

// HOC
export const withAuth = (Component) => (props) => <ProtectRoute><Component {...props} /></ProtectRoute>;
