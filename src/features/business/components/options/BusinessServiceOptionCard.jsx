import { useState } from "react";
import { Pencil, Power, ImagePlus } from "lucide-react";

import { BaseModal } from "../../../../shared/BaseModal";
import BusinessServiceImageManager from "../BusinessServiceImageManager";
import styles from "./BusinessServiceOptionCard.module.css";

const currencyFormatter = new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
});

export default function BusinessServiceOptionCard({
    option,
    businessId,
    offerId,
    updatingAvailabilityId,
    onEdit,
    onAvailabilityChange,
}) {
    const [isGalleryOpen, setIsGalleryOpen] = useState(false);

    const isUpdating = updatingAvailabilityId === option.id;

    return (
        <article className={styles.optionCard}>
            <div className={styles.optionHeader}>
                <div className={styles.optionTitle}>
                    <h5>{option.name}</h5>

                    <strong className={styles.price}>
                        {currencyFormatter.format(Number(option.price))}
                    </strong>
                </div>

                <div className={styles.availabilityControl}>
                    <span
                        className={
                            option.isAvailable
                                ? styles.available
                                : styles.unavailable
                        }
                    >
                        {option.isAvailable ? "Disponible" : "No disponible"}
                    </span>

                    <button
                        type="button"
                        className={styles.availabilityButton}
                        onClick={() => onAvailabilityChange(option)}
                        disabled={updatingAvailabilityId !== null}
                        aria-label={
                            option.isAvailable
                                ? "Desactivar alternativa"
                                : "Activar alternativa"
                        }
                    >
                        <Power size={15} />

                        {isUpdating
                            ? "Actualizando..."
                            : option.isAvailable
                              ? "Desactivar"
                              : "Activar"}
                    </button>
                </div>
            </div>

            {option.description && (
                <p className={styles.description}>{option.description}</p>
            )}

            <span className={styles.duration}>
                Duración: {option.durationMinutes} minutos
            </span>

            <div className={styles.optionActions}>
                <button
                    type="button"
                    className={styles.actionButton}
                    onClick={() => onEdit(option)}
                >
                    <Pencil size={16} />
                    Editar
                </button>

                <button
                    type="button"
                    className={styles.actionButton}
                    onClick={() => setIsGalleryOpen(true)}
                >
                    <ImagePlus size={16} />
                    Gestionar imágenes
                </button>
            </div>

            <BaseModal
                isOpen={isGalleryOpen}
                onClose={() => setIsGalleryOpen(false)}
                title={`Imágenes: ${option.name}`}
                subtitle="Administra las fotografías asociadas a esta alternativa comercial."
                size="large"
            >
                <BusinessServiceImageManager
                    businessId={businessId}
                    offerId={offerId}
                    option={option}
                />
            </BaseModal>
        </article>
    );
}
