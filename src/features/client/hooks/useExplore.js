// src/features/client/hooks/useExplore.js
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
// Importamos tu mock de negocios real
import { NEGOCIOS_MOCK } from "../../../mocks/negociosMock";

export function useExplore() {
    // 1. ESTADOS LOCALES DE CONTROL
    const [salons, setSalons] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState("Todos"); // Guarda la pestaña seleccionada
    const [isLoading, setIsLoading] = useState(true);

    const location = useLocation();

    // Simulación de descarga de datos de internet
    useEffect(() => {
        const loadSalons = async () => {
            setIsLoading(true);
            await new Promise((resolve) => setTimeout(resolve, 500)); // Retraso corto de red

            // =========================================================
            // ESCALERA DE PRIORIDADES DE ENRUTAMIENTO CONTEXTUAL 👑
            // =========================================================

            // ESCENARIO A: Viene desde el Dropdown de "Mis Favoritos" 💜
            if (
                location.search.includes("filtrar=favoritos") ||
                location.state?.openModal === "favoritos"
            ) {
                const favoriteIds = ["salon-1", "salon-2"];
                const filtered = NEGOCIOS_MOCK.filter((salon) =>
                    favoriteIds.includes(salon.id),
                );
                setSalons(filtered);
                setActiveCategory("Todos");
            }
            // ESCENARIO B:Si el usuario llega a esta pantalla porque usó el buscador principal
            else if (location.state?.initialSearch) {
                setSearchQuery(location.state.initialSearch); // 🚀 Inyecta el texto automáticamente en la barra de exploración
                setActiveCategory("Todos");
            }
            // ESCENARIO C: Viene derivado del carrusel de categorías del Home 🎠
            else if (location.state?.selectCategory) {
                setSalons(NEGOCIOS_MOCK); // Carga la base de datos completa de los estudios
                setActiveCategory(location.state.selectCategory); // 🔑 Sincroniza la pestaña activa con el Home
            }
            // ESCENARIO D: Navegación normal directa a la pantalla de exploración 🔍
            else {
                setSalons(NEGOCIOS_MOCK);
            }

            // UX PREMIUM: Limpiamos los estados de la ruta para que si el usuario recarga la página,
            // no se quede atrapado eternamente en el filtro del carrusel o de favoritos.
            if (location.state) {
                window.history.replaceState({}, document.title);
            }

            setIsLoading(false);
        };

        loadSalons();
    }, [location]);

    // 2. LÓGICA DE FILTRADO EN TIEMPO REAL (El motor de las pestañas) 👑
    const filteredSalons = salons.filter((salon) => {
        // A. Normalizamos los textos de búsqueda a minúsculas para que el buscador funcione bien
        const salonName = salon?.nombre
            ? String(salon.nombre).toLowerCase()
            : "";
        const serviceName = salon?.destacado
            ? String(salon.destacado).toLowerCase()
            : "";
        const query = searchQuery ? searchQuery.toLowerCase() : "";

        // Valida si lo que escribe el usuario coincide con el nombre o servicio estrella
        const matchesSearch =
            salonName.includes(query) || serviceName.includes(query);

        // B. COMPORTAMIENTO DE LAS PESTAÑAS:
        // Si la pestaña es "Todos", pasa por defecto
        if (activeCategory === "Todos") return matchesSearch;

        // Validamos si el arreglo de categorías del negocio incluye la pestaña seleccionada
        const hasCategory = Array.isArray(salon?.categoria)
            ? salon.categoria.includes(activeCategory)
            : salon?.categoria === activeCategory;

        return hasCategory && matchesSearch;
    });

    // Retornamos las herramientas para que ExplorePage las use
    return {
        filteredSalons,
        searchQuery,
        setSearchQuery,
        activeCategory,
        setActiveCategory,
        isLoading,
    };
}
