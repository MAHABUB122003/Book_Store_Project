import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "../firebase/firebase.config";
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from "firebase/auth";
import axios from "axios";
import getBaseUrl from "../utils/baseURL";

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext)
}

const googleProvider = new GoogleAuthProvider();

// authProvider
export const AuthProvide = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const syncUserToBackend = async (user) => {
        try {
            await axios.post(`${getBaseUrl()}/api/auth/register`, {
                email: user.email,
                name: user.displayName || user.email?.split("@")[0],
                photo: user.photoURL || "",
            }, {
                headers: { 'Content-Type': 'application/json' },
            });
        } catch (error) {
            console.error("Failed to sync user to backend", error);
        }
    };

    // register a user
    const registerUser = async (email, password) => {
        const result = await createUserWithEmailAndPassword(auth, email, password);
        await syncUserToBackend(result.user);
        return result;
    }

    // login the user
    const loginUser = async (email, password) => {
        const result = await signInWithEmailAndPassword(auth, email, password);
        await syncUserToBackend(result.user);
        return result;
    }

    // sing up with google
    const signInWithGoogle = async () => {
        const result = await signInWithPopup(auth, googleProvider);
        await syncUserToBackend(result.user);
        return result;
    }

    // logout the user
    const logout = () => {
        return signOut(auth)
    }

    // manage user
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setCurrentUser(user);
            setLoading(false);
            if (user) {
                syncUserToBackend(user);
            }
        });

        return () => unsubscribe();
    }, [])

    const value = {
        currentUser,
        loading,
        registerUser,
        loginUser,
        signInWithGoogle,
        logout
    }
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}
