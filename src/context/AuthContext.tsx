"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

export type User = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  password: string;
  sellerId?: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  register: (
    fullName: string,
    email: string,
    phone: string,
    password: string
  ) => boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem(
        "crownmall-logged-in-user"
      );

      if (savedUser) {
        const parsedUser: User = JSON.parse(savedUser);

        const savedUsers = localStorage.getItem(
          "crownmall-users"
        );

        const users: User[] = savedUsers
          ? JSON.parse(savedUsers)
          : [];

        const completeUser = users.find(
          (item) =>
            (parsedUser.id && item.id === parsedUser.id) ||
            (parsedUser.email &&
              item.email?.toLowerCase() ===
                parsedUser.email.toLowerCase())
        );

        if (completeUser) {
          localStorage.setItem(
            "crownmall-logged-in-user",
            JSON.stringify(completeUser)
          );

          setUser(completeUser);
        } else if (
          parsedUser &&
          typeof parsedUser.fullName === "string" &&
          parsedUser.fullName.trim()
        ) {
          setUser(parsedUser);
        } else {
          localStorage.removeItem(
            "crownmall-logged-in-user"
          );

          setUser(null);
        }
      }
    } catch (error) {
      console.error(
        "CROWNMALL: Failed to restore user:",
        error
      );

      localStorage.removeItem(
        "crownmall-logged-in-user"
      );

      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const register = (
    fullName: string,
    email: string,
    phone: string,
    password: string
  ) => {
    const savedUsers = localStorage.getItem(
      "crownmall-users"
    );

    const users: User[] = savedUsers
      ? JSON.parse(savedUsers)
      : [];

    const existingUser = users.find(
      (item) =>
        item.email.toLowerCase() === email.toLowerCase()
    );

    if (existingUser) {
      return false;
    }

    const newUser: User = {
      id: "USER-" + Date.now().toString().slice(-8),
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      password,
    };

    localStorage.setItem(
      "crownmall-users",
      JSON.stringify([...users, newUser])
    );

    localStorage.setItem(
      "crownmall-logged-in-user",
      JSON.stringify(newUser)
    );

    setUser(newUser);

    return true;
  };

  const login = (
    email: string,
    password: string
  ) => {
    const savedUsers = localStorage.getItem(
      "crownmall-users"
    );

    const users: User[] = savedUsers
      ? JSON.parse(savedUsers)
      : [];

    const foundUser = users.find(
      (item) =>
        item.email.toLowerCase() ===
          email.toLowerCase() &&
        item.password === password
    );

    if (!foundUser) {
      return false;
    }

    localStorage.setItem(
      "crownmall-logged-in-user",
      JSON.stringify(foundUser)
    );

    setUser(foundUser);

    return true;
  };

  const logout = () => {
    localStorage.removeItem(
      "crownmall-logged-in-user"
    );

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}
