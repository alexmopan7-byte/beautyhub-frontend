import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Pencil, Power, Images, SlidersHorizontal } from "lucide-react";

import { BaseModal } from "../../../../shared/BaseModal";
import BusinessServiceEditForm from "../BusinessServiceEditForm";
import BusinessServiceImageManager from "../BusinessServiceImageManager";

import styles from "./ManageBusinessServiceCard.module.css";

const currencyFormatter = new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
});

export default function ManageBusinessServiceCard({
    service,
    businessId,
    isEditing,
    isUpdatingAvailability,
    onEdit,
    onAvailabilityChange,
    onCancelEdit,
    onServiceUpdated,
}) {
    const navigate = useNavigate();
    const [isGalleryOpen, setIsGalleryOpen] = useState(false);

    function handleManageOptions() {
        navigate(`/profesional/negocios/${businessId}/servicios/${service.id}`);
    }

    return (
        <article className={styles.card}>
            {/* Identidad del servicio y disponibilidad */}
            <header className={styles.header}>
                <div className={styles.serviceIdentity}>
                    <span className={styles.category}>
                        {service.categoryName}
                    </span>

                    <h3 className={styles.serviceName}>
                        {service.serviceName}
                    </h3>
                </div>

                <div className={styles.availabilityControl}>
                    <span
                        className={
                            service.isAvailable
                                ? styles.available
                                : styles.unavailable
                        }
                    >
                        {service.isAvailable ? "Disponible" : "No disponible"}
                    </span>

                    <button
                        type="button"
                        className={styles.availabilityButton}
                        onClick={() => onAvailabilityChange(service)}
                        disabled={isUpdatingAvailability}
                        aria-label={
                            service.isAvailable
                                ? `Desactivar ${service.serviceName}`
                                : `Activar ${service.serviceName}`
                        }
                    >
                        <Power size={15} aria-hidden="true" />

                        {isUpdatingAvailability
                            ? "Actualizando..."
                            : service.isAvailable
                              ? "Desactivar"
                              : "Activar"}
                    </button>
                </div>
            </header>

            {/* Información principal de la oferta */}
            <div className={styles.details}>
                <div className={styles.detail}>
                    <span className={styles.detailLabel}>Precio</span>

                    <strong className={styles.price}>
                        {currencyFormatter.format(Number(service.price))}
                    </strong>
                </div>

                <div className={styles.detail}>
                    <span className={styles.detailLabel}>Duración</span>

                    <strong className={styles.duration}>
                        {service.durationMinutes} min
                    </strong>
                </div>
            </div>

            {service.description && (
                <p className={styles.description}>{service.description}</p>
            )}

            {/* Acción principal */}
            <button
                type="button"
                className={styles.primaryActionButton}
                onClick={handleManageOptions}
            >
                <SlidersHorizontal size={17} aria-hidden="true" />
                Gestionar alternativas
            </button>

            {/* Acciones secundarias */}
            <div className={styles.secondaryActions}>
                <button
                    type="button"
                    className={styles.actionButton}
                    onClick={onEdit}
                >
                    <Pencil size={16} aria-hidden="true" />
                    Editar servicio
                </button>

                <button
                    type="button"
                    className={styles.actionButton}
                    onClick={() => setIsGalleryOpen(true)}
                >
                    <Images size={16} aria-hidden="true" />
                    Galería del servicio
                </button>
            </div>

            {/* Modal de edición */}
            <BaseModal
                isOpen={isEditing}
                onClose={onCancelEdit}
                title="Editar oferta"
                subtitle={`Actualiza la información de ${service.serviceName}.`}
            >
                <BusinessServiceEditForm
                    key={service.id}
                    businessId={businessId}
                    service={service}
                    onCancel={onCancelEdit}
                    onServiceUpdated={onServiceUpdated}
                />
            </BaseModal>

            {/* Modal de galería general */}
            <BaseModal
                isOpen={isGalleryOpen}
                onClose={() => setIsGalleryOpen(false)}
                title="Galería del servicio"
                subtitle={`Administra las fotografías generales de ${service.serviceName}.`}
                size="large"
            >
                <BusinessServiceImageManager
                    businessId={businessId}
                    offerId={service.id}
                />
            </BaseModal>
        </article>
    );
}
