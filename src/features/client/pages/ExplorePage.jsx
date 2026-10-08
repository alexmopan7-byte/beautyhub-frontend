import { useExplore } from "../hooks/useExplore";
import { ProfileSkeleton } from "../../../layout/components/ProfileSkeleton";
import { ExploreHeader } from "../components/explore/ExploreHeader";
import BusinessCard from "../../../layout/components/BusinessCard";

import styles from "./ExplorePage.module.css";

export default function ExplorePage() {
    const {
        filteredSalons,
        searchQuery,
        setSearchQuery,
        activeCategory,
        setActiveCategory,
        isLoading,
    } = useExplore();

    if (isLoading) return <ProfileSkeleton />;

    return (
        <div className="container">
            <main className={styles.exploreContainer}>
                {/* 🔑 Invocamos el encabezado pasándole los estados del Hook y sus estilos modulares */}
                <ExploreHeader
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    activeCategory={activeCategory}
                    setActiveCategory={setActiveCategory}
                    pageStyles={styles}
                />
                {/* Grilla de Resultados Adaptativa */}
                <section
                    className={styles.resultsGrid}
                    aria-label="Resultados de búsqueda"
                >
                    {filteredSalons.length === 0 ? (
                        /* 🔑 REFACTORIZACIÓN COMPLETA: Removimos el style={{}} e inyectamos la clase modular */
                        <p className={styles.emptyStateText}>
                            No encontramos establecimientos que coincidan con tu
                            búsqueda.
                        </p>
                    ) : (
                        filteredSalons.map((negocio) => (
                            <BusinessCard
                                key={negocio.id}
                                nombre={negocio.nombre}
                                categoria={negocio.categoria}
                                destacado={negocio.destacado} // 🔑 Apunta al campo unificado de categorías
                                zona={negocio.zona}
                                distancia={negocio.distancia}
                                // 🔑 BLINDAJE DE PRECIO PROFESIONAL:
                                // Validamos si el precio viene como número para aplicarle formato financiero con puntos (ej: 45000 -> "45.000").
                                // Si por algún motivo viniera como un string anterior, lo pinta de forma segura en pantalla sin colapsar.
                                precio={
                                    typeof negocio.precio === "number"
                                        ? negocio.precio.toLocaleString("es-CO")
                                        : negocio.precio
                                }
                                badgeText={negocio.badgeText}
                                calificacion={negocio.calificacion}
                                foto={negocio.foto}
                            />
                        ))
                    )}
                </section>
            </main>
        </div>
    );
}
