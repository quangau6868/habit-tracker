import React, { createContext, useContext, useEffect, useState } from "react";

type User = {
  id: string;
  email: string;
  name?: string;
};

type AuthContextType = {
  user: User | null;
  signIn: (email: string, password: string) => Promise<string | null>;
  signUp: (email: string, password: string) => Promise<string | null>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // optional: mock persisted session using localStorage-like (AsyncStorage) — simplified skipped
  useEffect(() => {
    // nothing: start unauthenticated
  }, []);

  const signIn = async (email: string, password: string) => {
    // mock: any email/password accepted except empty
    if (!email.includes("@")) return "Invalid email";
    // produce fake user
    setUser({ id: "u_" + Date.now(), email, name: email.split("@")[0] });
    return null;
  };

  const signUp = async (email: string, password: string) => {
    if (!email.includes("@")) return "Invalid email";
    setUser({ id: "u_" + Date.now(), email, name: email.split("@")[0] });
    return null;
  };

  const signOut = async () => {
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, signIn, signUp, signOut }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
