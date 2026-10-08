/*----------------------------------------------------
            BASE TARJETA DE NEGOCIOS (PREMIUM)                  
----------------------------------------------------*/
import React from "react";
import { Link } from "react-router-dom"; // 🔑 Importamos Link para navegación nativa sin recargar la página
import { Star, MapPin, Sparkles, Sparkle } from "lucide-react";
import styles from "./BusinessCard.module.css";

export default function BusinessCard({
    id,
    foto,
    nombre,
    categoria, // Propiedad existente integrada visualmente 🏷️
    destacado, // 🔑 Nueva propiedad para el servicio estrella de la API/Mock
    calificacion,
    zona,
    distancia,
    precio,
    badgeText,
}) {
    return (
        <article className={styles.salonCard}>
            {/* Contenedor de la imagen y el badge */}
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

            {/* Contenido de la tarjeta */}
            <div className={styles.salonCardContent}>
                {/* 🏷️ CATEGORÍA: Introducción sutil sobre el nombre del local */}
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
                        <span aria-hidden="true">{calificacion}</span>
                    </div>
                </div>

                {/* Ubicación y distancia */}
                <p className={styles.salonCardLocation}>
                    <MapPin
                        className={styles.salonCardLocationIcon}
                        size={16}
                        aria-hidden="true"
                    />
                    <span>
                        {zona} · {distancia}
                    </span>
                </p>

                {/* 💅 SERVICIO DESTACADO: Texto comercial estrella en el cuerpo central */}
                {destacado && (
                    <div className={styles.featuredServiceBlock}>
                        <Sparkle size={12} className={styles.serviceIcon} />
                        <p className={styles.serviceText}>
                            Servicio Estrella: <span>{destacado}</span>
                        </p>
                    </div>
                )}

                {/* Footer con precio y botón de acción */}
                <div className={styles.salonCardFooter}>
                    <p className={styles.salonCardPrice}>
                        Desde <strong>{"\$" + precio}</strong>
                    </p>
                    <Link
                        to={`/salon/${id}`}
                        className={styles.viewButton}
                        aria-label={`Ver más detalles sobre el negocio ${nombre}`}
                    >
                        Ver negocio
                    </Link>
                </div>
            </div>
        </article>
    );
}
