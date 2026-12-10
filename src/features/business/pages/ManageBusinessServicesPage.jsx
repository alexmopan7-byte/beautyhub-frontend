import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { useParams } from "react-router-dom";

import { useBusinessServices } from "../hooks/useBusinessServices";

import ManageBusinessServiceForm from "../components/manage-services/ManageBusinessServiceForm";
import ManageBusinessServiceCard from "../components/manage-services/ManageBusinessServiceCard";

import { BaseModal } from "../../../shared/BaseModal";

import styles from "./ManageBusinessServicesPage.module.css";
import shared from "./BusinessDashboardPage.module.css";

export default function ManageBusinessServicesPage() {
    const { businessId } = useParams();

    const {
        services,
        isLoading,
        error,
        addService,
        updateService,
        changeServiceAvailability,
    } = useBusinessServices(businessId);

    const [isPublishModalOpen, setIsPublishModalOpen] = useState(false);
    const [selectedCategoryId, setSelectedCategoryId] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(false);

    const [editingServiceId, setEditingServiceId] = useState(null);
    const [availabilityError, setAvailabilityError] = useState("");
    const [updatingAvailabilityId, setUpdatingAvailabilityId] = useState(null);

    const carouselRef = useRef(null);

    // Agrupar las ofertas por categoría.
    const categories = useMemo(() => {
        const groupedCategories = new Map();

        services.forEach((service) => {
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
    }, [services]);

    // Conservar una categoría válida cuando cambien los servicios.
    const activeCategoryId = categories.some(
        (category) => category.id === selectedCategoryId,
    )
        ? selectedCategoryId
        : categories[0]?.id;

    const selectedCategory = categories.find(
        (category) => category.id === activeCategoryId,
    );

    // Incorporar el servicio creado y cerrar el modal.
    function handleServiceCreated(newService) {
        addService(newService);
        setSelectedCategoryId(newService.categoryId);
        setIsPublishModalOpen(false);
    }

    // Cambiar la disponibilidad de una oferta.
    async function handleAvailabilityChange(service) {
        const nextAvailability = !service.isAvailable;

        setAvailabilityError("");
        setUpdatingAvailabilityId(service.id);

        try {
            await changeServiceAvailability(service.id, nextAvailability);
        } catch (err) {
            setAvailabilityError(
                err.message || "No fue posible cambiar la disponibilidad.",
            );
        } finally {
            setUpdatingAvailabilityId(null);
        }
    }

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

    // Reiniciar el carrusel al cambiar de categoría.
    useEffect(() => {
        const carousel = carouselRef.current;

        if (!carousel) return;

        carousel.scrollTo({
            left: 0,
            behavior: "auto",
        });

        updateCarouselState();
    }, [activeCategoryId, updateCarouselState]);

    // Actualizar controles al cambiar el tamaño de pantalla.
    useEffect(() => {
        updateCarouselState();

        window.addEventListener("resize", updateCarouselState);

        return () => {
            window.removeEventListener("resize", updateCarouselState);
        };
    }, [updateCarouselState, selectedCategory]);

    // Desplazar una tarjeta hacia adelante o atrás.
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

    // Navegar directamente a una tarjeta.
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
        <main className={styles.page}>
            <header className={styles.pageHeader}>
                <div>
                    <h1 className={shared.pageTitle}>Gestionar servicios</h1>

                    <p className={shared.pageDescription}>
                        Publica tus servicios y administra las ofertas que tus
                        clientes podrán consultar.
                    </p>
                </div>

                <div className={styles.summary}>
                    <span className={styles.summaryLabel}>
                        Servicios publicados
                    </span>

                    <strong className={styles.summaryValue}>
                        {services.length}
                    </strong>
                </div>
            </header>

            <section className={styles.listSection}>
                <div className={styles.sectionHeader}>
                    <div className={styles.sectionHeading}>
                        <h2>Mis servicios</h2>

                        <p>
                            Consulta y administra las ofertas registradas para
                            tu negocio.
                        </p>
                    </div>

                    <button
                        type="button"
                        className={styles.publishButton}
                        onClick={() => setIsPublishModalOpen(true)}
                    >
                        <Plus size={18} aria-hidden="true" />
                        Publicar servicio
                    </button>
                </div>

                {availabilityError && (
                    <p className={styles.errorMessage} role="alert">
                        {availabilityError}
                    </p>
                )}

                {isLoading && (
                    <p className={styles.message} role="status">
                        Cargando los servicios publicados...
                    </p>
                )}

                {!isLoading && error && (
                    <p className={styles.errorMessage} role="alert">
                        {error}
                    </p>
                )}

                {!isLoading && !error && services.length === 0 && (
                    <div className={styles.emptyState}>
                        <h3>Aún no tienes servicios publicados</h3>

                        <p>
                            Publica tu primera oferta para que tus clientes
                            puedan conocer los servicios de tu negocio.
                        </p>
                    </div>
                )}

                {!isLoading && !error && services.length > 0 && (
                    <>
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
                                <div
                                    ref={carouselRef}
                                    className={styles.carouselTrack}
                                    onScroll={updateCarouselState}
                                    aria-label={`Servicios de ${selectedCategory.name}`}
                                >
                                    {selectedCategory.services.map(
                                        (service) => (
                                            <div
                                                key={service.id}
                                                className={styles.serviceSlide}
                                            >
                                                <ManageBusinessServiceCard
                                                    service={service}
                                                    businessId={businessId}
                                                    isEditing={
                                                        editingServiceId ===
                                                        service.id
                                                    }
                                                    isUpdatingAvailability={
                                                        updatingAvailabilityId ===
                                                        service.id
                                                    }
                                                    onEdit={() =>
                                                        setEditingServiceId(
                                                            service.id,
                                                        )
                                                    }
                                                    onAvailabilityChange={
                                                        handleAvailabilityChange
                                                    }
                                                    onCancelEdit={() =>
                                                        setEditingServiceId(
                                                            null,
                                                        )
                                                    }
                                                    onServiceUpdated={(
                                                        updatedService,
                                                    ) => {
                                                        updateService(
                                                            updatedService,
                                                        );
                                                        setEditingServiceId(
                                                            null,
                                                        );
                                                    }}
                                                />
                                            </div>
                                        ),
                                    )}
                                </div>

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
                                            className={
                                                styles.carouselIndicators
                                            }
                                            aria-label="Posición del carrusel"
                                        >
                                            {selectedCategory.services.map(
                                                (service, index) => (
                                                    <button
                                                        key={service.id}
                                                        type="button"
                                                        className={`${
                                                            styles.carouselIndicator
                                                        } ${
                                                            activeIndex ===
                                                            index
                                                                ? styles.carouselIndicatorActive
                                                                : ""
                                                        }`}
                                                        onClick={() =>
                                                            scrollToSlide(index)
                                                        }
                                                        aria-label={`Ir al servicio ${index + 1}`}
                                                        aria-current={
                                                            activeIndex ===
                                                            index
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

            <BaseModal
                isOpen={isPublishModalOpen}
                onClose={() => setIsPublishModalOpen(false)}
                title="Publicar un servicio"
                subtitle="Selecciona un servicio del catálogo y define su precio y duración."
            >
                <ManageBusinessServiceForm
                    businessId={businessId}
                    onServiceCreated={handleServiceCreated}
                />
            </BaseModal>
        </main>
    );
}
