import React, { createContext, useContext, useEffect, useState } from "react";
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut 
} from "firebase/auth";
import { auth } from "../services/firebase";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if we have real Firebase keys. If not, use mock auth for demo purposes.
  const isMock = !import.meta.env.VITE_FIREBASE_API_KEY;

  function signup(email, password) {
    if (isMock) {
      const mockUser = { uid: "mock-uid-123", email };
      setCurrentUser(mockUser);
      localStorage.setItem("mockUser", JSON.stringify(mockUser));
      return Promise.resolve(mockUser);
    }
    return createUserWithEmailAndPassword(auth, email, password);
  }

  function login(email, password) {
    if (isMock) {
      const mockUser = { uid: "mock-uid-123", email };
      setCurrentUser(mockUser);
      localStorage.setItem("mockUser", JSON.stringify(mockUser));
      return Promise.resolve(mockUser);
    }
    return signInWithEmailAndPassword(auth, email, password);
  }

  function logout() {
    if (isMock) {
      setCurrentUser(null);
      localStorage.removeItem("mockUser");
      return Promise.resolve();
    }
    return signOut(auth);
  }

  useEffect(() => {
    if (isMock) {
      const storedUser = localStorage.getItem("mockUser");
      if (storedUser) {
        setCurrentUser(JSON.parse(storedUser));
      }
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, [isMock]);

  const value = {
    currentUser,
    login,
    signup,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
