import { Link } from "react-router-dom";
import { Star, MapPin, Sparkles, Sparkle } from "lucide-react";
import styles from "./BusinessCard.module.css";

export default function BusinessCard({
    id,
    foto,
    nombre,
    categoria,
    destacado,
    calificacion,
    zona,
    distancia,
    precio,
    badgeText,
}) {
    return (
        <article className={styles.salonCard}>
            <div className={styles.salonCardImage}>
                <img
                    src={foto}
                    alt={`Fachada o interior del negocio ${nombre}`}
                    loading="lazy"
                />

                {badgeText && (
                    <span
                        className={styles.salonCardBadge}
                        role="status"
                        aria-label={`Destacado: ${badgeText}`}
                    >
                        <Sparkles
                            className={styles.salonCardBadgeIcon}
                            size={14}
                            aria-hidden="true"
                        />
                        {badgeText}
                    </span>
                )}
            </div>

            <div className={styles.salonCardContent}>
                {categoria && (
                    <span className={styles.salonCardCategory}>
                        {Array.isArray(categoria)
                            ? categoria.join(" · ")
                            : categoria}
                    </span>
                )}

                <div className={styles.salonCardTop}>
                    <h3 className={styles.salonCardName}>{nombre}</h3>

                    <div
                        className={styles.rating}
                        aria-label={`Calificación: ${calificacion} de 5 estrellas`}
                    >
                        <Star
                            className={styles.ratingIcon}
                            size={16}
                            aria-hidden="true"
                        />
                        <span aria-hidden="true">{calificacion ?? "—"}</span>
                    </div>
                </div>

                <p className={styles.salonCardLocation}>
                    <MapPin
                        className={styles.salonCardLocationIcon}
                        size={16}
                        aria-hidden="true"
                    />
                    <span>{[zona, distancia].filter(Boolean).join(" · ")}</span>
                </p>

                {destacado && (
                    <div className={styles.featuredServiceBlock}>
                        <Sparkle size={12} className={styles.serviceIcon} />
                        <p className={styles.serviceText}>
                            Servicio estrella: <span>{destacado}</span>
                        </p>
                    </div>
                )}

                <div className={styles.salonCardFooter}>
                    <p className={styles.salonCardPrice}>
                        Desde <strong>{"$" + (precio ?? "—")}</strong>
                    </p>

                    <Link
                        to={`/negocios/${id}`}
                        className={styles.viewButton}
                        aria-label={`Ver perfil del negocio ${nombre}`}
                    >
                        Ver negocio
                    </Link>
                </div>
            </div>
        </article>
    );
}
