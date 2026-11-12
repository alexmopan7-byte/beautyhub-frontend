import { apiRequest } from "../../../api/httpClient";

// Crear una alternativa comercial.
export function createBusinessServiceOptionRequest(
    businessId,
    offerId,
    optionData,
) {
    return apiRequest(
        `/services/businesses/${encodeURIComponent(businessId)}/offers/${encodeURIComponent(offerId)}/options`,
        {
            method: "POST",
            body: JSON.stringify(optionData),
        },
    );
}

// Consultar las alternativas comerciales de una oferta.
export function getBusinessServiceOptionsRequest(businessId, offerId) {
    return apiRequest(
        `/services/businesses/${encodeURIComponent(businessId)}/offers/${encodeURIComponent(offerId)}/options`,
        {
            method: "GET",
        },
    );
}

// Actualizar parcialmente una alternativa comercial.
export function updateBusinessServiceOptionRequest(
    businessId,
    offerId,
    optionId,
    optionData,
) {
    return apiRequest(
        `/services/businesses/${encodeURIComponent(businessId)}/offers/${encodeURIComponent(offerId)}/options/${encodeURIComponent(optionId)}`,
        {
            method: "PATCH",
            body: JSON.stringify(optionData),
        },
    );
}

// Activar o desactivar una alternativa comercial.
export function updateBusinessServiceOptionAvailabilityRequest(
    businessId,
    offerId,
    optionId,
    isAvailable,
) {
    return apiRequest(
        `/services/businesses/${encodeURIComponent(businessId)}/offers/${encodeURIComponent(offerId)}/options/${encodeURIComponent(optionId)}/availability`,
        {
            method: "PATCH",
            body: JSON.stringify({ isAvailable }),
        },
    );
}
