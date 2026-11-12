import { useState } from "react";
import { updateBusinessServiceRequest } from "../api/businessServiceApi";

export function useUpdateBusinessService(businessId) {
    const [isUpdating, setIsUpdating] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    async function updateService(offerId, offerData) {
        setIsUpdating(true);
        setError("");
        setSuccess("");

        try {
            const response = await updateBusinessServiceRequest(
                businessId,
                offerId,
                offerData,
            );

            if (!response.success || !response.data) {
                throw new Error(
                    "El servidor devolvió una respuesta inesperada al actualizar el servicio.",
                );
            }

            setSuccess(
                response.message || "El servicio se actualizó correctamente.",
            );

            return response.data;
        } catch (err) {
            setError(err.message || "No fue posible actualizar el servicio.");

            return null;
        } finally {
            setIsUpdating(false);
        }
    }

    return {
        updateService,
        isUpdating,
        error,
        success,
        setError,
        setSuccess,
    };
}
