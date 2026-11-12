import { useEffect, useState } from "react";
import { getServiceCatalogRequest } from "../api/serviceCatalogApi";

export function useServiceCatalog() {
    const [categories, setCategories] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let isMounted = true;

        async function loadServiceCatalog() {
            setIsLoading(true);
            setError("");

            try {
                const response = await getServiceCatalogRequest();

                if (!response.success || !Array.isArray(response.data)) {
                    throw new Error(
                        "El servidor devolvió una respuesta inesperada al consultar el catálogo de servicios.",
                    );
                }

                if (isMounted) {
                    setCategories(response.data);
                }
            } catch (err) {
                if (isMounted) {
                    setCategories([]);
                    setError(
                        err.message ||
                            "No fue posible cargar el catálogo de servicios.",
                    );
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        loadServiceCatalog();

        return () => {
            isMounted = false;
        };
    }, []);

    return {
        categories,
        isLoading,
        error,
    };
}
