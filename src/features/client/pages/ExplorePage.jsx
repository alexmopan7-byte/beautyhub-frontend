import { Sparkles } from "lucide-react";

import { useExplore } from "../hooks/useExplore";
import { ProfileSkeleton } from "../../../shared/ProfileSkeleton";
import { ExploreHeader } from "../components/explore/ExploreHeader";
import ServiceBusinessCard from "../components/explore/ServiceBusinessCard";
import BusinessCard from "../components/BusinessCard";

import styles from "./ExplorePage.module.css";

export default function ExplorePage() {
    const {
        activeMode,
        setActiveMode,
        activeCategories,
        filteredSalons,
        serviceResults,
        searchQuery,
        setSearchQuery,
        activeCategory,
        setActiveCategory,
        isLoading,
        isSearching,
        error,
        searchError,
    } = useExplore();

    if (isLoading) {
        return <ProfileSkeleton />;
    }

    const isBusinessMode = activeMode === "businesses";
    const hasSearchQuery = searchQuery.trim().length > 0;

    return (
        <div className="container">
            <main className={styles.exploreContainer}>
                <ExploreHeader
                    activeMode={activeMode}
                    setActiveMode={setActiveMode}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    activeCategory={activeCategory}
                    setActiveCategory={setActiveCategory}
                    activeCategories={activeCategories}
                />

                {!isBusinessMode && (
                    <aside className={styles.serviceHint}>
                        <div className={styles.serviceHintTitle}>
                            <Sparkles size={17} aria-hidden="true" />
                            <strong>
                                ¡Descubre todo lo que ofrece cada servicio!
                            </strong>
                        </div>

                        <p className={styles.serviceHintText}>
                            Entra en cualquiera de las opciones para conocer sus
                            alternativas, tratamientos y ofertas disponibles.
                            ¡Encuentra la opción ideal para ti!
                        </p>
                    </aside>
                )}

                {error ? (
                    <p className={styles.emptyStateText} role="alert">
                        {error}
                    </p>
                ) : isBusinessMode ? (
                    <section
                        className={styles.resultsGrid}
                        aria-label="Resultados de establecimientos"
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
                ) : (
                    <section
                        className={styles.resultsGrid}
                        aria-label="Resultados de servicios"
                        aria-busy={isSearching}
                    >
                        {!hasSearchQuery ? (
                            <p className={styles.emptyStateText}>
                                Escribe el nombre de un servicio o tratamiento
                                para encontrar establecimientos que lo ofrecen.
                            </p>
                        ) : isSearching ? (
                            <p className={styles.emptyStateText} role="status">
                                Buscando servicios...
                            </p>
                        ) : searchError ? (
                            <p className={styles.emptyStateText} role="alert">
                                {searchError}
                            </p>
                        ) : serviceResults.length === 0 ? (
                            <p className={styles.emptyStateText}>
                                No encontramos servicios que coincidan con tu
                                búsqueda. Intenta con otro término.
                            </p>
                        ) : (
                            serviceResults.map((business) => (
                                <ServiceBusinessCard
                                    key={business.id}
                                    business={business}
                                />
                            ))
                        )}
                    </section>
                )}
            </main>
        </div>
    );
}
