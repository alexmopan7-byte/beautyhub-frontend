import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { BaseModal } from "../../../../shared/BaseModal";

import styles from "./ProfileGallery.module.css";

export default function ProfileGallery({ images, businessName, className }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    const galleryImages = Array.isArray(images) ? images : [];

    const visibleImages = galleryImages.slice(0, 6);
    const remainingImages = galleryImages.length - 6;

    function openImage(index) {
        setActiveImageIndex(index);
        setIsModalOpen(true);
    }

    useEffect(() => {
        if (!isModalOpen || galleryImages.length === 0) return;

        function handleKeyDown(event) {
            if (event.key === "ArrowRight") {
                setActiveImageIndex(
                    (current) => (current + 1) % galleryImages.length,
                );
            }

            if (event.key === "ArrowLeft") {
                setActiveImageIndex((current) =>
                    current === 0 ? galleryImages.length - 1 : current - 1,
                );
            }

            if (event.key === "Escape") {
                setIsModalOpen(false);
            }
        }

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isModalOpen, galleryImages.length]);

    // El retorno condicional ahora está después de todos los Hooks.
    if (galleryImages.length === 0) {
        return null;
    }

    return (
        <section className={className}>
            <h2>Galería del negocio</h2>

            <div className={styles.gallery}>
                {visibleImages.map((image, index) => {
                    const showRemaining = index === 5 && remainingImages > 0;

                    return (
                        <button
                            key={image.id}
                            type="button"
                            className={styles.imageButton}
                            onClick={() => openImage(index)}
                            aria-label={
                                showRemaining
                                    ? `Ver todas las fotografías. ${remainingImages} fotografías adicionales`
                                    : `Ampliar fotografía ${index + 1}`
                            }
                        >
                            <img
                                src={image.imageUrl}
                                alt={`Fotografía de ${businessName}`}
                                className={styles.galleryImage}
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
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Galería del negocio"
                subtitle={businessName}
                size="large"
            >
                <div className={styles.viewer}>
                    <img
                        src={galleryImages[activeImageIndex].imageUrl}
                        alt={`Fotografía ${activeImageIndex + 1} de ${businessName}`}
                        className={styles.viewerImage}
                    />

                    <div className={styles.viewerControls}>
                        <button
                            type="button"
                            onClick={() =>
                                setActiveImageIndex((current) =>
                                    current === 0
                                        ? galleryImages.length - 1
                                        : current - 1,
                                )
                            }
                            aria-label="Fotografía anterior"
                            title="Fotografía anterior"
                            className={styles.navigationButton}
                        >
                            <ChevronLeft size={22} aria-hidden="true" />
                        </button>

                        <span className={styles.imageCounter}>
                            {activeImageIndex + 1} / {galleryImages.length}
                        </span>

                        <button
                            type="button"
                            onClick={() =>
                                setActiveImageIndex(
                                    (current) =>
                                        (current + 1) % galleryImages.length,
                                )
                            }
                            aria-label="Fotografía siguiente"
                            title="Fotografía siguiente"
                            className={styles.navigationButton}
                        >
                            <ChevronRight size={22} aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </BaseModal>
        </section>
    );
}
