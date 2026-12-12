import { useCallback, useEffect, useState } from "react";
import { getMyBusinessesRequest } from "../../../api/businessApi";

async function fetchBusinesses() {
    const response = await getMyBusinessesRequest();

    if (!response.success || !Array.isArray(response.data)) {
        throw new Error(
            "El servidor devolvió una respuesta inesperada al consultar tus negocios.",
        );
    }

    return response.data;
}

export function useMyBusinesses() {
    const [businesses, setBusinesses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    const refreshBusinesses = useCallback(async () => {
        try {
            const data = await fetchBusinesses();

            setError("");
            setBusinesses(data);

            return data;
        } catch (err) {
            setError(err.message || "No fue posible cargar tus negocios.");

            return null;
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        let isMounted = true;

        fetchBusinesses()
            .then((data) => {
                if (!isMounted) return;

                setError("");
                setBusinesses(data);
            })
            .catch((err) => {
                if (!isMounted) return;

                setError(err.message || "No fue posible cargar tus negocios.");
            })
            .finally(() => {
                if (isMounted) {
                    setIsLoading(false);
                }
            });

        return () => {
            isMounted = false;
        };
    }, []);

    return {
        businesses,
        isLoading,
        error,
        refreshBusinesses,
    };
}
