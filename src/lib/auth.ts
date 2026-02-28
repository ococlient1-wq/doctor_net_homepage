"use client";

import { createContext, useContext } from "react";
import { Doctor } from "@/types";

export interface AuthState {
  user: Doctor | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

export const AuthContext = createContext<AuthState>({
  user: null,
  isLoggedIn: false,
  login: () => false,
  logout: () => {},
});

export function useAuth() {
  return useContext(AuthContext);
}
