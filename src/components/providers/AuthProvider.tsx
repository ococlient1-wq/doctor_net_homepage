"use client";

import { useState, useCallback, ReactNode } from "react";
import { AuthContext } from "@/lib/auth";
import { Doctor } from "@/types";
import { mockDoctorUser } from "@/data/doctors";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Doctor | null>(null);

  const login = useCallback((email: string, _password: string) => {
    if (email === "minsu.kim@email.com") {
      setUser(mockDoctorUser);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
