import { Clock, Scissors } from "lucide-react";
import { Link } from "react-router-dom";

import ServiceImageGallery from "../ServiceImageGallery";

import styles from "./ProfileServiceCard.module.css";

export default function ProfileServiceCard({ service, formatPrice }) {
    // Obtener únicamente las imágenes generales de la oferta.
    const generalImages = (service.images ?? []).filter(
        (image) => !image.businessServiceOptionId,
    );

    const detailPath = `/negocios/${encodeURIComponent(
        service.businessId,
    )}/servicios/${encodeURIComponent(service.id)}`;

    return (
        <article className={styles.serviceCard}>
            {/* Encabezado del servicio */}
            <div className={styles.serviceHeader}>
                <div>
                    <span className={styles.serviceCategory}>
                        {service.categoryName}
                    </span>

                    <h3>{service.serviceName}</h3>
                </div>

                <Scissors size={21} aria-hidden="true" />
            </div>

            {/* Descripción */}
            {service.description && (
                <p className={styles.serviceDescription}>
                    {service.description}
                </p>
            )}

            {/* Galería general del servicio */}
            <ServiceImageGallery
                images={generalImages}
                serviceName={service.serviceName}
                desktopColumns={2}
            />

            {/* Precio y duración de la oferta estándar */}
            <div className={styles.serviceDetails}>
                <span>
                    <Clock size={16} aria-hidden="true" />
                    {service.durationMinutes} min
                </span>

                <strong>{formatPrice(service.price)}</strong>
            </div>

            {/* Acceso al detalle del servicio */}
            <Link to={detailPath} className={styles.detailLink}>
                Ver servicio y reservar
            </Link>
        </article>
    );
}
