import { useState, useEffect } from "react";
import { getActiveBusinessesRequest } from "../../../api/businessApi";

// Adaptar los datos reales del backend al formato de BusinessCard.
function normalizeBusiness(business) {
    const categories = Array.isArray(business.categories)
        ? business.categories
              .map((category) =>
                  typeof category === "string" ? category : category.name,
              )
              .filter(Boolean)
        : [];

    return {
        id: business.id,
        nombre: business.name,
        foto: business.photoUrl,
        categoria: categories,
        zona: business.zone,
        distancia: "",
        badgeText: null,
        calificacion: null,
    };
}

export function useClientDashboard() {
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [negocios, setNegocios] = useState([]);

    useEffect(() => {
        let isMounted = true;

        async function loadDashboardData() {
            setIsLoading(true);
            setError(null);

            try {
                const response = await getActiveBusinessesRequest();

                if (!response.success || !Array.isArray(response.data)) {
                    throw new Error(
                        "No fue posible cargar los establecimientos.",
                    );
                }

                const businesses = response.data.map(normalizeBusiness);

                if (isMounted) {
                    setNegocios(businesses);
                }
            } catch (err) {
                console.error(
                    "Error cargando establecimientos del Dashboard:",
                    err,
                );

                if (isMounted) {
                    setNegocios([]);
                    setError(
                        err.message ||
                            "Hubo un problema al conectar con el servidor.",
                    );
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        loadDashboardData();

        return () => {
            isMounted = false;
        };
    }, []);

    return {
        negocios,
        citaAdaptada: null,
        isLoading,
        error,
    };
}
