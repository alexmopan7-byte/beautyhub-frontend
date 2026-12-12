import { useEffect, useState } from "react";

import { getBusinessByIdRequest } from "../../../api/businessApi";

import { getPublicBusinessServicesRequest } from "../api/businessServiceApi";

import { getBusinessServiceImagesRequest } from "../api/businessServiceImageApi";

export function useBusinessServiceDetail(businessId, offerId) {
    const [business, setBusiness] = useState(null);
    const [service, setService] = useState(null);
    const [isLoading, setIsLoading] = useState(Boolean(businessId && offerId));
    const [error, setError] = useState(
        businessId && offerId
            ? ""
            : "No se indicó el servicio que deseas consultar.",
    );
    const [imagesError, setImagesError] = useState("");

    useEffect(() => {
        let isMounted = true;

        async function loadServiceDetail() {
            setIsLoading(true);
            setError("");
            setImagesError("");
            setBusiness(null);
            setService(null);

            try {
                // Consultamos el negocio y sus ofertas públicas.
                const [businessResponse, servicesResponse] = await Promise.all([
                    getBusinessByIdRequest(businessId),
                    getPublicBusinessServicesRequest(businessId),
                ]);

                const publicServices = servicesResponse.data ?? [];

                // Localizamos la oferta solicitada.
                const selectedService = publicServices.find(
                    (item) => String(item.id) === String(offerId),
                );

                if (!isMounted) return;

                setBusiness(businessResponse.data);

                if (!selectedService) {
                    setError("Este servicio no está disponible o no existe.");
                    return;
                }

                // Consultamos las imágenes de la oferta seleccionada.
                let serviceImages = [];

                try {
                    const imagesResponse =
                        await getBusinessServiceImagesRequest(
                            businessId,
                            offerId,
                        );

                    serviceImages = imagesResponse.data ?? [];
                } catch (imageError) {
                    console.error(
                        "No fue posible cargar las imágenes del servicio:",
                        imageError,
                    );

                    if (isMounted) {
                        setImagesError(
                            "No fue posible cargar las imágenes del servicio.",
                        );
                    }
                }

                if (isMounted) {
                    setService({
                        ...selectedService,
                        images: serviceImages,
                    });
                }
            } catch (err) {
                if (isMounted) {
                    setError(
                        err.message ||
                            "No fue posible cargar los detalles del servicio.",
                    );
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        if (businessId && offerId) {
            loadServiceDetail();
        }

        return () => {
            isMounted = false;
        };
    }, [businessId, offerId]);

    return {
        business,
        service,
        isLoading,
        error,
        imagesError,
    };
}
