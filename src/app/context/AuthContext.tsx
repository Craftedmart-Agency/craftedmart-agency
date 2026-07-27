"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  onAuthStateChanged,
  User,
  GoogleAuthProvider,
  FacebookAuthProvider,
  UserCredential,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "@/lib/firebase";

// Define allowed user roles
export type UserRole =
  | "normal user"
  | "premium user"
  | "admin user"
  | "team user";

// Extend Firebase User or create a custom type if needed to hold the role in frontend state
export interface CustomUser extends User {
  role?: UserRole;
}

interface AuthContextType {
  user: CustomUser | null;
  loading: boolean;
  setLoading: (loading: boolean) => void;
  createUser: (
    email: string,
    password: string,
    name: string,
    role?: UserRole,
  ) => Promise<User>;
  loginUser: (email: string, password: string) => Promise<User>;
  logoutUser: () => Promise<void>;
  updateUser: (name: string) => Promise<void>;
  googleSignup: () => Promise<UserCredential>;
  facebookSignup: () => Promise<UserCredential>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<CustomUser | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Fetch user role from MongoDB when auth state changes
  const fetchUserRoleFromMongo = async (
    firebaseUser: User,
  ): Promise<UserRole> => {
    try {
      const res = await fetch(`/api/users?uid=${firebaseUser.uid}`);
      const data = await res.json();
      return data?.user_role || "normal user";
    } catch (error) {
      console.error("Failed to fetch user role:", error);
      return "normal user";
    }
  };

  // Monitor auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        const role = await fetchUserRoleFromMongo(currentUser);
        setUser({ ...currentUser, role });
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Helper: Register user in MongoDB with `user_role`
  const registerUserInMongo = async (
    user: User,
    provider: string,
    role: UserRole = "normal user",
  ) => {
    try {
      await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          uid: user.uid,
          name: user.displayName || "",
          email: user.email,
          provider,
          user_role: role, // MongoDB-তে নতুন key
        }),
      });
    } catch (error) {
      console.error("Failed to register user in MongoDB:", error);
    }
  };

  // Register with email/password
  const createUser = async (
    email: string,
    password: string,
    name: string,
    role: UserRole = "normal user",
  ) => {
    setLoading(true);
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );
    await updateProfile(userCredential.user, { displayName: name });

    // Register in MongoDB with role
    await registerUserInMongo(userCredential.user, "email", role);

    setUser({ ...userCredential.user, role });
    setLoading(false);
    return userCredential.user;
  };

  // Login with email/password
  const loginUser = async (email: string, password: string) => {
    setLoading(true);
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password,
    );

    // Check & Register in MongoDB if not exists, then fetch role
    await registerUserInMongo(userCredential.user, "email");
    const role = await fetchUserRoleFromMongo(userCredential.user);

    setUser({ ...userCredential.user, role });
    setLoading(false);
    return userCredential.user;
  };

  // Logout
  const logoutUser = async () => {
    await signOut(auth);
    setUser(null);
  };

  // Update profile
  const updateUser = async (name: string) => {
    if (!auth.currentUser) return;
    await updateProfile(auth.currentUser, { displayName: name });
    setUser((prev) => (prev ? { ...prev } : null));
  };

  const googleProvider = new GoogleAuthProvider();
  const facebookProvider = new FacebookAuthProvider();

  // Google signup/login
  const googleSignup = async (): Promise<UserCredential> => {
    setLoading(true);
    const result = await signInWithPopup(auth, googleProvider);

    await registerUserInMongo(result.user, "google");
    const role = await fetchUserRoleFromMongo(result.user);

    setUser({ ...result.user, role });
    setLoading(false);
    return result;
  };

  // Facebook signup/login
  const facebookSignup = async (): Promise<UserCredential> => {
    setLoading(true);
    const result = await signInWithPopup(auth, facebookProvider);

    await registerUserInMongo(result.user, "facebook");
    const role = await fetchUserRoleFromMongo(result.user);

    setUser({ ...result.user, role });
    setLoading(false);
    return result;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        setLoading,
        createUser,
        loginUser,
        logoutUser,
        updateUser,
        googleSignup,
        facebookSignup,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
