import { useState, useEffect, useRef } from "react";
import { useLocation, useSearchParams } from "react-router-dom";

import {
    getActiveBusinessesRequest,
    getBusinessCategoriesRequest,
} from "../../../api/businessApi";

import { searchPublicBusinessServicesRequest } from "../../business/api/businessServiceApi";

import { getServiceCatalogRequest } from "../../business/api/serviceCatalogApi";

// Adapta los datos del backend al formato utilizado por BusinessCard.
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

// Agrupa los servicios encontrados por establecimiento.
function groupServicesByBusiness(services) {
    const businesses = new Map();

    services.forEach((service) => {
        if (!businesses.has(service.businessId)) {
            businesses.set(service.businessId, {
                id: service.businessId,
                nombre: service.businessName,
                foto: service.photoUrl,
                ciudad: service.city,
                zona: service.zone,
                services: [],
            });
        }

        businesses.get(service.businessId).services.push({
            offerId: service.offerId,
            serviceId: service.serviceId,
            nombre: service.serviceName,
            precio: service.price,
            duracion: service.durationMinutes,
        });
    });

    return Array.from(businesses.values());
}

export function useExplore() {
    const location = useLocation();
    const [searchParams, setSearchParams] = useSearchParams();

    // La URL conserva el estado de la búsqueda.
    const activeMode =
        searchParams.get("mode") === "services" ? "services" : "businesses";

    const searchQuery = searchParams.get("q") ?? "";
    const activeCategory = searchParams.get("categoryId") || null;

    const [salons, setSalons] = useState([]);
    const [businessCategories, setBusinessCategories] = useState([]);
    const [serviceCategories, setServiceCategories] = useState([]);

    const [serviceResults, setServiceResults] = useState([]);

    const [isLoading, setIsLoading] = useState(true);
    const [isSearching, setIsSearching] = useState(false);
    const [error, setError] = useState("");
    const [searchError, setSearchError] = useState("");

    const appliedNavigationState = useRef(false);

    const isFavorites =
        searchParams.get("filtrar") === "favoritos" ||
        location.state?.openModal === "favoritos";

    // Carga inicial de establecimientos y categorías.
    useEffect(() => {
        let isMounted = true;

        async function loadExploreData() {
            setIsLoading(true);
            setError("");

            try {
                const requests = [
                    getBusinessCategoriesRequest(),
                    getServiceCatalogRequest(),
                ];

                // Los favoritos aún no están conectados a una fuente real.
                if (!isFavorites) {
                    requests.push(getActiveBusinessesRequest());
                }

                const [
                    businessCategoriesResponse,
                    serviceCatalogResponse,
                    businessesResponse,
                ] = await Promise.all(requests);

                if (
                    !businessCategoriesResponse.success ||
                    !Array.isArray(businessCategoriesResponse.data)
                ) {
                    throw new Error(
                        "No fue posible cargar las categorías de establecimientos.",
                    );
                }

                if (
                    !serviceCatalogResponse.success ||
                    !Array.isArray(serviceCatalogResponse.data)
                ) {
                    throw new Error(
                        "No fue posible cargar el catálogo de servicios.",
                    );
                }

                let businesses = [];

                if (!isFavorites) {
                    if (
                        !businessesResponse.success ||
                        !Array.isArray(businessesResponse.data)
                    ) {
                        throw new Error(
                            "No fue posible cargar los establecimientos.",
                        );
                    }

                    businesses = businessesResponse.data.map(normalizeBusiness);
                }

                if (isMounted) {
                    setBusinessCategories(businessCategoriesResponse.data);
                    setServiceCategories(serviceCatalogResponse.data);
                    setSalons(businesses);
                }
            } catch (err) {
                console.error("Error cargando Explorar:", err);

                if (isMounted) {
                    setSalons([]);
                    setBusinessCategories([]);
                    setServiceCategories([]);
                    setError(
                        err.message ||
                            "No fue posible cargar los datos de Explorar.",
                    );
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        loadExploreData();

        return () => {
            isMounted = false;
        };
    }, [isFavorites]);

    // Conserva la compatibilidad con las navegaciones que todavía
    // envían initialSearch o selectCategory mediante location.state.
    useEffect(() => {
        if (appliedNavigationState.current) return;

        const initialSearch = location.state?.initialSearch;
        const selectedCategory = location.state?.selectCategory;

        if (!initialSearch && !selectedCategory) {
            appliedNavigationState.current = true;
            return;
        }

        if (selectedCategory && businessCategories.length === 0) {
            return;
        }

        appliedNavigationState.current = true;

        const matchingCategory = selectedCategory
            ? businessCategories.find(
                  (category) =>
                      category.name === selectedCategory ||
                      category.id === selectedCategory,
              )
            : null;

        setSearchParams(
            (currentParams) => {
                const nextParams = new URLSearchParams(currentParams);

                // Los parámetros de la URL tienen prioridad.
                if (!nextParams.has("q") && initialSearch) {
                    nextParams.set("q", initialSearch);
                }

                if (!nextParams.has("categoryId") && matchingCategory) {
                    nextParams.set("categoryId", matchingCategory.id);
                }

                return nextParams;
            },
            { replace: true },
        );
    }, [businessCategories, location.state, setSearchParams]);

    // Cambia el modo y reinicia la categoría seleccionada.
    function handleModeChange(mode) {
        if (
            (mode !== "businesses" && mode !== "services") ||
            mode === activeMode
        ) {
            return;
        }

        setSearchParams((currentParams) => {
            const nextParams = new URLSearchParams(currentParams);

            if (mode === "services") {
                nextParams.set("mode", "services");
            } else {
                nextParams.delete("mode");
            }

            nextParams.delete("categoryId");

            return nextParams;
        });

        setServiceResults([]);
        setSearchError("");
    }

    // Actualiza el término sin crear una entrada nueva en el historial
    // por cada pulsación del teclado.
    function handleSearchChange(value) {
        setSearchParams(
            (currentParams) => {
                const nextParams = new URLSearchParams(currentParams);

                if (value.trim()) {
                    nextParams.set("q", value);
                } else {
                    nextParams.delete("q");
                }

                return nextParams;
            },
            { replace: true },
        );
    }

    // Cambia la categoría seleccionada.
    function handleCategoryChange(categoryId) {
        if (categoryId === activeCategory) return;

        setSearchParams((currentParams) => {
            const nextParams = new URLSearchParams(currentParams);

            if (categoryId) {
                nextParams.set("categoryId", categoryId);
            } else {
                nextParams.delete("categoryId");
            }

            return nextParams;
        });
    }

    // Busca servicios cuando existe un término de búsqueda.
    useEffect(() => {
        if (activeMode !== "services") return;

        const query = searchQuery.trim();

        if (!query && !activeCategory) return;

        let isCurrentSearch = true;

        const timeoutId = setTimeout(async () => {
            if (!isCurrentSearch) return;

            setIsSearching(true);
            setSearchError("");

            try {
                const response = await searchPublicBusinessServicesRequest(
                    query,
                    activeCategory,
                );

                if (!response.success || !Array.isArray(response.data)) {
                    throw new Error(
                        "El servidor devolvió una respuesta inesperada al buscar servicios.",
                    );
                }

                if (isCurrentSearch) {
                    setServiceResults(groupServicesByBusiness(response.data));
                }
            } catch (err) {
                if (isCurrentSearch) {
                    setServiceResults([]);
                    setSearchError(
                        err.message || "No fue posible buscar los servicios.",
                    );
                }
            } finally {
                if (isCurrentSearch) {
                    setIsSearching(false);
                }
            }
        }, 300);

        return () => {
            isCurrentSearch = false;
            clearTimeout(timeoutId);
        };
    }, [activeMode, searchQuery, activeCategory]);

    // Filtra los establecimientos por nombre y categoría.
    const filteredSalons = salons.filter((salon) => {
        const query = searchQuery.trim().toLowerCase();
        const salonName = String(salon.nombre ?? "").toLowerCase();

        const matchesSearch = !query || salonName.includes(query);

        const matchesCategory =
            !activeCategory ||
            salon.categoriaIds?.includes(activeCategory) ||
            businessCategories.some(
                (category) =>
                    category.id === activeCategory &&
                    salon.categoria.includes(category.name),
            );

        return matchesSearch && matchesCategory;
    });

    const activeCategories =
        activeMode === "businesses" ? businessCategories : serviceCategories;

    const hasServiceSearch =
        activeMode === "services" &&
        Boolean(searchQuery.trim() || activeCategory);

    return {
        activeMode,
        setActiveMode: handleModeChange,

        filteredSalons,
        serviceResults: hasServiceSearch ? serviceResults : [],

        searchQuery,
        setSearchQuery: handleSearchChange,

        activeCategory,
        setActiveCategory: handleCategoryChange,

        activeCategories,

        isLoading,
        isSearching: hasServiceSearch && isSearching,

        error,
        searchError: hasServiceSearch ? searchError : "",
    };
}
