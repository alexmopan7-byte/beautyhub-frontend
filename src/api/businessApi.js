import { apiRequest } from "./httpClient";

// Obtener las categorías disponibles para publicar un negocio.
export function getBusinessCategoriesRequest() {
    return apiRequest("/businesses/categories", {
        method: "GET",
    });
}

// Publicar un negocio asociado al usuario autenticado.
export function publishBusinessRequest(businessData) {
    return apiRequest("/businesses", {
        method: "POST",
        body: JSON.stringify(businessData),
    });
}

// Obtener los negocios asociados al usuario autenticado.
export function getMyBusinessesRequest() {
    return apiRequest("/businesses/mine", {
        method: "GET",
    });
}

// Obtener los detalles de un negocio por su ID.
export function getBusinessByIdRequest(businessId) {
    return apiRequest(`/businesses/${encodeURIComponent(businessId)}`, {
        method: "GET",
    });
}

// Obtener los negocios activos para la exploración pública.
export function getActiveBusinessesRequest() {
    return apiRequest("/businesses", {
        method: "GET",
    });
}

// Actualizar un negocio del usuario autenticado.
export function updateBusinessRequest(businessId, businessData) {
    return apiRequest(`/businesses/${encodeURIComponent(businessId)}`, {
        method: "PATCH",
        body: JSON.stringify(businessData),
    });
}

// Subir una imagen a la galería de un negocio.
export function uploadBusinessImageRequest(businessId, imageFile) {
    const formData = new FormData();
    formData.append("image", imageFile);

    return apiRequest(`/businesses/${encodeURIComponent(businessId)}/images`, {
        method: "POST",
        body: formData,
    });
}

// Obtener las imágenes de la galería de un negocio.
export function getBusinessImagesRequest(businessId) {
    return apiRequest(`/businesses/${encodeURIComponent(businessId)}/images`, {
        method: "GET",
    });
}

// Eliminar una imagen de la galería de un negocio.
export function deleteBusinessImageRequest(businessId, imageId) {
    return apiRequest(
        `/businesses/${encodeURIComponent(businessId)}/images/${encodeURIComponent(imageId)}`,
        {
            method: "DELETE",
        },
    );
}

// Subir o reemplazar la portada de un negocio.
export function uploadBusinessCoverRequest(businessId, imageFile) {
    const formData = new FormData();
    formData.append("image", imageFile);

    return apiRequest(`/businesses/${encodeURIComponent(businessId)}/cover`, {
        method: "POST",
        body: formData,
    });
}

// Eliminar la portada de un negocio.
export function deleteBusinessCoverRequest(businessId) {
    return apiRequest(`/businesses/${encodeURIComponent(businessId)}/cover`, {
        method: "DELETE",
    });
}
