import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { BaseModal } from "../../../shared/BaseModal";

import styles from "./ServiceImageGallery.module.css";

export default function ServiceImageGallery({
    images = [],
    serviceName,
    sectionTitle = "Trabajos realizados",
    previewLimit = 2,
    desktopColumns = 3,
}) {
    const [isGalleryOpen, setIsGalleryOpen] = useState(false);
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    const visibleImages = images.slice(0, previewLimit);
    const remainingImages = images.length - visibleImages.length;

    function openImage(index) {
        setActiveImageIndex(index);
        setIsGalleryOpen(true);
    }

    // Navegación por teclado dentro del visor.
    useEffect(() => {
        if (!isGalleryOpen) return;

        function handleKeyDown(event) {
            if (event.key === "ArrowRight") {
                event.preventDefault();
                event.stopPropagation();

                setActiveImageIndex((current) => (current + 1) % images.length);
            }

            if (event.key === "ArrowLeft") {
                event.preventDefault();
                event.stopPropagation();

                setActiveImageIndex((current) =>
                    current === 0 ? images.length - 1 : current - 1,
                );
            }

            if (event.key === "Escape") {
                event.preventDefault();
                event.stopPropagation();
                setIsGalleryOpen(false);
            }
        }

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isGalleryOpen, images.length]);

    if (images.length === 0) return null;

    return (
        <section className={styles.gallerySection}>
            <h4>{sectionTitle}</h4>

            <div
                className={`${styles.gallery} ${
                    desktopColumns === 2 ? styles.galleryTwoColumns : ""
                }`}
            >
                {visibleImages.map((image, index) => {
                    const showRemaining =
                        index === visibleImages.length - 1 &&
                        remainingImages > 0;

                    return (
                        <button
                            key={image.id}
                            type="button"
                            className={styles.imageButton}
                            onClick={() => openImage(index)}
                            aria-label={
                                showRemaining
                                    ? `Ver todas las fotografías. ${remainingImages} adicionales`
                                    : `Ampliar fotografía ${index + 1} de ${serviceName}`
                            }
                        >
                            <img
                                src={image.imageUrl}
                                alt={
                                    image.altText ||
                                    `Trabajo realizado de ${serviceName}`
                                }
                                loading="lazy"
                            />

                            {showRemaining && (
                                <span className={styles.remainingOverlay}>
                                    +{remainingImages} fotografías
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>

            <BaseModal
                isOpen={isGalleryOpen}
                onClose={() => setIsGalleryOpen(false)}
                title={sectionTitle}
                subtitle={serviceName}
                size="large"
            >
                <div className={styles.viewer}>
                    <img
                        src={images[activeImageIndex]?.imageUrl}
                        alt={
                            images[activeImageIndex]?.altText ||
                            `Fotografía ${activeImageIndex + 1} de ${serviceName}`
                        }
                        className={styles.viewerImage}
                    />

                    {images.length > 1 && (
                        <div className={styles.viewerControls}>
                            <button
                                type="button"
                                onClick={() =>
                                    setActiveImageIndex((current) =>
                                        current === 0
                                            ? images.length - 1
                                            : current - 1,
                                    )
                                }
                                aria-label="Fotografía anterior"
                                className={styles.navigationButton}
                            >
                                <ChevronLeft size={22} aria-hidden="true" />
                            </button>

                            <span className={styles.imageCounter}>
                                {activeImageIndex + 1} / {images.length}
                            </span>

                            <button
                                type="button"
                                onClick={() =>
                                    setActiveImageIndex(
                                        (current) =>
                                            (current + 1) % images.length,
                                    )
                                }
                                aria-label="Fotografía siguiente"
                                className={styles.navigationButton}
                            >
                                <ChevronRight size={22} aria-hidden="true" />
                            </button>
                        </div>
                    )}
                </div>
            </BaseModal>
        </section>
    );
}
