import { createContext, useCallback, useEffect, useState } from "react";

import {
    loginRequest,
    logoutRequest,
    getCurrentUserRequest,
    updateProfileRequest,
} from "../api/authApi";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    // Restaurar la sesión cuando se inicia la aplicación.
    useEffect(() => {
        let isMounted = true;

        async function restoreSession() {
            try {
                const currentUser = await getCurrentUserRequest();

                if (isMounted) {
                    setUser(currentUser);
                }
            } catch {
                // Si no hay sesión válida, el usuario queda desconectado.
                if (isMounted) {
                    setUser(null);
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        restoreSession();

        return () => {
            isMounted = false;
        };
    }, []);

    // Iniciar sesión con el backend.
    const login = useCallback(async (email, password) => {
        setIsLoading(true);

        try {
            const response = await loginRequest(email, password);

            setUser(response.user);

            return response;
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Actualizar los datos personales en el backend y en el estado global.
    const updateProfile = useCallback(async (profileData) => {
        const updatedUser = await updateProfileRequest(profileData);

        // Actualiza al usuario en toda la aplicación.
        setUser(updatedUser);

        return updatedUser;
    }, []);

    // Cerrar sesión en el backend y limpiar el estado local.
    const logout = useCallback(async () => {
        setIsLoading(true);

        try {
            await logoutRequest();
        } finally {
            setUser(null);
            setIsLoading(false);
        }
    }, []);

    const value = {
        user,
        isLoading,
        isAuthenticated: Boolean(user),
        login,
        updateProfile,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    );
}
