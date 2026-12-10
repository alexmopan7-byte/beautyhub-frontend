import { Clock, Tag } from "lucide-react";

import ServiceImageGallery from "../ServiceImageGallery";

import styles from "./ServiceDetailOption.module.css";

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

export default function ServiceDetailOption({
    option,
    serviceName,
    images = [],
    formatPrice,
}) {
    if (!option) return null;

    const optionImages = images.filter(
        (image) => image.businessServiceOptionId === option.id,
    );

    return (
        <section className={styles.main}>
            <div className={styles.heading}>
                <span className={styles.category}>{serviceName}</span>

                <h1 className={styles.title}>{option.name}</h1>

                {option.description && (
                    <p className={styles.description}>{option.description}</p>
                )}
            </div>

            <div className={styles.details}>
                <div className={styles.detailItem}>
                    <Tag size={19} aria-hidden="true" />

                    <div>
                        <span>Precio</span>
                        <strong>
                            {option.price !== null && option.price !== undefined
                                ? formatPrice(option.price)
                                : "Consultar precio"}
                        </strong>
                    </div>
                </div>

                <div className={styles.detailItem}>
                    <Clock size={19} aria-hidden="true" />

                    <div>
                        <span>Duración</span>
                        <strong>
                            {formatDuration(option.durationMinutes)}
                        </strong>
                    </div>
                </div>
            </div>

            <ServiceImageGallery
                images={optionImages}
                serviceName={`${serviceName} - ${option.name}`}
                sectionTitle="Galería del servicio"
                previewLimit={4}
                desktopColumns={3}
            />
        </section>
    );
}
