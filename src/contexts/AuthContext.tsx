import { getProfile } from "@/services/authService";
import { createContext, useState, useEffect, ReactNode } from "react";

interface AuthContextType {
  isAuthenticated: boolean;
  setIsAuthenticated: (value: boolean) => void;
}

export const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  setIsAuthenticated: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticatedState] = useState<boolean>(false);

  useEffect(() => {
  const verify = async () => {
    try {
      await getProfile();
      setIsAuthenticatedState(true);
    } catch {
      setIsAuthenticatedState(false);
    }
  };

  verify();
}, []);


  const setIsAuthenticated = (value: boolean) => {
    setIsAuthenticatedState(value);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, setIsAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};
