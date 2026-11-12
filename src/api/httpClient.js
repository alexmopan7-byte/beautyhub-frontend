const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

// Cliente HTTP compartido por los módulos de BeautyHub.
export async function apiRequest(endpoint, options = {}) {
    const { headers = {}, ...requestOptions } = options;

    const isFormData =
        typeof FormData !== "undefined" &&
        requestOptions.body instanceof FormData;

    const requestHeaders = {
        ...headers,
    };

    // Los datos JSON necesitan este encabezado.
    // FormData no debe establecerlo manualmente:
    // el navegador agrega su boundary automáticamente.
    if (requestOptions.body && !isFormData) {
        requestHeaders["Content-Type"] =
            requestHeaders["Content-Type"] || "application/json";
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...requestOptions,
        credentials: requestOptions.credentials || "include",
        headers: requestHeaders,
    });

    // Algunas respuestas pueden no tener contenido.
    const responseText = await response.text();

    let data = null;

    if (responseText) {
        try {
            data = JSON.parse(responseText);
        } catch {
            data = null;
        }
    }

    if (!response.ok) {
        throw new Error(
            data?.message || "Ha ocurrido un error en la solicitud.",
        );
    }

    return data;
}
