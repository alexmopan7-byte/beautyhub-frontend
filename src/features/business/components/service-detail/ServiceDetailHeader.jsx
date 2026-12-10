import { MapPin, Store } from "lucide-react";

import styles from "./ServiceDetailHeader.module.css";

export default function ServiceDetailHeader({ business }) {
    if (!business) return null;

    const location = [business.city, business.zone].filter(Boolean).join(" · ");

    return (
        <header className={styles.header}>
            <div className={styles.imageContainer}>
                {business.photoUrl ? (
                    <img
                        src={business.photoUrl}
                        alt={`Imagen de ${business.name}`}
                        className={styles.image}
                    />
                ) : (
                    <div className={styles.imageFallback}>
                        <Store size={30} aria-hidden="true" />
                    </div>
                )}
            </div>

            <div className={styles.info}>
                <span className={styles.label}>SERVICIO OFRECIDO POR</span>

                <h2 className={styles.name}>{business.name}</h2>

                {location && (
                    <p className={styles.location}>
                        <MapPin size={16} aria-hidden="true" />
                        {location}
                    </p>
                )}
            </div>
        </header>
    );
}
