import { useCallback, useEffect, useState } from "react";
import {
    getBusinessServicesRequest,
    updateBusinessServiceAvailabilityRequest,
} from "../api/businessServiceApi";

export function useBusinessServices(businessId) {
    const [services, setServices] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let isMounted = true;

        async function loadBusinessServices() {
            if (!businessId) {
                setServices([]);
                setError("");
                setIsLoading(false);
                return;
            }

            setIsLoading(true);
            setError("");

            try {
                const response = await getBusinessServicesRequest(businessId);

                if (!response.success || !Array.isArray(response.data)) {
                    throw new Error(
                        "El servidor devolvió una respuesta inesperada al consultar los servicios.",
                    );
                }

                if (isMounted) {
                    setServices(response.data);
                }
            } catch (err) {
                if (isMounted) {
                    setServices([]);
                    setError(
                        err.message ||
                            "No fue posible cargar los servicios del negocio.",
                    );
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        loadBusinessServices();

        return () => {
            isMounted = false;
        };
    }, [businessId]);

    const addService = useCallback((newService) => {
        setServices((currentServices) => {
            const alreadyExists = currentServices.some(
                (service) => service.id === newService.id,
            );

            if (alreadyExists) {
                return currentServices;
            }

            return [...currentServices, newService].sort((a, b) =>
                (a.serviceName ?? "").localeCompare(b.serviceName ?? "", "es"),
            );
        });
    }, []);

    const updateService = useCallback((updatedService) => {
        setServices((currentServices) =>
            currentServices.map((service) =>
                service.id === updatedService.id ? updatedService : service,
            ),
        );
    }, []);

    const changeServiceAvailability = useCallback(
        async (serviceId, isAvailable) => {
            try {
                const response = await updateBusinessServiceAvailabilityRequest(
                    businessId,
                    serviceId,
                    isAvailable,
                );

                if (!response.success || !response.data) {
                    throw new Error(
                        "El servidor devolvió una respuesta inesperada al cambiar la disponibilidad.",
                    );
                }

                updateService(response.data);

                return true;
            } catch (err) {
                throw new Error(
                    err.message ||
                        "No fue posible cambiar la disponibilidad del servicio.",
                    { cause: err },
                );
            }
        },
        [businessId, updateService],
    );

    return {
        services,
        isLoading,
        error,
        addService,
        updateService,
        changeServiceAvailability,
    };
}
