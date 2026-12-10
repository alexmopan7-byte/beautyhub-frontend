import { MapPin, Store } from "lucide-react";

import styles from "./ProfileHeader.module.css";

export default function ProfileHeader({ business, children }) {
    return (
        <>
            <div className={styles.cover}>
                {business.photoUrl ? (
                    <img
                        src={business.photoUrl}
                        alt={`Fotografía de ${business.name}`}
                    />
                ) : (
                    <div className={styles.coverPlaceholder}>
                        <Store size={52} />
                        <span>Perfil de BeautyHub</span>
                    </div>
                )}
            </div>

            <div className={styles.content}>
                <div className={styles.heading}>
                    <div>
                        <span className={styles.eyebrow}>
                            Perfil del negocio
                        </span>

                        <h1>{business.name}</h1>

                        <p className={styles.location}>
                            <MapPin size={18} />
                            {[business.zone, business.city]
                                .filter(Boolean)
                                .join(", ")}
                        </p>
                    </div>

                    <span className={styles.status}>
                        <span className={styles.statusDot} />
                        Disponible
                    </span>
                </div>

                {children}
            </div>
        </>
    );
}
