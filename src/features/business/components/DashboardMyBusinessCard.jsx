import { Link } from "react-router-dom";
import { MapPin, Phone, Tag, ExternalLink, Settings } from "lucide-react";

import BusinessCoverManager from "./BusinessCoverManager";

import styles from "./DashboardMyBusinessCard.module.css";

export default function DashboardMyBusinessCard({ business }) {
    const statusLabels = {
        active: "Activo",
        suspended: "Suspendido",
        closed: "Cerrado",
    };

    const statusLabel = statusLabels[business.status] || business.status;

    return (
        <article className={styles.card}>
            <BusinessCoverManager key={business.id} business={business} />
            <div className={styles.cardHeader}>
                <h2>{business.name}</h2>

                <span
                    className={`${styles.status} ${
                        styles[business.status] || ""
                    }`}
                >
                    {statusLabel}
                </span>
            </div>

            <p className={styles.description}>
                {business.description || "Sin descripción disponible."}
            </p>

            <div className={styles.details}>
                {(business.zone || business.city) && (
                    <p>
                        <MapPin size={16} aria-hidden="true" />
                        {[business.zone, business.city]
                            .filter(Boolean)
                            .join(", ")}
                    </p>
                )}

                {business.phone && (
                    <p>
                        <Phone size={16} aria-hidden="true" />
                        {business.phone}
                    </p>
                )}

                {business.categories?.length > 0 && (
                    <p>
                        <Tag size={16} aria-hidden="true" />
                        {business.categories
                            .map((category) => category.name)
                            .join(", ")}
                    </p>
                )}
            </div>

            <div className={styles.actions}>
                <Link
                    to={`/profesional/negocios/${business.id}`}
                    className={styles.manageLink}
                >
                    <Settings size={18} aria-hidden="true" />
                    Administrar negocio
                </Link>

                <Link
                    to={`/negocios/${business.id}`}
                    className={styles.profileLink}
                >
                    Ver perfil público
                    <ExternalLink size={15} aria-hidden="true" />
                </Link>
            </div>
        </article>
    );
}
