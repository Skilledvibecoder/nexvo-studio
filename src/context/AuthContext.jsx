import { createContext, useContext, useEffect, useState } from "react";
import { auth, db } from "../firebase";
import {
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence,
} from "firebase/auth";

import { doc, getDoc } from "firebase/firestore";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const setupAuth = async () => {
      try {
        await setPersistence(auth, browserLocalPersistence);

        const unsubscribe = onAuthStateChanged(auth, async (user) => {
          try {
            setCurrentUser(user);

            if (user) {
              const adminRef = doc(db, "users", user.uid);
              const adminSnap = await getDoc(adminRef);

              if (
                adminSnap.exists() &&
                adminSnap.data().role === "admin" &&
                adminSnap.data().status !== "deleted"
              ) {
                setUserRole("admin");
                setLoading(false);
                return;
              }

              const clientRef = doc(db, "clients", user.uid);
              const clientSnap = await getDoc(clientRef);

              if (
                clientSnap.exists() &&
                clientSnap.data().role === "client" &&
                clientSnap.data().status !== "deleted"
              ) {
                setUserRole("client");
              } else {
                setUserRole(null);
              }
            } else {
              setUserRole(null);
            }
          } catch (error) {
            console.log("Auth Error:", error);
            setUserRole(null);
          }

          setLoading(false);
        });

        return unsubscribe;
      } catch (error) {
        console.log(error);
        setLoading(false);
      }
    };

    setupAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ currentUser, userRole, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}