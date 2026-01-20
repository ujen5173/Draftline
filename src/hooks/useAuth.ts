"use client";

import { useCallback, useEffect, useRef } from "react";
import { authService } from "../services/auth-service";
import { hydrateAuthStore, useAuthStore } from "../store/auth-store";

type AuthCredentials = {
  email: string;
  password: string;
};

export const useAuth = () => {
  const didHydrate = useRef(false);
  const { user, token, setSession, clearSession, isInitializing } =
    useAuthStore();

  useEffect(() => {
    if (!didHydrate.current) {
      hydrateAuthStore();
      didHydrate.current = true;
    }
  }, []);

  const login = useCallback(async (credentials: AuthCredentials) => {
    const response = await authService.login(credentials);
    setSession({ user: response.user, token: response.token });
  }, [setSession]);

  const register = useCallback(async (credentials: AuthCredentials) => {
    const response = await authService.register(credentials);
    setSession({ user: response.user, token: response.token });
  }, [setSession]);

  const logout = useCallback(() => {
    clearSession();
  }, [clearSession]);

  const isAuthenticated = !!user && !!token;

  return {
    user,
    token,
    isAuthenticated,
    isInitializing,
    login,
    register,
    logout,
  };
};

