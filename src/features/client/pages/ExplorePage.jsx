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
        error,
    } = useExplore();

    if (isLoading) {
        return <ProfileSkeleton />;
    }

    return (
        <div className="container">
            <main className={styles.exploreContainer}>
                <ExploreHeader
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    activeCategory={activeCategory}
                    setActiveCategory={setActiveCategory}
                />

                {error ? (
                    <p className={styles.emptyStateText} role="alert">
                        {error}
                    </p>
                ) : (
                    <section
                        className={styles.resultsGrid}
                        aria-label="Resultados de búsqueda"
                    >
                        {filteredSalons.length === 0 ? (
                            <p className={styles.emptyStateText}>
                                No encontramos establecimientos que coincidan
                                con tu búsqueda.
                            </p>
                        ) : (
                            filteredSalons.map((negocio) => (
                                <BusinessCard
                                    key={negocio.id}
                                    id={negocio.id}
                                    nombre={negocio.nombre}
                                    categoria={negocio.categoria}
                                    destacado={negocio.destacado}
                                    zona={negocio.zona}
                                    distancia={negocio.distancia}
                                    precio={
                                        typeof negocio.precio === "number"
                                            ? negocio.precio.toLocaleString(
                                                  "es-CO",
                                              )
                                            : negocio.precio
                                    }
                                    badgeText={negocio.badgeText}
                                    calificacion={negocio.calificacion}
                                    foto={negocio.foto}
                                />
                            ))
                        )}
                    </section>
                )}
            </main>
        </div>
    );
}
