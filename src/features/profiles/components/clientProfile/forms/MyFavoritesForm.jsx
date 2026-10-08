import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import shared from "./FormStyles.module.css";
import styles from "./MyFavoritesForm.module.css";

export function MyFavoritesForm({ favorites = [], onClose }) {
    return (
        <div className={shared.formContainer}>
            {favorites.length === 0 ? (
                <p className={styles.emptyStateText}>
                    Aún no has guardado salones favoritos.
                </p>
            ) : (
                favorites.map((salon) => (
                    <Link
                        to={`/salon/${salon.id}`}
                        onClick={onClose}
                        key={salon.id}
                        className={`${shared.formGroup} ${styles.favoriteItem}`}
                        aria-label={`Ver detalles del estudio ${salon.name}`}
                    >
                        <img
                            src={salon.img}
                            alt={salon.name}
                            className={styles.salonImg}
                        />
                        <div className={styles.salonMeta}>
                            <h4 className={styles.salonName}>{salon.name}</h4>
                            <p className={styles.salonCategory}>
                                {salon.category}
                            </p>
                        </div>
                        <div className={styles.ratingBadge}>
                            <Star
                                size={12}
                                fill="currentColor"
                                color="var(--color-warning)"
                            />
                            <span>{salon.rating}</span>
                        </div>
                    </Link>
                ))
            )}
            <button
                type="button"
                className={`${shared.btn} ${shared.btnSecondary} ${shared.uMarginTop}`}
                onClick={onClose}
            >
                Cerrar
            </button>
        </div>
    );
}
