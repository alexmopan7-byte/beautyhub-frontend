import { useState } from "react";
import { Link } from "react-router-dom";
import { Star, MapPin, Sparkles, Store } from "lucide-react";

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
    const [imageError, setImageError] = useState(false);

    const showPlaceholder = !foto || imageError;

    return (
        <Link
            to={`/negocios/${id}`}
            className={styles.salonCard}
            aria-label={`Ver perfil del negocio ${nombre}`}
        >
            <div className={styles.salonCardImage}>
                {!showPlaceholder && (
                    <img
                        src={foto}
                        alt={`Fachada o interior del negocio ${nombre}`}
                        loading="lazy"
                        onError={() => setImageError(true)}
                    />
                )}

                {showPlaceholder && (
                    <div
                        className={styles.imagePlaceholder}
                        role="img"
                        aria-label={`${nombre}: sin fotografía de portada`}
                    >
                        <Store size={36} aria-hidden="true" />
                        <span>Perfil de {nombre}</span>
                    </div>
                )}

                {badgeText && (
                    <span className={styles.salonCardBadge}>
                        <Sparkles size={14} aria-hidden="true" />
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

                    {calificacion != null && (
                        <div
                            className={styles.rating}
                            aria-label={`Calificación: ${calificacion} de 5 estrellas`}
                        >
                            <Star
                                className={styles.ratingIcon}
                                size={16}
                                aria-hidden="true"
                            />
                            <span aria-hidden="true">{calificacion}</span>
                        </div>
                    )}
                </div>

                <p className={styles.salonCardLocation}>
                    <MapPin
                        className={styles.salonCardLocationIcon}
                        size={16}
                        aria-hidden="true"
                    />
                    <span>{[zona, distancia].filter(Boolean).join(" · ")}</span>
                </p>
            </div>
        </Link>
    );
}
