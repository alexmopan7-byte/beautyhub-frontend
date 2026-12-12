import { useCallback, useEffect, useState } from "react";

import {
    getBusinessServiceOptionsRequest,
    createBusinessServiceOptionRequest,
    updateBusinessServiceOptionRequest,
    updateBusinessServiceOptionAvailabilityRequest,
} from "../api/businessServiceOptionApi";

export function useBusinessServiceOptions(businessId, offerId) {
    const [options, setOptions] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [updatingAvailabilityId, setUpdatingAvailabilityId] = useState(null);
    const [error, setError] = useState("");

    // Consultar alternativas sin modificar estados.
    const fetchOptions = useCallback(async () => {
        const response = await getBusinessServiceOptionsRequest(
            businessId,
            offerId,
        );

        return response.data ?? [];
    }, [businessId, offerId]);

    // Cargar y actualizar las alternativas comerciales.
    const loadOptions = useCallback(async () => {
        if (!businessId || !offerId) {
            setOptions([]);
            setIsLoading(false);
            return;
        }

        setIsLoading(true);
        setError("");

        try {
            const updatedOptions = await fetchOptions();
            setOptions(updatedOptions);
        } catch (err) {
            setError(
                err.message ||
                    "No fue posible cargar las alternativas comerciales.",
            );
        } finally {
            setIsLoading(false);
        }
    }, [businessId, offerId, fetchOptions]);

    useEffect(() => {
        let isActive = true;

        async function loadInitialOptions() {
            if (!businessId || !offerId) {
                return;
            }

            try {
                const initialOptions = await fetchOptions();

                if (!isActive) return;

                setOptions(initialOptions);
                setError("");
            } catch (err) {
                if (!isActive) return;

                setError(
                    err.message ||
                        "No fue posible cargar las alternativas comerciales.",
                );
            } finally {
                if (isActive) {
                    setIsLoading(false);
                }
            }
        }

        loadInitialOptions();

        return () => {
            isActive = false;
        };
    }, [businessId, offerId, fetchOptions]);

    // Crear una alternativa comercial.
    const addOption = async (optionData) => {
        setIsSaving(true);
        setError("");

        try {
            const response = await createBusinessServiceOptionRequest(
                businessId,
                offerId,
                optionData,
            );

            await loadOptions();

            return response;
        } catch (err) {
            setError(
                err.message || "No fue posible crear la alternativa comercial.",
            );
            throw err;
        } finally {
            setIsSaving(false);
        }
    };

    // Actualizar una alternativa comercial.
    const updateOption = async (optionId, optionData) => {
        setIsSaving(true);
        setError("");

        try {
            const response = await updateBusinessServiceOptionRequest(
                businessId,
                offerId,
                optionId,
                optionData,
            );

            await loadOptions();

            return response;
        } catch (err) {
            setError(
                err.message ||
                    "No fue posible actualizar la alternativa comercial.",
            );
            throw err;
        } finally {
            setIsSaving(false);
        }
    };

    // Activar o desactivar una alternativa.
    const changeOptionAvailability = async (optionId, isAvailable) => {
        setUpdatingAvailabilityId(optionId);
        setError("");

        try {
            const response =
                await updateBusinessServiceOptionAvailabilityRequest(
                    businessId,
                    offerId,
                    optionId,
                    isAvailable,
                );

            await loadOptions();

            return response;
        } catch (err) {
            setError(
                err.message ||
                    "No fue posible cambiar la disponibilidad de la alternativa.",
            );
            throw err;
        } finally {
            setUpdatingAvailabilityId(null);
        }
    };

    return {
        options,
        isLoading,
        isSaving,
        updatingAvailabilityId,
        error,
        loadOptions,
        addOption,
        updateOption,
        changeOptionAvailability,
    };
}
