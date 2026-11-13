import { Link } from "react-router-dom";
import {
    MapPin,
    Phone,
    Tag,
    Store,
    ExternalLink,
    Pencil,
    Scissors,
    Images,
} from "lucide-react";

import styles from "./DashboardMyBusiness.module.css";

export default function DashboardMyBusiness({ business }) {
    const statusLabels = {
        active: "Activo",
        suspended: "Suspendido",
        closed: "Cerrado",
    };

    const statusLabel = statusLabels[business.status] || business.status;

    return (
        <article className={styles.card}>
            <div className={styles.cardHeader}>
                <div className={styles.icon}>
                    <Store size={28} aria-hidden="true" />
                </div>

                <span
                    className={`${styles.status} ${
                        styles[business.status] || ""
                    }`}
                >
                    {statusLabel}
                </span>
            </div>

            <h2>{business.name}</h2>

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
                    to={`/profesional/negocios/${business.id}/servicios`}
                    className={styles.servicesLink}
                >
                    <Scissors size={17} aria-hidden="true" />
                    Gestionar servicios
                </Link>

                <div className={styles.secondaryActions}>
                    <Link
                        to={`/profesional/negocios/${business.id}/editar`}
                        className={styles.editLink}
                    >
                        <Pencil size={16} aria-hidden="true" />
                        Editar negocio
                    </Link>

                    <Link
                        to={`/profesional/negocios/${business.id}/galeria`}
                        className={styles.galleryLink}
                    >
                        <Images size={16} aria-hidden="true" />
                        Administrar galería
                    </Link>
                </div>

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
