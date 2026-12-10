import { apiRequest } from "../../../api/httpClient";

// Consultar las ofertas de un negocio.
// Requiere sesión autenticada.
export function getBusinessServicesRequest(businessId) {
    return apiRequest(
        `/services/businesses/${encodeURIComponent(businessId)}/offers`,
        { method: "GET" },
    );
}

// Publicar una oferta de servicio.
export function createBusinessServiceRequest(businessId, offerData) {
    return apiRequest(
        `/services/businesses/${encodeURIComponent(businessId)}/offers`,
        {
            method: "POST",
            body: JSON.stringify(offerData),
        },
    );
}

// Actualizar una oferta existente.
export function updateBusinessServiceRequest(businessId, offerId, offerData) {
    return apiRequest(
        `/services/businesses/${encodeURIComponent(businessId)}/offers/${encodeURIComponent(offerId)}`,
        {
            method: "PATCH",
            body: JSON.stringify(offerData),
        },
    );
}

// Activar o desactivar una oferta.
export function updateBusinessServiceAvailabilityRequest(
    businessId,
    offerId,
    isAvailable,
) {
    return apiRequest(
        `/services/businesses/${encodeURIComponent(businessId)}/offers/${encodeURIComponent(offerId)}/availability`,
        {
            method: "PATCH",
            body: JSON.stringify({ isAvailable }),
        },
    );
}

// Consultar las ofertas disponibles de un negocio.
// Es una consulta pública.
export function getPublicBusinessServicesRequest(businessId) {
    return apiRequest(
        `/services/businesses/${encodeURIComponent(businessId)}/public-offers`,
        { method: "GET" },
    );
}

// Buscar ofertas de servicios en todos los establecimientos.
// Es una consulta pública.

export function searchPublicBusinessServicesRequest(
    query = "",
    categoryId = null,
) {
    const params = new URLSearchParams();

    if (query.trim()) {
        params.set("q", query.trim());
    }

    if (categoryId) {
        params.set("categoryId", categoryId);
    }

    return apiRequest(`/services/search?${params.toString()}`, {
        method: "GET",
    });
}
