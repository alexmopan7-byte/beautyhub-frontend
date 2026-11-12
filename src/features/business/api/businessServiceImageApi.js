import { apiRequest } from "../../../api/httpClient";

// Consultar las imágenes asociadas a una oferta.
export function getBusinessServiceImagesRequest(businessId, offerId) {
    return apiRequest(
        `/services/businesses/${encodeURIComponent(businessId)}/offers/${encodeURIComponent(offerId)}/images`,
        {
            method: "GET",
        },
    );
}

// Subir una imagen al portafolio general
// o a la galería de una alternativa comercial.
export function uploadBusinessServiceImageRequest(
    businessId,
    offerId,
    imageData,
) {
    const formData = new FormData();

    formData.append("image", imageData.image);

    if (imageData.description) {
        formData.append("description", imageData.description);
    }

    if (imageData.altText) {
        formData.append("altText", imageData.altText);
    }

    const basePath =
        `/services/businesses/${encodeURIComponent(businessId)}` +
        `/offers/${encodeURIComponent(offerId)}`;

    const uploadPath = imageData.optionId
        ? `${basePath}/options/${encodeURIComponent(imageData.optionId)}/images`
        : `${basePath}/images`;

    return apiRequest(uploadPath, {
        method: "POST",
        body: formData,
    });
}

// Eliminar una imagen de la subgalería.
export function deleteBusinessServiceImageRequest(
    businessId,
    offerId,
    imageId,
) {
    return apiRequest(
        `/services/businesses/${encodeURIComponent(businessId)}/offers/${encodeURIComponent(offerId)}/images/${encodeURIComponent(imageId)}`,
        {
            method: "DELETE",
        },
    );
}
