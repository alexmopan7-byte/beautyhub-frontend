import { useEffect, useState } from "react";
import {
    getBusinessByIdRequest,
    getBusinessImagesRequest,
} from "../../../api/businessApi";

import { getPublicBusinessServicesRequest } from "../../business/api/businessServiceApi";

import { getBusinessServiceImagesRequest } from "../../business/api/businessServiceImageApi";

export function useBusinessProfile(businessId) {
    const [business, setBusiness] = useState(null);
    const [images, setImages] = useState([]);
    const [services, setServices] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const [servicesError, setServicesError] = useState("");

    useEffect(() => {
        let isMounted = true;

        async function loadBusiness() {
            setIsLoading(true);
            setError("");
            setServicesError("");
            setBusiness(null);
            setImages([]);
            setServices([]);

            try {
                const [businessResponse, imagesResponse] = await Promise.all([
                    getBusinessByIdRequest(businessId),
                    getBusinessImagesRequest(businessId),
                ]);

                if (isMounted) {
                    setBusiness(businessResponse.data);
                    setImages(imagesResponse.data ?? []);
                }
            } catch (err) {
                if (isMounted) {
                    setError(
                        err.message ||
                            "No fue posible cargar el perfil del negocio.",
                    );
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }

            // Los servicios y sus imágenes se cargan de forma independiente.
            try {
                const servicesResponse =
                    await getPublicBusinessServicesRequest(businessId);

                const publicServices = servicesResponse.data ?? [];

                const servicesWithImages = await Promise.all(
                    publicServices.map(async (service) => {
                        try {
                            const imagesResponse =
                                await getBusinessServiceImagesRequest(
                                    businessId,
                                    service.id,
                                );

                            return {
                                ...service,
                                images: imagesResponse.data ?? [],
                            };
                        } catch (imageError) {
                            console.error(
                                `No fue posible cargar las imágenes de ${service.serviceName}:`,
                                imageError,
                            );

                            return {
                                ...service,
                                images: [],
                            };
                        }
                    }),
                );

                if (isMounted) {
                    setServices(servicesWithImages);
                }
            } catch (err) {
                if (isMounted) {
                    setServicesError(
                        err.message ||
                            "No fue posible cargar los servicios del negocio.",
                    );
                }
            }
        }

        if (businessId) {
            loadBusiness();
        } else {
            setError("No se indicó el negocio que deseas consultar.");
            setIsLoading(false);
        }

        return () => {
            isMounted = false;
        };
    }, [businessId]);

    return {
        business,
        images,
        services,
        isLoading,
        error,
        servicesError,
    };
}
