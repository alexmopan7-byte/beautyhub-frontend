import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import styles from "./ProfileServices.module.css";
import ProfileServiceCard from "./ProfileServiceCard";

function formatPrice(price) {
    return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0,
    }).format(Number(price));
}

export default function ProfileServices({
    services,
    servicesError,
    className,
}) {
    const carouselRef = useRef(null);

    const [selectedCategoryId, setSelectedCategoryId] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(false);

    const availableServices = useMemo(() => services ?? [], [services]);

    // Agrupar los servicios disponibles por categoría.
    const categories = useMemo(() => {
        const groupedCategories = new Map();

        availableServices.forEach((service) => {
            const categoryId = service.categoryId;

            if (!groupedCategories.has(categoryId)) {
                groupedCategories.set(categoryId, {
                    id: categoryId,
                    name: service.categoryName,
                    services: [],
                });
            }

            groupedCategories.get(categoryId).services.push(service);
        });

        return Array.from(groupedCategories.values());
    }, [availableServices]);

    // Mantener una categoría válida cuando cambien los servicios.
    const activeCategoryId = categories.some(
        (category) => category.id === selectedCategoryId,
    )
        ? selectedCategoryId
        : categories[0]?.id;

    const selectedCategory = categories.find(
        (category) => category.id === activeCategoryId,
    );

    // Actualizar los controles según la posición del carrusel.
    const updateCarouselState = useCallback(() => {
        const carousel = carouselRef.current;

        if (!carousel) return;

        const maxScroll = carousel.scrollWidth - carousel.clientWidth;
        const slides = Array.from(carousel.children);

        setCanScrollPrev(carousel.scrollLeft > 2);
        setCanScrollNext(carousel.scrollLeft < maxScroll - 2);

        if (slides.length === 0) {
            setActiveIndex(0);
            return;
        }

        // Identificar la tarjeta más cercana al inicio visible.
        const carouselLeft = carousel.getBoundingClientRect().left;

        let closestIndex = 0;
        let smallestDistance = Infinity;

        slides.forEach((slide, index) => {
            const distance = Math.abs(
                slide.getBoundingClientRect().left - carouselLeft,
            );

            if (distance < smallestDistance) {
                smallestDistance = distance;
                closestIndex = index;
            }
        });

        setActiveIndex(closestIndex);
    }, []);

    // Reiniciar el carrusel cuando se cambia de categoría.
    useEffect(() => {
        const carousel = carouselRef.current;

        if (!carousel) return;

        carousel.scrollTo({
            left: 0,
            behavior: "auto",
        });

        updateCarouselState();
    }, [activeCategoryId, updateCarouselState]);

    // Actualizar los controles cuando cambia el tamaño de pantalla.
    useEffect(() => {
        updateCarouselState();

        window.addEventListener("resize", updateCarouselState);

        return () => {
            window.removeEventListener("resize", updateCarouselState);
        };
    }, [updateCarouselState, selectedCategory]);

    // Desplazar el carrusel una tarjeta hacia adelante o atrás.
    function scrollCarousel(direction) {
        const carousel = carouselRef.current;

        if (!carousel) return;

        const firstSlide = carousel.firstElementChild;

        if (!firstSlide) return;

        const gap =
            parseFloat(window.getComputedStyle(carousel).columnGap) || 0;

        const distance = firstSlide.getBoundingClientRect().width + gap;

        carousel.scrollBy({
            left: direction * distance,
            behavior: "smooth",
        });
    }

    // Navegar directamente a una tarjeta desde los indicadores.
    function scrollToSlide(index) {
        const carousel = carouselRef.current;
        const slide = carousel?.children[index];

        if (!carousel || !slide) return;

        carousel.scrollTo({
            left: slide.offsetLeft,
            behavior: "smooth",
        });
    }

    return (
        <section className={className}>
            <h2>Servicios disponibles</h2>

            {servicesError ? (
                <p role="status">
                    No fue posible cargar los servicios en este momento.
                </p>
            ) : availableServices.length === 0 ? (
                <p>
                    Este negocio aún no tiene servicios disponibles publicados.
                </p>
            ) : (
                <>
                    {/* Filtros de categorías */}
                    {categories.length > 1 && (
                        <div
                            className={styles.categoryFilters}
                            role="group"
                            aria-label="Filtrar servicios por categoría"
                        >
                            {categories.map((category) => (
                                <button
                                    key={category.id}
                                    type="button"
                                    className={`${styles.categoryButton} ${
                                        activeCategoryId === category.id
                                            ? styles.categoryButtonActive
                                            : ""
                                    }`}
                                    onClick={() =>
                                        setSelectedCategoryId(category.id)
                                    }
                                    aria-pressed={
                                        activeCategoryId === category.id
                                    }
                                >
                                    {category.name}
                                    <span>{category.services.length}</span>
                                </button>
                            ))}
                        </div>
                    )}

                    {selectedCategory && (
                        <>
                            {/* Carrusel de servicios */}
                            <div
                                ref={carouselRef}
                                className={styles.carouselTrack}
                                onScroll={updateCarouselState}
                                aria-label={`Servicios de ${selectedCategory.name}`}
                            >
                                {selectedCategory.services.map((service) => (
                                    <div
                                        key={service.id}
                                        className={styles.serviceSlide}
                                    >
                                        <ProfileServiceCard
                                            service={service}
                                            formatPrice={formatPrice}
                                        />
                                    </div>
                                ))}
                            </div>

                            {/* Controles de navegación */}
                            {selectedCategory.services.length > 1 && (
                                <div className={styles.carouselControls}>
                                    <button
                                        type="button"
                                        className={styles.carouselArrow}
                                        onClick={() => scrollCarousel(-1)}
                                        disabled={!canScrollPrev}
                                        aria-label="Servicio anterior"
                                    >
                                        <ChevronLeft
                                            size={21}
                                            aria-hidden="true"
                                        />
                                    </button>

                                    <div
                                        className={styles.carouselIndicators}
                                        aria-label="Posición del carrusel"
                                    >
                                        {selectedCategory.services.map(
                                            (service, index) => (
                                                <button
                                                    key={service.id}
                                                    type="button"
                                                    className={`${styles.carouselIndicator} ${
                                                        activeIndex === index
                                                            ? styles.carouselIndicatorActive
                                                            : ""
                                                    }`}
                                                    onClick={() =>
                                                        scrollToSlide(index)
                                                    }
                                                    aria-label={`Ir al servicio ${index + 1}`}
                                                    aria-current={
                                                        activeIndex === index
                                                            ? "true"
                                                            : undefined
                                                    }
                                                />
                                            ),
                                        )}
                                    </div>

                                    <button
                                        type="button"
                                        className={styles.carouselArrow}
                                        onClick={() => scrollCarousel(1)}
                                        disabled={!canScrollNext}
                                        aria-label="Servicio siguiente"
                                    >
                                        <ChevronRight
                                            size={21}
                                            aria-hidden="true"
                                        />
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </>
            )}
        </section>
    );
}
