const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

// Función reutilizable para comunicarnos con el backend.
async function apiRequest(endpoint, options = {}) {
    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Ha ocurrido un error en la solicitud.",
        );
    }

    return data;
}

// Inicio de sesión real.
export async function loginRequest(email, password) {
    const data = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
    });

    return { user: data.user };
}

// Consulta la sesión existente al cargar la aplicación.
export async function getCurrentUserRequest() {
    const data = await apiRequest("/auth/me", {
        method: "GET",
    });

    return data.user;
}

// Actualiza los datos personales del usuario autenticado.
export async function updateProfileRequest(profileData) {
    const data = await apiRequest("/auth/me", {
        method: "PATCH",
        body: JSON.stringify(profileData),
    });

    return data.user;
}

// Cierre de sesión real.
export async function logoutRequest() {
    return apiRequest("/auth/logout", {
        method: "POST",
    });
}

// Registrar una cuenta nueva en el backend.
export async function registerRequest(userData) {
    return apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify(userData),
    });
}
