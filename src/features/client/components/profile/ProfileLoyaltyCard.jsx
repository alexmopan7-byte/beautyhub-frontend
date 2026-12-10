import styles from "./ProfileLoyaltyCard.module.css";

export function ProfileLoyaltyCard({ loyaltyProgram }) {
    return (
        <section
            className={styles.pointsCard}
            aria-label="Programa de puntos y recompensas"
        >
            {/* Encabezado con el nivel/categoría actual */}
            <div className={styles.pointsHeader}>
                <span className={styles.pointsTitle}>Mis Puntos Beauty</span>
                <span className={styles.tierBadge}>
                    Club {loyaltyProgram.currentTier}
                </span>
            </div>

            {/* Balance de puntos y su equivalencia en dinero para descuentos */}
            <div className={styles.pointsRow}>
                <span className={styles.number}>
                    {loyaltyProgram.currentPoints}
                </span>
                <span className={styles.moneyEquivalent}>
                    \${loyaltyProgram.cashEquivalent.toLocaleString()} COP para
                    usar
                </span>
            </div>

            {/* Barra de progreso de accesibilidad nativa */}
            <div className={styles.progressBarWrapper}>
                <div
                    className={styles.progressBar}
                    style={{ width: `${loyaltyProgram.progressPercentage}%` }}
                    role="progressbar"
                    aria-valuenow={loyaltyProgram.currentPoints}
                    aria-valuemin="0"
                    aria-valuemax={
                        loyaltyProgram.currentPoints +
                        loyaltyProgram.pointsToNextTier
                    }
                ></div>
            </div>

            {/* Información del progreso hacia el siguiente nivel */}
            <p className={styles.progressText}>
                Te faltan {loyaltyProgram.pointsToNextTier} puntos para subir a
                nivel <strong>{loyaltyProgram.nextTier}</strong>.
            </p>
        </section>
    );
}
