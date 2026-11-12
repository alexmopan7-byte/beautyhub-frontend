import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getActiveBusinessesRequest } from "../../../api/businessApi";

// Adapta los datos del backend al formato que utiliza BusinessCard.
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
        destacado: business.featuredService,
        zona: business.zone,
        distancia: "",
        precio: business.priceFrom,
        badgeText: null,
        calificacion: null,
    };
}

export function useExplore() {
    const [salons, setSalons] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState("Todos");
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    const location = useLocation();

    useEffect(() => {
        let isMounted = true;

        async function loadSalons() {
            setIsLoading(true);
            setError("");

            try {
                const isFavorites =
                    location.search.includes("filtrar=favoritos") ||
                    location.state?.openModal === "favoritos";

                const initialSearch = location.state?.initialSearch;
                const selectedCategory = location.state?.selectCategory;

                // Actualiza los filtros recibidos desde la navegación.
                if (isMounted) {
                    setSearchQuery(initialSearch || "");
                    setActiveCategory(selectedCategory || "Todos");
                }

                // Los favoritos aún no están conectados a una fuente real.
                // No mostramos negocios ficticios en esta sección.
                if (isFavorites) {
                    if (isMounted) {
                        setSalons([]);
                    }
                    return;
                }

                // Consulta el catálogo real del backend.
                const response = await getActiveBusinessesRequest();

                if (!response.success || !Array.isArray(response.data)) {
                    throw new Error(
                        "El catálogo recibió una respuesta inesperada del servidor.",
                    );
                }

                const businesses = response.data.map(normalizeBusiness);

                if (isMounted) {
                    setSalons(businesses);
                }
            } catch (err) {
                console.error("Error cargando el catálogo:", err);

                if (isMounted) {
                    setSalons([]);
                    setError(
                        err.message ||
                            "No fue posible cargar los establecimientos. Inténtalo de nuevo.",
                    );
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        loadSalons();

        return () => {
            isMounted = false;
        };
    }, [location]);

    // Filtra los negocios reales por nombre, servicio y categoría.
    const filteredSalons = salons.filter((salon) => {
        const salonName = String(salon.nombre ?? "").toLowerCase();
        const serviceName = String(salon.destacado ?? "").toLowerCase();
        const query = searchQuery.trim().toLowerCase();

        const matchesSearch =
            salonName.includes(query) || serviceName.includes(query);

        if (activeCategory === "Todos") {
            return matchesSearch;
        }

        const categories = Array.isArray(salon.categoria)
            ? salon.categoria
            : [salon.categoria];

        const matchesCategory = categories.includes(activeCategory);

        return matchesCategory && matchesSearch;
    });

    return {
        filteredSalons,
        searchQuery,
        setSearchQuery,
        activeCategory,
        setActiveCategory,
        isLoading,
        error,
    };
}
