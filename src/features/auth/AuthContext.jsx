import { createContext, useContext, useState } from "react";
import { CREDENTIALS } from "../../utils/constants";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const login = (email, password, remember) => {
        if (
            email === CREDENTIALS.email &&
            password === CREDENTIALS.password
        ) {
            const userData = { email };

            if (remember) {
                localStorage.setItem("user", JSON.stringify(userData));
            }

            setUser(userData);
            return { success: true };
        }

        return { success: false, message: "Invalid email or password" };
    };

    const logout = () => {
        localStorage.removeItem("user");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
