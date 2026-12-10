import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { MapPin, Store, ChevronDown, ChevronUp } from "lucide-react";

import styles from "./ServiceBusinessCard.module.css";

const INITIAL_SERVICES_LIMIT = 3;

function formatPrice(price) {
    const numericPrice = Number(price);

    if (!Number.isFinite(numericPrice)) {
        return "Consultar";
    }

    return numericPrice.toLocaleString("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0,
    });
}

export default function ServiceBusinessCard({ business }) {
    const [showAllServices, setShowAllServices] = useState(false);
    const location = useLocation();

    if (!business) return null;

    const businessLocation = [business.ciudad, business.zona]
        .filter(Boolean)
        .join(" · ");

    const visibleServices = showAllServices
        ? business.services
        : business.services.slice(0, INITIAL_SERVICES_LIMIT);

    const hasMoreServices = business.services.length > INITIAL_SERVICES_LIMIT;

    return (
        <article className={styles.card}>
            <header className={styles.header}>
                <div className={styles.imageContainer}>
                    {business.foto ? (
                        <img
                            src={business.foto}
                            alt=""
                            className={styles.image}
                            loading="lazy"
                        />
                    ) : (
                        <div className={styles.imageFallback}>
                            <Store size={22} aria-hidden="true" />
                        </div>
                    )}
                </div>

                <div className={styles.businessInfo}>
                    <h2 className={styles.businessName}>{business.nombre}</h2>

                    {businessLocation && (
                        <p className={styles.location}>
                            <MapPin size={13} aria-hidden="true" />
                            <span>{businessLocation}</span>
                        </p>
                    )}
                </div>
            </header>

            <div className={styles.servicesContainer}>
                <div className={styles.servicesGrid}>
                    {visibleServices.map((service) => (
                        <Link
                            key={service.offerId}
                            to={`/negocios/${business.id}/servicios/${service.offerId}`}
                            state={{
                                returnTo: `${location.pathname}${location.search}`,
                                returnToType: "explore",
                            }}
                            className={styles.serviceCard}
                        >
                            <span className={styles.serviceName}>
                                {service.nombre}
                            </span>

                            <span className={styles.price}>
                                <span className={styles.priceLabel}>Desde</span>
                                {formatPrice(service.precio)}
                            </span>
                        </Link>
                    ))}
                </div>

                {hasMoreServices && (
                    <button
                        type="button"
                        className={styles.expandButton}
                        onClick={() =>
                            setShowAllServices((previous) => !previous)
                        }
                        aria-expanded={showAllServices}
                    >
                        {showAllServices ? (
                            <>
                                Ver menos
                                <ChevronUp size={16} />
                            </>
                        ) : (
                            <>
                                Ver{" "}
                                {business.services.length -
                                    INITIAL_SERVICES_LIMIT}{" "}
                                servicios más
                                <ChevronDown size={16} />
                            </>
                        )}
                    </button>
                )}
            </div>
        </article>
    );
}
