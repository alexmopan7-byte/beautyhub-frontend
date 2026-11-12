import { useState } from "react";
import { createBusinessServiceRequest } from "../api/businessServiceApi";

export function useCreateBusinessService(businessId) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    async function createService(offerData) {
        setIsSubmitting(true);
        setError("");
        setSuccess("");

        try {
            const response = await createBusinessServiceRequest(
                businessId,
                offerData,
            );

            if (!response.success || !response.data) {
                throw new Error(
                    "El servidor devolvió una respuesta inesperada al publicar el servicio.",
                );
            }

            setSuccess(
                response.message || "El servicio se publicó correctamente.",
            );

            return response.data;
        } catch (err) {
            setError(err.message || "No fue posible publicar el servicio.");

            return null;
        } finally {
            setIsSubmitting(false);
        }
    }

    return {
        createService,
        isSubmitting,
        error,
        success,
        setError,
        setSuccess,
    };
}
