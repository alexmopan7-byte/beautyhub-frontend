import { useEffect, useState } from "react";
import { getMyBusinessesRequest } from "../../../api/businessApi";

export function useMyBusinesses() {
    const [businesses, setBusinesses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let isMounted = true;

        async function loadBusinesses() {
            setIsLoading(true);
            setError("");

            try {
                const response = await getMyBusinessesRequest();

                if (!response.success || !Array.isArray(response.data)) {
                    throw new Error(
                        "El servidor devolvió una respuesta inesperada al consultar tus negocios.",
                    );
                }

                if (isMounted) {
                    setBusinesses(response.data);
                }
            } catch (err) {
                if (isMounted) {
                    setBusinesses([]);
                    setError(
                        err.message || "No fue posible cargar tus negocios.",
                    );
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        loadBusinesses();

        return () => {
            isMounted = false;
        };
    }, []);

    return {
        businesses,
        isLoading,
        error,
    };
}
