import { Clock, Tag } from "lucide-react";

import ServiceImageGallery from "../ServiceImageGallery";

import styles from "./ServiceDetailMain.module.css";

function formatDuration(minutes) {
    if (!minutes) return "Duración no especificada";

    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (hours && remainingMinutes) {
        return `${hours} h ${remainingMinutes} min`;
    }

    if (hours) return `${hours} h`;

    return `${remainingMinutes} min`;
}

export default function ServiceDetailMain({ service, formatPrice }) {
    if (!service) return null;

    const generalImages = (service.images ?? []).filter(
        (image) => !image.businessServiceOptionId,
    );

    return (
        <section className={styles.main}>
            <div className={styles.heading}>
                <span className={styles.category}>{service.categoryName}</span>

                <h1 className={styles.title}>{service.serviceName}</h1>

                {service.description && (
                    <p className={styles.description}>{service.description}</p>
                )}
            </div>

            <div className={styles.details}>
                <div className={styles.detailItem}>
                    <Tag size={19} aria-hidden="true" />

                    <div>
                        <span>Precio</span>
                        <strong>
                            {service.price !== null &&
                            service.price !== undefined
                                ? formatPrice(service.price)
                                : "Consultar precio"}
                        </strong>
                    </div>
                </div>

                <div className={styles.detailItem}>
                    <Clock size={19} aria-hidden="true" />

                    <div>
                        <span>Duración</span>
                        <strong>
                            {formatDuration(service.durationMinutes)}
                        </strong>
                    </div>
                </div>
            </div>

            <ServiceImageGallery
                images={generalImages}
                serviceName={service.serviceName}
                sectionTitle="Galería del servicio"
                previewLimit={4}
            />
        </section>
    );
}
