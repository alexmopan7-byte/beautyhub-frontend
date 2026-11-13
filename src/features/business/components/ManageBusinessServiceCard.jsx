import { Pencil, X, Power, ImagePlus } from "lucide-react";

import BusinessServiceEditForm from "./BusinessServiceEditForm";
import BusinessServiceOptionsManager from "./BusinessServiceOptionsManager";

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
    isManagerExpanded,
    isUpdatingAvailability,
    onEdit,
    onAvailabilityChange,
    onToggleManager,
    onCancelEdit,
    onServiceUpdated,
}) {
    return (
        <article className={styles.card}>
            {/* Encabezado: categoría, nombre y disponibilidad */}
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

            {/* Acciones de administración */}
            <div className={styles.actions}>
                <button
                    type="button"
                    className={styles.actionButton}
                    onClick={onToggleManager}
                    aria-expanded={isManagerExpanded}
                >
                    <ImagePlus size={16} aria-hidden="true" />

                    {isManagerExpanded
                        ? "Cerrar alternativas e imágenes"
                        : "Alternativas e imágenes"}
                </button>

                <button
                    type="button"
                    className={styles.actionButton}
                    onClick={isEditing ? onCancelEdit : onEdit}
                    aria-expanded={isEditing}
                >
                    {isEditing ? (
                        <>
                            <X size={16} aria-hidden="true" />
                            Cerrar edición
                        </>
                    ) : (
                        <>
                            <Pencil size={16} aria-hidden="true" />
                            Editar oferta
                        </>
                    )}
                </button>
            </div>

            {/* Administrador de alternativas e imágenes */}
            {isManagerExpanded && (
                <div className={styles.expandedContent}>
                    <BusinessServiceOptionsManager
                        businessId={businessId}
                        offerId={service.id}
                    />
                </div>
            )}

            {/* Formulario de edición */}
            {isEditing && (
                <div className={styles.expandedContent}>
                    <BusinessServiceEditForm
                        key={service.id}
                        businessId={businessId}
                        service={service}
                        onCancel={onCancelEdit}
                        onServiceUpdated={onServiceUpdated}
                    />
                </div>
            )}
        </article>
    );
}
